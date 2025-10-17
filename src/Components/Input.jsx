import { useState } from "react";

const Input = ({ todoapp }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    todoapp(inputValue);
    setInputValue("");
  };
  return (
    <>
      <form className="flex justify-center mt-[100px]" onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Write some think..."
          className="px-[20px] py-[10px] text-xl border-4 w-[40%] rounded-2xl outline-none"
        />
        <button
          type="submit"
          className="bg-green-600 px-[25px] py-[8px] ml-[15px] text-2xl text-white rounded-2xl"
        >
          Add Todo
        </button>
      </form>
    </>
  );
};

export default Input;
