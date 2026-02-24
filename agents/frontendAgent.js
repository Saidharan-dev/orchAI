const axios = require('axios');

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'mistral';

// Helper function to call Ollama
async function callOllama(systemPrompt, userTask) {
  const prompt = `${systemPrompt}\n\nUser Task: ${userTask}`;
  try {
    const response = await axios.post(OLLAMA_URL, {
      model: OLLAMA_MODEL,
      prompt: prompt,
      stream: false
    });
    return response.data.response.trim();
  } catch (error) {
    console.error('Error calling Ollama:', error.message);
    throw new Error('Failed to generate response from Ollama');
  }
}

// Frontend Developer Agent
async function frontendAgent(task) {
  const systemPrompt = 'You are a frontend developer. Generate clean UI structure and component architecture.';
  return await callOllama(systemPrompt, task);
}

module.exports = frontendAgent;