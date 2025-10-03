import React, { FormEvent, useState } from "react";
import Modal from "../Modal";
import Heading from "../Heading";
import Button from "../Buttons/Button";

const paymentOptions = ["Easypaisa", "JazzCash", "Debit Card", "Cash"];

const PaymentModel = ({
  paymentModel,
  onModelClose,
  setPaymentMethod,
  addTrasaction,
}: {
  paymentModel: boolean;
  setPaymentMethod: React.Dispatch<
    React.SetStateAction<{
      method: string;
      createdAt: number;
    }>
  >;
  onModelClose: () => void;
  addTrasaction: any;
}) => {
  const [option, setOption] = useState("");
  const formSubmition = async (e: FormEvent) => {
    e.preventDefault();
    await addTrasaction();

    onModelClose();
  };
  return (
    <Modal isOpen={paymentModel} onClose={onModelClose}>
      <Heading text="Payment Method" />
      <form action="" onSubmit={formSubmition}>
        {/* <InputField type="text" label="Method" {...register("method")} /> */}
        <select
          id=""
          className="bg-white flex justify-between items-center rounded-md w-full px-2 py-3 shadow border-[1px] border-neutral-300"
          value={option}
          onChange={(e) => {
            setPaymentMethod({ method: e.target.value, createdAt: Date.now() });
            setOption(e.target.value);
          }}
        >
          <option value="" selected>
            Select the payment method
          </option>
          {paymentOptions.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <Button text="Save Trasaction" />
      </form>
    </Modal>
  );
};

export default PaymentModel;
