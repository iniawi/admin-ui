import React from "react";

function Input(props) {
  const {
    id,
    variant = "bg-special-mainBg border border-gray-03",
    ...rest
  } = props;

  return (
    <input
      className={`py-3 pl-4 text-sm rounded-md w-full ${variant} focus:border-black focus:outline-none text-gray-01`}
      id={id}
      {...rest}
    />
  );
}

export default Input;
