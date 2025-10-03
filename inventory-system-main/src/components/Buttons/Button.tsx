import React from "react";
interface ButtonProps {
  text: string;
  className?: string;
  handleClick?: () => void;
  type?: any;
}
const Button: React.FC<ButtonProps> = ({
  text,
  className,
  handleClick,
  type,
}) => {
  return (
    <button
      className={`bg-green-500 text-base text-white px-3 py-2 mt-5 rounded-lg ${className}`}
      onClick={handleClick}
      type={type}
    >
      {text}
    </button>
  );
};

export default Button;
