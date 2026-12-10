// Task collection
const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation",
];

// Add a task
const newTask = "Learn React";

if (!tasks.includes(newTask)) {
  tasks.push(newTask);
  console.log(`Task added: ${newTask}`);
} else {
  console.log("Task already exists!");
}
// Remove a task
const taskToRemove = "Practice CSS";
const index = tasks.indexOf(taskToRemove);

if (index !== -1) {
  tasks.splice(index, 1);
  console.log(`Task removed: ${taskToRemove}`);
} else {
  console.log("Task not found!");
}

// Search for a task
const searchTask = "Learn Git";

console.log(`\nSearch: ${searchTask}`);

if (tasks.includes(searchTask)) {
  console.log("Result: Task found!");
} else {
  console.log("Result: Task not found!");
}

// Display task list
console.log(`
================================
          TASK TRACKER
================================
`);

if (tasks.length === 0) {
  console.log("No tasks available.");
} else {
  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
}

// Display statistics
console.log(`
--------------------------------
Total tasks: ${tasks.length}
================================
`);

// Create a backup of the task list
const backupTasks = [...tasks];

// Modify the backup
backupTasks.push("Learn Python");

// Display original and backup
console.log("Original tasks:");
console.log(tasks);

console.log("\nBackup tasks:");
console.log(backupTasks);
