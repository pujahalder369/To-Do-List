import { IoTrashBin } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";

const Todolist = ({ todos, delToDo, handleEdit }) => {
  return (
    <div className="w-[100%] flex justify-center text-center">
      <ul className="w-[40%] overflow-y-scroll no-scrollbar">
        {todos.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center gap-5 p-2 my-2 rounded shadow-md mt-[20px] px-[18px] w-[100%]"
          >
            <div className="text-2xl w-[80%] overflow-scroll no-scrollbar text-start">
              {item.text}
            </div>

            <div className="flex gap-2 w-[10%] justify-end">
              <button onClick={() => handleEdit(item.id)}>
                <FaEdit size={20} />
              </button>
              <button onClick={() => delToDo(item.id)}>
                <IoTrashBin size={20} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todolist;
