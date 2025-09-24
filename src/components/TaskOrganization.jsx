import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./TaskOrganization.css";
import { Link } from "react-router-dom";

const TaskOrganization = () => {
  const [date, setDate] = useState(new Date());
  const [task, setTask] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState({});
  const [userEmail, setUserEmail] = useState("");

  const formatDateToLocalString = (date) => {
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().split("T")[0];
  };

  const formattedDate = formatDateToLocalString(date);

  const handleDateChange = (newDate) => setDate(newDate);

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/tasks");
      const data = await res.json();

      const grouped = {};
      data.forEach((task) => {
        const d = task.date;
        if (!grouped[d]) grouped[d] = [];
        grouped[d].push(task);
      });

      setTasks(grouped);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    }
  };

  const addTask = async () => {
    if (!task.trim() || !time.trim()) return;

    try {
      const res = await fetch("http://localhost:3001/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: task,
          time,
          date: formattedDate,
          completed: false,
          email: userEmail,
        }),
      });

      const newTask = await res.json();

      setTasks((prev) => {
        const updated = { ...prev };
        if (!updated[formattedDate]) updated[formattedDate] = [];
        updated[formattedDate].push(newTask);
        return updated;
      });

      setTask("");
      setTime("");
    } catch (err) {
      console.error("Error adding task", err);
    }
  };

  const toggleTaskCompletion = async (taskId, dateKey) => {
    const updatedTaskList = tasks[dateKey].map((t) =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );

    const toggledTask = updatedTaskList.find((t) => t.id === taskId);

    try {
      await fetch(`http://localhost:3001/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: toggledTask.completed }),
      });

      setTasks((prev) => ({
        ...prev,
        [dateKey]: updatedTaskList,
      }));
    } catch (err) {
      console.error("Failed to update task", err);
    }
  };

  useEffect(() => {
    fetchTasks();
    const email = localStorage.getItem("userEmail");
    if (email) {
      setUserEmail(email);
    }
  }, []);

  const allTasks = Object.values(tasks).flat();
  const completedTasks = allTasks.filter((t) => t.completed).length;
  const totalTasks = allTasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="task-organization-container">
      <h1>Task Organization</h1>
      <p>Manage your tasks with deadlines and track your progress.</p>

      <div className="calendar-container">
        <h2>Schedule Your Tasks</h2>
        <div className="calendar-wrapper">
          <Calendar
            onChange={handleDateChange}
            value={date}
            tileClassName={({ date, view }) => {
              const d = formatDateToLocalString(date);
              return view === "month" && tasks[d] ? "highlighted-date" : null;
            }}
            tileContent={({ date, view }) => {
              const d = formatDateToLocalString(date);
              if (view === "month" && tasks[d]) {
                return (
                  <div className="task-preview">
                    {tasks[d].slice(0, 2).map((t, i) => (
                      <div key={i} className="task-preview-item">
                        {t.name}
                      </div>
                    ))}
                    {tasks[d].length > 2 && (
                      <div className="task-preview-more">+{tasks[d].length - 2} more</div>
                    )}
                  </div>
                );
              }
              return null;
            }}
          />
        </div>
        <p>
          Selected Date: <strong>{formattedDate}</strong>
        </p>
      </div>

      <div className="task-input">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task name"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {tasks[formattedDate] && (
        <div className="task-section">
          <h3>Tasks for {formattedDate}</h3>
          <ul className="task-list">
            {tasks[formattedDate].map((t) => (
              <li key={t.id} className={t.completed ? "completed" : ""}>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTaskCompletion(t.id, formattedDate)}
                />
                <span>{t.name} - {t.time}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="view-all-button">
        <Link to="/all-tasks" className="view-button">
          View All Tasks
        </Link>
      </div>
    </div>
  );
};

export default TaskOrganization;
