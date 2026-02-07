import React from "react";

const InputComponent = ({ value, onChange }) => {
  const inputHandler = (e) => {
    onChange(e.target.value);
    console.log(e.target.value);
  };

  return (
    <input
      className="input"
      name="todo"
      type="text"
      value={value}
      onChange={inputHandler}
    />
  );
};

export default InputComponent;
