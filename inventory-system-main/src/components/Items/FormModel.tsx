import React, { useEffect } from "react";
import Modal from "../Modal";
import InputField from "../Inputs/InputField";
import Button from "../Buttons/Button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

interface PropType {
  isOpen: boolean;
  setIsOpen: (value: React.SetStateAction<boolean>) => void;
  product: any;
  updateProduct: (id: string, data: any) => void;
  fetchProduct: () => Promise<void>;
}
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
const FormModel: React.FC<PropType> = ({
  isOpen,
  setIsOpen,
  product,
  updateProduct,
  fetchProduct,
}) => {
  const { register, setValue, handleSubmit } = useForm<formType>({
    resolver: zodResolver(FormSchema),
  });
  useEffect(() => {
    setValue("productName", product.productName);
    setValue("purchasePrice", product.purchasePrice);
    setValue("sellingPrice", product.sellingPrice);
    setValue("stockQuntity", product.stockQuntity);
    setValue("minQuantity", product.minQuantity);
  }, [product, setValue]);
  const handleFormSubmision = (data: formType) => {
    updateProduct(product.id, data);
    fetchProduct();
    setIsOpen(false);
  };
  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(!isOpen)}>
      <form
        action=""
        className="flex gap-2  mt-4 flex-col"
        onSubmit={handleSubmit(handleFormSubmision)}
      >
        <InputField
          type="text"
          label="Product Name"
          {...register("productName")}
        />

        <InputField
          type="number"
          label="purchasePrice"
          {...register("purchasePrice")}
        />

        <InputField
          type="text"
          label="sellingPrice"
          {...register("sellingPrice")}
        />

        <InputField
          type="number"
          label="stockQuntity"
          {...register("stockQuntity")}
        />

        <InputField
          type=" number"
          label="minQuantity"
          {...register("minQuantity")}
        />

        <Button text="Add Item" />
      </form>
    </Modal>
  );
};

export default FormModel;
