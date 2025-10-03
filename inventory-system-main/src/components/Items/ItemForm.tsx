import React from "react";
import InputField from "../Inputs/InputField";
import Button from "../Buttons/Button";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
interface PropType {
  handleSubmit: UseFormHandleSubmit<any>;
  formSubmission: (data: any) => Promise<void>;
  errors: FieldErrors<{
    productName: string;
    stockQuntity: string;
    purchasePrice: string;
    sellingPrice: string;
    minQuantity: string;
  }>;
  register: UseFormRegister<any>;
}
const ItemForm: React.FC<PropType> = ({
  handleSubmit,
  formSubmission,
  register,
  errors,
}) => {
  return (
    <form
      action=""
      className="flex gap-2  mt-4 flex-col"
      onSubmit={handleSubmit(formSubmission)}
    >
      <InputField
        type="text"
        label="Product Name"
        {...register("productName")}
      />
      {errors.productName && (
        <p className="text-red-500 -mt-4 text-sm">
          {errors.productName.message}
        </p>
      )}
      <InputField
        type="text"
        label="Purchase Price"
        {...register("purchasePrice")}
      />
      {errors.purchasePrice && (
        <p className="text-red-500 -mt-4 text-sm">
          {errors.purchasePrice.message}
        </p>
      )}
      <InputField
        type="number"
        label="sellingPrice"
        {...register("sellingPrice")}
      />
      {errors.sellingPrice && (
        <p className="text-red-500 -mt-4 text-sm">
          {errors.sellingPrice.message}
        </p>
      )}
      <InputField
        type=" number"
        label="Stock Quantity"
        {...register("stockQuntity")}
      />
      {errors.stockQuntity && (
        <p className="text-red-500 -mt-4 text-sm">
          {errors.stockQuntity.message}
        </p>
      )}
      <InputField
        type=" number"
        label="Minimum Quantity"
        {...register("minQuantity")}
      />
      {errors.minQuantity && (
        <p className="text-red-500 -mt-4 text-sm">
          {errors.minQuantity.message}
        </p>
      )}
      <Button text="Add Item" />
    </form>
  );
};

export default ItemForm;
