
import React, { useState } from "react";

function AddTask({ onAdd }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("Please enter a task");
            return;
        }

        onAdd(title);
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="add-task">
            <input
                type="text"
                placeholder="Enter your task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button type="submit">Add Task</button>
        </form>
    );
}

export default AddTask;
