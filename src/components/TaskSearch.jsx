function TaskSearch({ search, setSearch }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Tìm kiếm task..."
      />
    </div>
  );
}

export default TaskSearch;
