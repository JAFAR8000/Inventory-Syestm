import React from "react";
import { MdOutlineDeleteOutline, MdOutlineEdit } from "react-icons/md";
import { deleteProduct } from "../../firebase/db";

interface ItemsTableProps {
  items: any[];
  isLoading: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setProduct: React.Dispatch<React.SetStateAction<any>>;
  fetchProduct: () => Promise<void>;
}

const ItemsTable: React.FC<ItemsTableProps> = ({
  items,
  isLoading,
  setIsOpen,
  setProduct,
  fetchProduct,
}) => {
  return (
    <table className="w-full rounded-xl overflow-hidden">
      <thead className="bg-gray-100 px-1">
        <tr className="sm:text-sm text-[10px] text-slate-900">
          <th className="py-2">
            <span className="hidden sm:inline-block"> Product Name</span>
            <span className="sm:hidden inline-block"> Product</span>
          </th>
          <th className="py-2">purchasePrice</th>
          <th className="py-2">sellingPrice</th>
          <th className="py-2">Stock Quantity</th>
          <th className="py-2">
            <span className="hidden sm:inline-block"> minQuantity</span>
            <span className="sm:hidden inline-block"> minQuantity</span>
          </th>
          <th className="py-2">Actions</th>
        </tr>
      </thead>
      <tbody className="">
        {isLoading
          ? "loading..."
          : items.map((item, index) => (
              <>
                <tr
                  className="sm:text-sm text-[10px] text-slate-900 bg-gray-50 text-center border-b border-slate-200 "
                  key={index}
                >
                  <td className="py-2">{item.productName}</td>
                  <td className="py-2">{item.purchasePrice}</td>
                  <td className="py-2">{item.sellingPrice}</td>
                  <td className="py-2">{item.stockQuntity}</td>
                  <td className="py-2">{item.minQuantity}</td>
                  <td className="flex sm:gap-2 gap-1 justify-center py-2">
                    <button
                      className="bg-green-400 text-sm text-white sm:px-2 px-1 sm:py-2 py-1 rounded-lg"
                      onClick={() => {
                        setIsOpen(true);
                        setProduct(item);
                      }}
                    >
                      <MdOutlineEdit />
                    </button>
                    <button
                      className="bg-red-400 sm:text-sm text-xs text-white sm:px-2 px-1 sm:py-2 py-1  rounded-lg"
                      onClick={() => {
                        deleteProduct(item.id);
                        fetchProduct();
                      }}
                    >
                      <MdOutlineDeleteOutline />
                    </button>
                  </td>
                </tr>
              </>
            ))}
      </tbody>
    </table>
  );
};

export default ItemsTable;
