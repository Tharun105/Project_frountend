import React, { useEffect, useState } from "react";
import axios from "axios";

const TaskDisplay = () => {
  const [tasksByDate, setTasksByDate] = useState({});

  useEffect(() => {
    axios.get("http://localhost:3001/api/tasks") // adjust port if needed
      .then(res => {
        const grouped = {};
        res.data.forEach(task => {
          const date = task.date;
          if (!grouped[date]) grouped[date] = [];
          grouped[date].push(task);
        });
        setTasksByDate(grouped);
      })
      .catch(err => console.error("Failed to load tasks", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Tasks</h2>
      {Object.keys(tasksByDate).length === 0 ? (
        <p>No tasks added.</p>
      ) : (
        Object.entries(tasksByDate).map(([date, taskList]) => (
          <div key={date} style={{ marginBottom: "1em", border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <h4>{date}</h4>
            <ul>
              {taskList.map((t) => (
                <li key={t.id}>
                  <input type="checkbox" checked={t.completed} readOnly /> {t.name} at {t.time}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskDisplay;
