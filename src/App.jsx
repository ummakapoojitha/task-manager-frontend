
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("priority");
  const [dark, setDark] = useState(false);
  const [editId, setEditId] = useState(null);

  const addTask = () => {
    if (!title.trim()) {
      alert("Please enter a task");
      return;
    }

    if (editId !== null) {
      setTasks(tasks.map(task =>
        task.id === editId
          ? { ...task, title, notes, category, priority, dueDate }
          : task
      ));
      setEditId(null);
    } else {
      setTasks([...tasks, {
        id: Date.now(),
        title,
        notes,
        category,
        priority,
        dueDate,
        completed: false
      }]);
    }

    clearForm();
  };

  const clearForm = () => {
    setTitle("");
    setNotes("");
    setCategory("Study");
    setPriority("Medium");
    setDueDate("");
  };

  const editTask = (task) => {
    setTitle(task.title);
    setNotes(task.notes);
    setCategory(task.category);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditId(task.id);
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

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks
    .filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter(task => {
      if (filter === "Pending") return !task.completed;
      if (filter === "Completed") return task.completed;
      return true;
    })
    .sort((a, b) => {
      if (sort === "priority") {
        const order = { High: 1, Medium: 2, Low: 3 };
        return order[a.priority] - order[b.priority];
      }
      if (sort === "date") {
        return (a.dueDate || "9999").localeCompare(b.dueDate || "9999");
      }
      return 0;
    });

  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
        <div>
          <h1>Task Manager</h1>
          <p>Manage your daily tasks easily</p>
        </div>
        <button onClick={() => setDark(!dark)}>
          {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <div className="dashboard">
        <div className="card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>
        <div className="card">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>
        <div className="card">
          <h3>Completed</h3>
          <h2>{completed}</h2>
        </div>
      </div>

      <section className="progress-section">
        <h3>Overall Progress: {progress}%</h3>
        <div className="progress-bar">
          <div style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="form-section">
        <h2>{editId !== null ? "Edit Task" : "Add New Task"}</h2>

        <input
          placeholder="Enter task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task notes / description"
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />

        <div className="form-row">
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option>Study</option>
            <option>Work</option>
            <option>Personal</option>
            <option>Other</option>
          </select>

          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>

        <button onClick={addTask}>
          {editId !== null ? "Update Task" : "Add Task"}
        </button>
        {editId !== null && (
          <button className="cancel" onClick={() => {
            setEditId(null);
            clearForm();
          }}>
            Cancel
          </button>
        )}
      </section>

      <section className="task-section">
        <h2>My Tasks</h2>

        <input
          placeholder="Search tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="form-row">
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="priority">Sort by Priority</option>
            <option value="date">Sort by Due Date</option>
          </select>
        </div>

        {filteredTasks.length === 0 && <p>No tasks found.</p>}

        {filteredTasks.map(task => (
          <div className="task-item" key={task.id}>
            <div className="task-info">
              <h3 className={task.completed ? "completed" : ""}>
                {task.title}
              </h3>
              {task.notes && <p>{task.notes}</p>}
              <small>Category: {task.category}</small>
              <small className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority} Priority
              </small>
              {task.dueDate && <small>Due: {task.dueDate}</small>}
            </div>

            <div className="actions">
              <button onClick={() => toggleTask(task.id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => editTask(task)}>Edit</button>
              <button className="delete" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}

        {completed > 0 && (
          <button className="delete" onClick={clearCompleted}>
            Clear Completed Tasks
          </button>
        )}
      </section>
    </div>
  );
}

export default App;
