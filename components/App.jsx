
import { useState } from "react";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    const addTask = () => {
        if (!title.trim()) {
            alert("Please enter a task");
            return;
        }

        setTasks([
            ...tasks,
            {
                id: Date.now(),
                title: title,
                completed: false
            }
        ]);

        setTitle("");
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    };

    return (
        <div className="app">
            <h1>Task Manager</h1>
            <p>Manage your daily tasks easily</p>

            <div className="dashboard">
                <div className="card">
                    <h3>Total Tasks</h3>
                    <h2>{tasks.length}</h2>
                </div>

                <div className="card">
                    <h3>Pending</h3>
                    <h2>{tasks.filter(t => !t.completed).length}</h2>
                </div>

                <div className="card">
                    <h3>Completed</h3>
                    <h2>{tasks.filter(t => t.completed).length}</h2>
                </div>
            </div>

            <div className="task-input">
                <input
                    type="text"
                    placeholder="Enter your task"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <button onClick={addTask}>Add Task</button>
            </div>

            <h2>My Tasks</h2>

            {tasks.map(task => (
                <div className="task-item" key={task.id}>
                    <span className={task.completed ? "completed" : ""}>
                        {task.title}
                    </span>

                    <div>
                        <button onClick={() => toggleTask(task.id)}>
                            {task.completed ? "Undo" : "Complete"}
                        </button>

                        <button
                            className="delete"
                            onClick={() => deleteTask(task.id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default App;
