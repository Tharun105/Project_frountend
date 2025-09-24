const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Enable CORS for frontend (adjust origin if needed)
// This should be placed before any routes to ensure all requests are covered by CORS
app.use(cors({ origin: 'http://localhost:5173' })); // Vite default port for local dev

// Middleware to parse JSON requests
app.use(express.json());

// PostgreSQL connection pool
const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

// Set up Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can use other email services like SendGrid, etc.
  auth: {
    user: process.env.EMAIL_USER, // Email from which the email will be sent
    pass: process.env.EMAIL_PASS, // App password (or actual password if using Gmail)
  },
});

// Send email function
const sendTaskEmail = async (email, task) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email, // User's email address
      subject: 'New Task Assigned',
      text: `You have been assigned a new task:\n\nTask Name: ${task.name}\nTime: ${task.time}\nDate: ${task.date}\nCompleted: ${task.completed ? 'Yes' : 'No'}`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully!');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// === GET tasks ===
app.get('/api/tasks', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY date, time');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).json({ error: 'Error fetching tasks' });
  }
});

// === POST task ===
app.post('/api/tasks', async (req, res) => {
  const { name, time, date, completed, email } = req.body; // Ensure email is included in the request body
  try {
    const result = await pool.query(
      'INSERT INTO tasks (name, time, date, completed) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, time, date, completed || false]
    );

    // After the task is inserted, send an email to the user
    await sendTaskEmail(email, result.rows[0]);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error inserting task:', err);
    res.status(500).json({ error: 'Failed to insert task' });
  }
});

// === PATCH task completion ===
app.patch('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  try {
    const result = await pool.query(
      'UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *',
      [completed, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error('Error updating task:', err);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// General error handler for unhandled errors
app.use((err, req, res, next) => {
  console.error('Unexpected error:', err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
