import React from "react";
interface PropType {
  text: string;
  className?: string;
}

const Heading: React.FC<PropType> = ({ text, className }) => {
  return (
    <h1 className={`text-2xl font-semibold text-slate-900 ${className} `}>
      {text}
    </h1>
  );
};

export default Heading;
