import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // Use relative API path (Vercel proxy will rewrite it)
  const API = "/api/tasks";
  const TOKEN =
    "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoicHJha2FzaC1kZW1vIiwicm9sZSI6InRlc3RlciIsImlhdCI6MTc2MjM2ODAwNCwiZXhwIjoxNzY0OTYwMDA0fQ.rvm3NLts-OyGdJhCYZ1Bi0jbAXD0x1wQrAP2BSl_cSg";

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const axiosConfig = {
    headers: {
      Authorization: TOKEN,
      "Content-Type": "application/json",
    },
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API, axiosConfig);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await axios.post(API, { title, description }, axiosConfig);
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`, axiosConfig);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h2 className="title">Task Manager (AWS Backend ✅)</h2>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <h3 className="task-title">Tasks:</h3>
      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-item" key={task.id}>
            <span>
              <strong>{task.title}</strong> — {task.description}
            </span>
            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
