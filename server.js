require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { orchestrateTask } = require('./orchestrator/workflowEngine');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// POST endpoint for generating orchestrated response
app.post('/generate', async (req, res) => {
  try {
    const { task } = req.body;

    if (!task || typeof task !== 'string' || task.trim().length === 0) {
      return res.status(400).json({ error: 'Task must be a non-empty string' });
    }

    console.log(`Processing task: ${task}`);
    const result = await orchestrateTask(task.trim());

    res.json(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;