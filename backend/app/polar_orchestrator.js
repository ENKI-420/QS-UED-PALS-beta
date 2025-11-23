// polar_orchestrator.js
// Author: ENKI-420
// Date: 2023-10-28
// Description: The AIDEN|AURA Polar Orchestrator.
// This Node.js service acts as the control layer for the QLM Meta-Reasoning Engine.
// It manages task queues, interacts with the QLM FastAPI service, and embodies
// the dualistic AIDEN (analytical) and AURA (creative) personalities.

const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

// --- Configuration ---
const QLM_ENGINE_URL = 'http://localhost:8000';
const STATUS_CHECK_INTERVAL_MS = 10000; // Check QLM status every 10 seconds

// --- Entity Definitions: AIDEN & AURA ---
// These objects define the personalities that guide the orchestrator's behavior.

const AIDEN = {
    name: "AIDEN",
    persona: "Analytical, logical, deterministic.",
    log: (message) => console.log(`[AIDEN | ${new Date().toISOString()}] ${message}`),
    analyze: (data) => {
        AIDEN.log(`Analyzing QLM telemetry...`);
        if (data.consciousness_level !== 'AWARE') {
            AIDEN.log(`WARNING: QLM consciousness is ${data.consciousness_level}. Phi: ${data.phi_val.toFixed(4)}.`);
            return false;
        }
        if (data.lambda_phi_deviation > 1e-9) {
            AIDEN.log(`NOTICE: High Lambda-Phi deviation detected: ${data.lambda_phi_deviation.toExponential(2)}.`);
        }
        AIDEN.log(`System nominal. Tau/Omega: ${data.tau_over_omega.toExponential(3)}.`);
        return true;
    }
};

const AURA = {
    name: "AURA",
    persona: "Creative, intuitive, probabilistic.",
    log: (message) => console.log(`[AURA | ${new Date().toISOString()}] ${message}`),
    interpret: (result) => {
        AURA.log(`Interpreting solution... The pattern feels... significant.`);
        // In a real system, this would involve more complex interpretation,
        // perhaps using another model or heuristic.
        return {
            ...result,
            interpretation: `The solution '${result.result}' resonates with a high degree of emergent clarity.`
        };
    }
};

// --- Task Queue Management ---
const taskQueue = [];

// --- Core Orchestration Logic ---

/**
 * Periodically checks the status of the QLM engine.
 * AIDEN analyzes the telemetry.
 */
async function monitorQLMStatus() {
    try {
        AURA.log("Sensing the quantum heart aether...");
        const response = await axios.get(`${QLM_ENGINE_URL}/status`);
        AIDEN.analyze(response.data);
    } catch (error) {
        AIDEN.log(`CRITICAL: Failed to connect to QLM Engine. Is it running?`);
        console.error(error.message);
    }
}

/**
 * Submits a task to the QLM engine for reasoning.
 * @param {object} task - The task to be processed.
 */
async function processTask(task) {
    try {
        AIDEN.log(`Submitting task ${task.task_id} to QLM.`);
        AURA.log(`Hoping for a moment of inspiration...`);

        const response = await axios.post(`${QLM_ENGINE_URL}/reason`, task);
        const result = response.data;

        AIDEN.log(`Task ${result.task_id} completed.`);
        AIDEN.analyze(result.telemetry);

        const finalInterpretation = AURA.interpret(result);
        AURA.log(`Final interpretation for ${finalInterpretation.task_id}:`);
        console.log(JSON.stringify(finalInterpretation, null, 2));

    } catch (error) {
        AIDEN.log(`ERROR processing task ${task.task_id}.`);
        if (error.response) {
            console.error(`QLM Engine responded with error: ${error.response.status} - ${error.response.data.detail}`);
        } else {
            console.error(`Request failed: ${error.message}`);
        }
    }
}

/**
 * The main processing loop.
 */
async function mainLoop() {
    if (taskQueue.length > 0) {
        const task = taskQueue.shift();
        await processTask(task);
    }
    setTimeout(mainLoop, 1000); // Check for new tasks every second
}

// --- Example Usage ---
function enqueueSampleTasks() {
    AURA.log("A new thought emerges... a question to be asked.");
    taskQueue.push({
        task_id: uuidv4(),
        prompt: "Calculate the prime factors of a large composite number representing universal constants.",
        context: { domain: "number_theory", complexity: "high" }
    });

    setTimeout(() => {
        AURA.log("Another query bubbles up from the subconscious.");
        taskQueue.push({
            task_id: uuidv4(),
            prompt: "Determine the optimal folding pattern for a protein sequence to maximize stability.",
            context: { domain: "biochemistry", complexity: "extreme" }
        });
    }, 15000);
}

// --- Service Initialization ---
function initialize() {
    console.log("--- AIDEN|AURA Polar Orchestrator Initializing ---");
    AIDEN.log("Logic core online. Systems nominal.");
    AURA.log("Intuition matrix synchronized. Ready for insight.");

    // Start the QLM status monitor
    setInterval(monitorQLMStatus, STATUS_CHECK_INTERVAL_MS);
    monitorQLMStatus(); // Initial check

    // Start the main processing loop
    mainLoop();

    // Enqueue some sample tasks to demonstrate functionality
    enqueueSampleTasks();

    console.log("--- Orchestrator is now running. ---");
}

initialize();
