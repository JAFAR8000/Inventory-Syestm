import { InputHTMLAttributes, forwardRef, useState } from "react";
// import ErrorText from "../errors/ErrorText";
import { GoEye, GoEyeClosed } from "react-icons/go";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
  label?: string;
  error?: string;
  placeholder?: string;
  type?: string;
  inputClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
};

const InputField = forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      type,
      inputClassName,
      wrapperClassName,
      labelClassName,
      placeholder,
      ...inputParams
    },
    ref
  ) => {
    const [passwordShow, setPasswordShow] = useState(false);

    return (
      <div className={`min-w-full mb-3 ${wrapperClassName}`}>
        <label
          htmlFor="name"
          className={`font-medium text-xs block mb-1 ${labelClassName}`}
        >
          {label}
        </label>
        <div
          className={`${inputClassName} bg-white flex justify-between items-center rounded-md w-full px-2 py-3 shadow border-[1px] border-neutral-300`}
        >
          <input
            type={
              type === "password" && passwordShow
                ? "text"
                : type === "password" && !passwordShow
                ? "password"
                : type
            }
            ref={ref}
            {...inputParams}
            placeholder={placeholder}
            className={`outline-none w-full bg-transparent font-medium placeholder:text-neutral-400 text-xs ${
              label === "Your Prestige+ Number" && "text-center"
            }`}
          />
          {type === "password" &&
            (passwordShow ? (
              <GoEye
                size={20}
                className="text-secondary"
                onClick={() => setPasswordShow(!passwordShow)}
              />
            ) : (
              <GoEyeClosed
                size={20}
                className="text-secondary"
                onClick={() => setPasswordShow(!passwordShow)}
              />
            ))}
        </div>
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;
