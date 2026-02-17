import { useState, useEffect } from "react"; 
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("");

  const [currentTime, setCurrentTime] = useState(new Date()); // 👈 live watch

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Live digital clock
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addTask = () => {
    if (title.trim() === "") return;

    setTasks([
      ...tasks,
      {
        title,
        description,
        time,
        completed: false
      }
    ]);

    setTitle("");
    setDescription("");
    setTime("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="container">
      <h1>To Do List</h1>

      {/* LIVE WATCH */}
      <h2 className="live-clock">
        {currentTime.toLocaleTimeString()}
      </h2>

      <TodoInput 
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        time={time}
        setTime={setTime}
        addTask={addTask}
      />

      <TodoList 
        tasks={tasks} 
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>
  );
}

export default App;
