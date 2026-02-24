const backendAgent = require('../agents/backendAgent');
const databaseAgent = require('../agents/databaseAgent');
const frontendAgent = require('../agents/frontendAgent');
const securityAgent = require('../agents/securityAgent');
const testAgent = require('../agents/testAgent');

async function orchestrateTask(task) {
  try {
    // Call agents sequentially
    const backend = await backendAgent(task);
    const database = await databaseAgent(task);
    const frontend = await frontendAgent(task);
    const tests = await testAgent(task);
    const security = await securityAgent(task);

    return {
      backend,
      database,
      frontend,
      tests,
      security
    };
  } catch (error) {
    console.error('Error in orchestration:', error.message);
    throw error;
  }
}

module.exports = {
  orchestrateTask
};