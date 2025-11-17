export default function MainButtons({ onAdd, filter, setFilter, hasTasks }) {
  return (
    <div className="main-btns">
      <div className="add-btn">
        <button onClick={onAdd}>
          {hasTasks ? "Add New Task" : "Add a New To-Do"}
        </button>
      </div>
      <div className="btns-group">
        <button
          onClick={() => setFilter("all")}
          style={{
            backgroundColor: filter === "all" ? "#343f6b" : "#e7ecf8",
            color: filter === "all" ? "white" : "black",
          }}>
          All
        </button>
        <button
          onClick={() => setFilter("todo")}
          style={{
            backgroundColor: filter === "todo" ? "#343f6b" : "#e7ecf8",
            color: filter === "todo" ? "white" : "black",
          }}>
          To-do
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            backgroundColor: filter === "completed" ? "#343f6b" : "#e7ecf8",
            color: filter === "completed" ? "white" : "black",
          }}>
          Completed
        </button>
      </div>
    </div>
  );
}
