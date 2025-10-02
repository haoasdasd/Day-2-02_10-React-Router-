import { useState } from "react";

function TaskItem({ task, index, deleteTask, toggleTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.text);

  const handleSave = () => {
    if (editValue.trim() !== "") {
      editTask(index, editValue);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center justify-between p-2 border-b border-gray-200">
      {isEditing ? (
        <div className="flex items-center gap-2 w-full">
          <input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="flex-1 border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
          >
            💾 Lưu
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between w-full">
          <span
            className={`flex-1 cursor-pointer ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
            onClick={() => toggleTask(index)}
          >
            {task.text}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
            >
              ✏️ Sửa
            </button>
            <button
              onClick={() => deleteTask(index)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              ❌ Xóa
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default TaskItem;
