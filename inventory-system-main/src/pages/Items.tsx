import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";

import Pagination from "../components/Pagination";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { addProduct, getSearchItem } from "../firebase/db";
import FormModel from "../components/Items/FormModel";
import ItemForm from "../components/Items/ItemForm";
import ItemsTable from "../components/Items/ItemsTable";
import { useProduct } from "../hooks/useProducts";
import { Item } from "../types/Item";
import { useApp } from "../context/AppContext";
import { toast } from "react-toastify";

const FormSchema = z.object({
  productName: z
    .string()
    .min(3, { message: "minimum character should be 3" })
    .max(20, { message: "maximum character should be 20" }),
  purchasePrice: z.string(),
  sellingPrice: z.string(),
  stockQuntity: z.string(),
  minQuantity: z.string(),
});
type formType = z.infer<typeof FormSchema>;

const Items: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<formType>({
    resolver: zodResolver(FormSchema),
  });
  // const { user } = useUser();
  const { user } = useApp();
  const { product, isLoading, fetchProduct, updateProduct } = useProduct();
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState({});
  const [searchedItem, setsearchedItem] = useState<Item[]>([]);
  const [input, setInput] = useState<string>("");
  // pagination logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProduct = product.slice(indexOfFirstItem, indexOfLastItem);
  const nPages = Math.ceil(product.length / itemsPerPage);
  const formSubmission = async (data: formType) => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      console.log(user);
      const ProductData = {
        ...data,
        userId: user.uid,
        createdAt: Date.now(),
      };

      await addProduct(ProductData);
      fetchProduct();
      reset();
      // alert("product added Successfully");
      toast.success("product added Successfully");
    } catch (error: any) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    if (input.length > 0 && user?.uid) {
      const fetchData = async () => {
        const data: Item[] | any = await getSearchItem(user.uid, input); // Pass the `input` value here
        setsearchedItem(data);
      };
      fetchData();
    } else {
      setsearchedItem([]);
    }
  }, [input, user?.uid]);
  return (
    <section className="py-5 px-3">
      <Heading text="Items" />
      <div className="flex justify-end flex-col sm:flex-row mt-5   gap-3 sm:items-center mb-3">
        <input
          type="text"
          placeholder="Search items"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="shadow rounded text-sm sm:text-base p-1 border border-slate-300"
        />
        {/* <select
          name=""
          id=""
          className="shadow text-sm sm:text-base rounded p-1 border border-slate-300 focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="apparel">Apparel</option>
          <option value="accessories">Accessories</option>
          <option value="home-appliances">Home Appliances</option>
        </select> */}
        <button
          className="bg-green-400 rounded-lg text-sm text-white px-3 sm:py-2 py-1"
          onClick={() => input.length > 0 && getSearchItem(user.uid, input)}
          disabled={input.length === 0}
        >
          Search
        </button>
        {/* <Button text="Search" /> */}
      </div>

      <ItemsTable
        items={
          searchedItem?.length > 0 && input.length > 0
            ? searchedItem
            : currentProduct
        }
        isLoading={isLoading}
        setIsOpen={setIsOpen}
        setProduct={setItems}
        // deleteProduct={deleteProduct}
        fetchProduct={fetchProduct}
      />

      <Pagination
        totalPages={nPages}
        selectedPage={currentPage}
        onChangePage={setCurrentPage}
      />
      {/* add Item Form is here */}
      <Heading text="Add Item" className="mt-10" />
      <ItemForm
        handleSubmit={handleSubmit}
        formSubmission={formSubmission}
        errors={errors}
        register={register}
      />
      <FormModel
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        product={items}
        updateProduct={updateProduct}
        fetchProduct={fetchProduct}
      />
    </section>
  );
};

export default Items;
