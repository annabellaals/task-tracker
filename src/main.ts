// Application information
const appName = "Task Tracker";
const appVersion = "1.0.0";

// Task information // 
const taskTitle = "Learn TypeScript";
const taskDescription = "Practice TypeScript fundamentals";
const priority: number = 3;
const estimatedMinutes = 60;

let spentMinutes = 20;
let isCompleted = false;

// Handle missing information
const displayTitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided";

// Calculate time information
let remainingMinutes = estimatedMinutes - spentMinutes;
let exceededMinutes = 0;

const timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;

// Handle exceeded time
if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes;
    remainingMinutes = 0;
}
// Determine task status
const status = isCompleted ? "Completed" : "Not completed";

// Determine priority label
let priorityLabel: string;

switch (priority) {
    case 1:
        priorityLabel = "Low";
        break;

    case 2:
        priorityLabel = "Medium";
        break;

    case 3:
        priorityLabel = "High";
        break;

    default:
        priorityLabel = "Unknown";
}

// Display task information
console.log(`
================================
${appName} – Version ${appVersion}
================================

Title: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${status}

--------------------------------
Time information
--------------------------------

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${exceededMinutes} minutes
Time used: ${timeUsedPercentage}%

================================
`);

// Display priority warning
if (priority === 3 && !isCompleted) {
    console.log("Warning: This task has high priority!");
}

// Display time warnings
if (spentMinutes > estimatedMinutes) {
    console.log("Warning: Estimated time exceeded!");
} else if (spentMinutes === estimatedMinutes && !isCompleted) {
    console.log("Warning: No estimated time remaining!");
}

// Display completion message
if (isCompleted) {
    console.log("Great job! This task is completed.");
}