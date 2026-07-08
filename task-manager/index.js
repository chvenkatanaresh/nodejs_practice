const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// 🚨 1. Check your imports carefully
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// 🚨 2. Check your route mountings
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Base Route
app.get('/', (req, res) => {
    res.send('Welcome to the Task Manager API');
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running in development mode on port ${PORT}`);
});