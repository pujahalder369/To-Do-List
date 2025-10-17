import { useEffect, useState } from "react";
import Todolist from "./Components/Todolist";
import Input from "./Components/Input";
import DeleteModel from "./Components/DeleteModel";
import EditModal from "./Components/EditModal";

const App = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [delModel, setDelModel] = useState(false);
  const [selectId, setSelectId] = useState(null);

  const [editModel, setEditModel] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const AddTodo = (text) => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  const handleClick = (id) => {
    setDelModel(true);
    setSelectId(id);
  };

  const deleteCancel = () => {
    setDelModel(false);
    setSelectId(null);
  };

  const onConfirm = () => {
    setTodos(todos.filter((itemDel) => itemDel.id !== selectId));
    setSelectId(null);
    setDelModel(false);
  };

  const handleEdit = (id) => {
    setEditId(id);
    setEditModel(true);
  };

  const onCancel = () => {
    setEditId(null);
    setEditModel(false);
  };

  const onSave = (newText) => {
    editTodo(editId, newText);
    setEditId(null);
    setEditModel(false);
  };
  return (
    <>
      <h1 className="w-[100%] text-5xl text-center font-medium bg-blue-100 py-[10px]">
        TO DO LIST
      </h1>
      <Input todoapp={AddTodo} />
      <Todolist todos={todos} delToDo={handleClick} handleEdit={handleEdit} />
      {delModel && (
        <DeleteModel onConfirm={onConfirm} onCancel={deleteCancel} />
      )}
      {editModel && (
        <EditModal
          onSave={onSave}
          onCancel={onCancel}
          defaultText={todos.find((item) => item.id === editId)?.text}
        />
      )}
    </>
  );
};

export default App;
