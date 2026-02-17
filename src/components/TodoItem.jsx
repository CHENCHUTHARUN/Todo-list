function TodoItem({ task, index, deleteTask, toggleTask }) {
  return (
    <li>
      <div className="task-row">
        <input 
          type="checkbox" 
          checked={task.completed}
          onChange={() => toggleTask(index)}
        />

        <div className="task-content">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <span className="task-time">⏰ {task.time}</span>
        </div>

        <button onClick={() => deleteTask(index)}>❌</button>
      </div>
    </li>
  );
}

export default TodoItem;
