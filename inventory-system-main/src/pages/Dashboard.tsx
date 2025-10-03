import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";
import { RiAlignItemBottomLine, RiStockLine } from "react-icons/ri";
import { LuBadgeDollarSign } from "react-icons/lu";
import { TbLayoutOff } from "react-icons/tb";
import Button from "../components/Buttons/Button";
import { useProduct } from "../hooks/useProducts";
import { useNavigate } from "react-router";
import Pagination from "../components/Pagination";
import { getProducts } from "../firebase/db";
import { isTransactionInLast24Hours } from "../utils/transactionHours";
import { formatTime } from "../utils/formatTime";
import { TransactionType } from "../types/Transaction";
import { useApp } from "../context/AppContext";

// comment for changes

const Dashboard: React.FC = () => {
  const { product } = useProduct();
  const navigate = useNavigate();
  const { user } = useApp();
  console.log(user.uid);
  const [trasactions, setTransactions] = useState([]);
  // pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTransactions = trasactions.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const nPages = Math.ceil(trasactions?.length / itemsPerPage);
  // +++++++++++++++++++++++++
  const lowStockQuantity = product.filter(
    (item: { stockQuntity: number }) => item.stockQuntity < 10
  )?.length;
  const outOfStock = product.filter(
    (item: { stockQuntity: number }) => item.stockQuntity === 0
  )?.length;
  const totalStockValue = product.reduce(
    (sum: number, product: { purchasePrice: number; stockQuntity: number }) =>
      sum + Number(product.purchasePrice) * Number(product.stockQuntity),
    0
  );
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getProducts("transactions", user.uid);
        const filterData: any = data.filter((item: any) =>
          isTransactionInLast24Hours(item.timestamp)
        );
        setTransactions(filterData);
      } catch {
        console.log("error while fetching the data");
      }
    };
    fetchTransactions();
  }, [user.uid]);

  return (
    <section className="py-5 px-3">
      <Heading text="Dashboard" />
      <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 mt-5 gap-3">
        <div className="bg-teal-400 flex flex-col gap-1 py-5 px-3 rounded-xl relative ">
          <RiAlignItemBottomLine
            className="text-white absolute bottom-0 right-0 opacity-65"
            size={100}
          />
          <h1 className="text-3xl text-white font-bold">{product?.length}</h1>
          <h2 className=" text-white text-sm">Total Products</h2>
        </div>
        <div className="bg-yellow-400 flex flex-col gap-1 py-5 px-3 rounded-xl relative ">
          <RiStockLine
            className="text-white absolute bottom-0 right-0 opacity-65"
            size={100}
          />
          <h1 className="text-3xl text-white font-bold">{lowStockQuantity}</h1>
          <h2 className=" text-white text-sm">Low-Stock Products</h2>
        </div>
        <div className="bg-teal-500 flex flex-col gap-1 py-5 px-3 rounded-xl relative ">
          <LuBadgeDollarSign
            className="text-white absolute bottom-0 right-0 opacity-65"
            size={100}
          />
          <h1 className="text-3xl text-white font-bold">{totalStockValue}</h1>
          <h2 className=" text-white text-sm">Total Stock Value</h2>
        </div>
        <div className="bg-green-400 flex flex-col gap-1 py-5 px-3 rounded-xl relative ">
          <TbLayoutOff
            className="text-white absolute bottom-0 right-0 opacity-65"
            size={100}
          />
          <h1 className="text-3xl text-white font-bold">{outOfStock}</h1>
          <h2 className=" text-white text-sm">Out-of-Stock Products</h2>
        </div>
      </div>
      <div className="mt-10 ">
        <div className="flex justify-between sm:flex-row flex-col items-center mb-3">
          <Heading
            text="Recent Transactions"
            className=" !text-xl mr-auto sm:mr-0"
          />
          <Button
            text="Add new transaction"
            className="ml-auto sm:ml-0"
            handleClick={() => navigate("/transactions")}
          />
        </div>
        <table className="w-full rounded-xl overflow-hidden">
          <thead className="bg-gray-100 ">
            <tr className="sm:text-sm text-xs text-slate-900">
              <th className="py-3">Time</th>
              <th className="py-3">
                <span className="sm:inline-block hidden">
                  No of Transactions
                </span>
                <span className="inline-block sm:hidden"> Transactions</span>
              </th>
              <th className="py-3">Type</th>
              <th className="py-3">Quantity</th>
              <th className="py-3">Amount</th>
            </tr>
          </thead>
          <tbody className="w-full bg-gray-50">
            {currentTransactions.map((item: TransactionType, index) => (
              <>
                <tr
                  className="text-center sm:text-sm text-xs text-gray-500 border-b not-last:border-gray-300"
                  key={index}
                >
                  <td className="py-3">{formatTime(item.timestamp)}</td>
                  <td className="py-3">{item.items.length}</td>
                  <td className="py-3">Sale </td>
                  <td className="py-3">
                    {item.items.reduce((a, b) => a + b.stockQuntity, 0)}
                  </td>
                  <td className="py-3">${item.totalPrice}</td>
                </tr>
              </>
            ))}
          </tbody>
        </table>
        <Pagination
          totalPages={nPages}
          selectedPage={currentPage}
          onChangePage={setCurrentPage}
        />
      </div>
    </section>
  );
};

export default Dashboard;
