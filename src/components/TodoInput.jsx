function TodoInput({ title, setTitle, description, setDescription, time, setTime, addTask }) {
  return (
    <div className="input-box">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default TodoInput;
