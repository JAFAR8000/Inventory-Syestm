import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";
import Pagination from "../components/Pagination";
import Button from "../components/Buttons/Button";
import InputField from "../components/Inputs/InputField";
import { useProduct } from "../hooks/useProducts";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TransactionTable from "../components/transactions/TransactionTable";
import { addTransaction, getProducts } from "../firebase/db";
import { TransactionType } from "../types/Transaction";
import { Item } from "../types/Item";
import { MdOutlineDeleteOutline, MdOutlineEdit } from "react-icons/md";
import { useApp } from "../context/AppContext";
import Select from "react-select";
import { toast } from "react-toastify";
import PaymentModel from "../components/transactions/PaymentModel";
const FormSchema = z.object({
  stockQuntity: z.string(),
  purchasePrice: z.string(),
  sellingPrice: z.string(),
});
type formType = z.infer<typeof FormSchema>;
const Transactions: React.FC = () => {
  const { user } = useApp();

  const [transaction, setTransaction] = useState({
    userId: user.uid,
    timestamp: Date.now(),
    items: [],
    totalPrice: 0,
    profite: 0,
  });
  const [paymentMethod, setPaymentMethod] = useState<{
    method: string;
    createdAt: number;
  }>({
    method: "",
    createdAt: Date.now(),
  });

  console.log(paymentMethod);

  const [paymentModel, setPaymentModel] = useState<boolean>(false);
  const { register, handleSubmit, setValue, reset } = useForm<formType>({
    resolver: zodResolver(FormSchema),
  });
  const { product } = useProduct();
  const [item, setItem] = useState(null);
  const [singleProduct, setSingleProduct] = useState<Item | any>(null);
  const [allTransaction, setAllTransaction] = useState<TransactionType[]>([]);
  const [days, setDays] = useState("all");
  const [input, setInput] = useState("");
  const [editItem, setEditItem] = useState({
    stockQuntity: 0,
    sellingPrice: 0,
    id: "",
  });
  // pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTransactions = allTransaction.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const nPages = Math.ceil(allTransaction.length / itemsPerPage);
  async function getAllTransaction() {
    try {
      const transaction: any[] = await getProducts("transactions", user.uid);
      if (input.length > 1) {
        setAllTransaction(
          transaction.filter((data) =>
            data.id.toLowerCase().includes(input.toLowerCase())
          )
        );
        return;
      }
      if (days !== "all") {
        const currentTime = Date.now();
        const pastTime = currentTime - Number(days) * 24 * 60 * 60 * 1000;
        setAllTransaction(
          transaction.filter((val) => val.timestamp >= pastTime)
        );
        return;
      }
      setAllTransaction(transaction);
    } catch {
      console.error("error while fetching the error");
    }
  }
  useEffect(() => {
    if (item) {
      setValue("purchasePrice", String(singleProduct?.purchasePrice));
      setValue("stockQuntity", String(singleProduct?.stockQuntity));
      setValue("sellingPrice", String(singleProduct?.sellingPrice));
    }

    getAllTransaction();
    // filterTrasactionByDays();
  }, [singleProduct, item, input, setValue, transaction, days]);

  const handleChange = (selectedOption: any) => {
    const data = product.find(
      (value: Item) => value.id === selectedOption.value
    );
    setItem(selectedOption);
    setSingleProduct(data);
  };
  const handleSubmition = (data: formType) => {
    if (
      Number(data.stockQuntity) <= Number(singleProduct.stockQuntity) &&
      Number(data.sellingPrice) > 0 &&
      Number(data.purchasePrice) > 0
    ) {
      setTransaction((prev: any) => {
        const updatedTransactions = [
          ...prev.items,
          {
            ...singleProduct,
            stockQuntity: Number(data.stockQuntity),
            sellingPrice: Number(data.sellingPrice),
            purchasePrice: Number(singleProduct?.purchasePrice),
          },
        ];
        const profite = updatedTransactions.reduce((sum, item) => {
          return (
            sum +
            Number(item.stockQuntity) * (item.sellingPrice - item.purchasePrice)
          );
        }, 0);
        const totalPrice = updatedTransactions.reduce((sum, item) => {
          return (
            sum +
            (Number(item.sellingPrice) || 0) * (Number(item.stockQuntity) || 0)
          );
        }, 0);

        return {
          ...prev,
          items: updatedTransactions,
          totalPrice,
          timestamp: Date.now(),
          profite,
        };
      });
      setItem(null);
      reset();
    } else {
      toast.warning("please enter valid data Please");
      // alert("please enter valid data Please");
    }
  };

  async function SaveTransactions() {
    try {
      if (transaction.items.length > 0) {
        console.log(paymentMethod);
        addTransaction({ ...transaction, paymentMethod });
        setTransaction({
          userId: user.uid,
          timestamp: Date.now(),
          items: [],
          totalPrice: 0,
          profite: 0,
        });
        setItem(null);
        setSingleProduct(null);
        toast.success("transaction added Successfully");
        // alert("transaction added Successfully");
      } else {
        toast.warning("please add the item in the single transaction");
        // alert("please add the item in the single transaction");
      }
    } catch {
      toast.warn("some problem while adding the transaction");
      // alert("some problem while adding the transaction");
    }
  }
  const productOptions = product.map(
    (value: { id: string; productName: string }) => ({
      value: value.id,
      label: value.productName,
    })
  );

  return (
    <section className="py-5 px-3">
      <Heading text="Transactions" />
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-5">
        <h1 className="text-xl text-slate-900 font-semibold mr-auto sm:mr-0">
          Transaction History
        </h1>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search Transaction"
          className="px-2 py-2 w-full sm:w-auto text-sm ml-auto shadow rounded-md"
        />

        <span className="inline-block  shadow bg-color-gradiant rounded-md text-white p-2">
          Search
        </span>
      </div>
      <select
        name=""
        id=""
        className="shadow rounded px-2 py-1 mt-2 sm:mt-0  border border-slate-300 text-sm ml-auto sm:ml-0 outline-none"
        value={days}
        onChange={(e) => setDays(e.target.value)}
      >
        <option value="all">All</option>
        <option value="30">30 days</option>
        <option value="15">15 days</option>
        <option value="7">7 days</option>
      </select>

      <TransactionTable transactions={currentTransactions} />
      <Pagination
        totalPages={nPages}
        selectedPage={currentPage}
        onChangePage={setCurrentPage}
      />
      <div className="flex items-center justify-between">
        <button
          className="shadow py-1 ml-auto px-2 border rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-all text-sm"
          onClick={
            () => setPaymentModel(true)
            // SaveTransactions
          }
        >
          Save transactions
        </button>
      </div>
      <>
        <Select
          onChange={handleChange}
          value={item}
          options={productOptions}
          placeholder="Select a product"
          className="shadow rounded border border-slate-300"
        />
        <form
          action=""
          className="flex flex-col gap-3 mt-5"
          onSubmit={handleSubmit(handleSubmition)}
        >
          <div className="grid sm:grid-cols-3 grid-cols-2 gap-2">
            <InputField
              type="number"
              label="Sell Price"
              {...register("sellingPrice")}
            />
            <InputField
              type="number"
              label="Purchase Price"
              {...register("purchasePrice")}
              disabled={true}
            />
            <InputField
              type="number"
              label="Quantities"
              {...register("stockQuntity")}
            />
          </div>
          <div className="flex items-center justify-center gap-3">
            <Button text="Save & New" />
          </div>
        </form>
      </>
      {transaction.items.length !== 0 && (
        <>
          <p className="mt-5 font-bold text-black text-lg">
            {transaction.items.length} transaction(s) have been added. Press
            "Save transactions" to save the transactions.
          </p>

          <table className="w-full rounded-xl overflow-hidden">
            <thead className="bg-gray-100 px-1">
              <tr className="sm:text-sm text-[10px] text-slate-900">
                <th className="py-2">
                  <span className="hidden sm:inline-block"> Product Name</span>
                  <span className="sm:hidden inline-block"> Product</span>
                </th>
                <th className="py-2">Purchase</th>
                <th className="py-2">Selling</th>

                <th className="py-2">
                  <span className="hidden sm:inline-block"> Quantity</span>
                  <span className="sm:hidden inline-block"> Quantity</span>
                </th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="">
              {transaction.items.map((item: Item, index) => (
                <tr
                  className="sm:text-sm text-[10px] text-slate-900 bg-gray-50 text-center border-b border-slate-200 "
                  key={index}
                >
                  <td className="py-2">{item.productName}</td>
                  <td className="py-2">{item.purchasePrice}</td>
                  <td className="py-2 w-1/5 sm:w-auto">
                    {editItem.id === item.id ? (
                      <input
                        type="number"
                        className=" sm:text-sm text-xs w-1/5 shadow focus:outline-none text-center"
                        value={editItem.sellingPrice}
                        onChange={(e) =>
                          setEditItem((prev) => ({
                            ...prev,
                            sellingPrice: Number(e.target.value),
                          }))
                        }
                      />
                    ) : (
                      item.sellingPrice
                    )}
                  </td>
                  <td className="py-2 w-1/5 sm:w-auto ">
                    {item.id == editItem.id ? (
                      <input
                        type="number"
                        className="w-1/5  sm:text-sm text-xs sm:w-full shadow focus:outline-none text-center"
                        value={editItem.stockQuntity}
                        onChange={(e) =>
                          setEditItem((prev) => ({
                            ...prev,
                            stockQuntity: Number(e.target.value),
                          }))
                        }
                      />
                    ) : (
                      item.stockQuntity
                    )}
                  </td>
                  <td className="flex sm:gap-2 gap-1 justify-center py-2">
                    {item.id === editItem.id ? (
                      <button
                        className="bg-green-400 sm:text-sm text-xs text-white sm:px-2 px-1 sm:py-2 py-1 rounded-lg"
                        onClick={() => {
                          setTransaction((prev: any) => ({
                            ...prev,
                            items: prev.items.map((value: any) => {
                              if (value.id === editItem.id)
                                return {
                                  ...value,
                                  stockQuntity: Number(editItem.stockQuntity),
                                  sellingPrice: Number(editItem.sellingPrice),
                                };
                              else return value;
                            }),
                          }));
                          setEditItem({
                            stockQuntity: 0,
                            sellingPrice: 0,
                            id: "",
                          });
                        }}
                      >
                        save
                      </button>
                    ) : (
                      <button
                        className="bg-green-400 text-sm text-white sm:px-2 px-1 sm:py-2 py-1 rounded-lg"
                        onClick={() => {
                          setEditItem({
                            stockQuntity: item.stockQuntity,
                            sellingPrice: item.sellingPrice,
                            id: item.id,
                          });
                        }}
                      >
                        <MdOutlineEdit />
                      </button>
                    )}
                    <button
                      className="bg-red-400 sm:text-sm text-xs text-white sm:px-2 px-1 sm:py-2 py-1  rounded-lg"
                      onClick={() =>
                        setTransaction((prev) => ({
                          ...prev,
                          items: prev.items.filter(
                            (value: any) => value.id !== item.id
                          ),
                        }))
                      }
                    >
                      <MdOutlineDeleteOutline />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {transaction.items.length > 0 && (
            <>
              <p className="mt-5 text-black text-lg">
                Total Amount:
                <span className="ml-2 font-bold text-lg text-black ">
                  {transaction.items.reduce(
                    (
                      sum: number,
                      value: {
                        stockQuntity: number;
                        sellingPrice: number;
                      }
                    ) => sum + value.stockQuntity * value.sellingPrice,
                    0
                  )}
                </span>
              </p>
              <p className="mt-2  text-black text-lg">
                Total Profit:
                <span className="ml-2 font-bold text-lg text-black ">
                  {transaction.items.reduce(
                    (
                      sum: number,
                      value: {
                        stockQuntity: number;
                        purchasePrice: number;
                        sellingPrice: number;
                      }
                    ) =>
                      sum +
                      value.stockQuntity *
                        (value.sellingPrice - value.purchasePrice),
                    0
                  )}
                </span>
              </p>
            </>
          )}
        </>
      )}
      <PaymentModel
        paymentModel={paymentModel}
        onModelClose={() => setPaymentModel(false)}
        addTrasaction={SaveTransactions}
        setPaymentMethod={setPaymentMethod}
      />
    </section>
  );
};

export default Transactions;
