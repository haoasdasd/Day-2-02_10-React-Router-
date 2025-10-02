function TaskForm({ input, setInput, addTask }) {
  return (
    <div className="mb-4 flex items-center">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập task..."
        className="border border-gray-300 rounded px-3 py-2 mr-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={addTask}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
         Thêm
      </button>
    </div>
  );
}

export default TaskForm;
