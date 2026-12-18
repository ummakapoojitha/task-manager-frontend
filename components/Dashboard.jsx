
import React from "react";

function Dashboard({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;
    const pending = total - completed;

    return (
        <div className="dashboard">
            <div className="card">
                <h3>Total Tasks</h3>
                <h2>{total}</h2>
            </div>

            <div className="card">
                <h3>Pending Tasks</h3>
                <h2>{pending}</h2>
            </div>

            <div className="card">
                <h3>Completed Tasks</h3>
                <h2>{completed}</h2>
            </div>
        </div>
    );
}

export default Dashboard;
