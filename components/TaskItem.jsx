
import React from "react";

function TaskItem({ task, onDelete, onToggle }) {
    return (
        <div className="task-item">
            <span className={task.status === "Completed" ? "completed" : ""}>
                {task.title}
            </span>
            <div>
                <button onClick={() => onToggle(task)}>
                    {task.status === "Completed" ? "Undo" : "Complete"}
                </button>

                <button className="delete" onClick={() => onDelete(task.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskItem;
