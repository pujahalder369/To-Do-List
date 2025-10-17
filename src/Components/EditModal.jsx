import { useState } from "react";

const EditModal = ({ onSave, onCancel, defaultText }) => {
  const [value, setValue] = useState(defaultText);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSave(value);
  };

  return (
    <div className="fixed inset-0 h-full flex items-center justify-center">
      <div className="relative bg-white rounded-xl shadow-lg p-6 w-[30%]">
        <h2 className="text-xl font-bold text-center mb-4">Edit TODO</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border px-3 py-2 rounded-md w-full outline-none"
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
