// ========================================
// Types
// ========================================

type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
};

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================

// Validate task information
function validateTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
): boolean {
  if (title.trim() === "") {
    console.log("Task title cannot be empty!");
    return false;
  }

  if (![1, 2, 3].includes(priority)) {
    console.log("Priority must be 1, 2 or 3!");
    return false;
  }

  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    console.log("Estimated time must be greater than zero!");
    return false;
  }

  return true;
}

// Create a new task
function addTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (!validateTask(title, priority, estimatedMinutes)) {
    return undefined;
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description?.trim() || undefined,
    priority,
    estimatedMinutes,
    spentMinutes: 0,
    isCompleted: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);

  console.log(`Task added: ${task.title}`);

  return task;
}
// Get all tasks
function getTasks(): Task[] {
  return tasks;
}

// Get a task by ID
function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}
// Update an existing task
function updateTask(
  id: string,
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  if (!validateTask(title, priority, estimatedMinutes)) {
    return;
  }

  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}

// Complete a task
function completeTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  task.isCompleted = true;

  console.log(`Task completed: ${task.title}`);
}

// Reopen a task
function reopenTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  task.isCompleted = false;

  console.log(`Task reopened: ${task.title}`);
}

// Register spent time
function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  if (!Number.isFinite(minutes) || minutes <= 0) {
    console.log("Spent time must be greater than zero!");
    return;
  }

  task.spentMinutes += minutes;

  console.log(`Added ${minutes} minutes to: ${task.title}`);
}

// Remove a task
function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("Task not found!");
    return;
  }

  const removedTask = tasks[index];

  tasks.splice(index, 1);

  console.log(`Task removed: ${removedTask.title}`);
}

// Search for tasks
function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.title.toLowerCase().includes(searchQuery));
}

// Get completed tasks
function getCompletedTasks(): Task[] {
  return tasks.filter((task) => task.isCompleted);
}

// Get pending tasks
function getPendingTasks(): Task[] {
  return tasks.filter((task) => !task.isCompleted);
}

// Get the number of tasks
function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}

// Get tasks sorted by title
function getSortedTasks(): Task[] {
  return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

// Get a readable priority label
function getPriorityLabel(priority: number): string {
  switch (priority) {
    case 1:
      return "Low";

    case 2:
      return "Medium";

    case 3:
      return "High";

    default:
      return "Unknown";
  }
}

// Get a readable status label
function getStatusLabel(isCompleted: boolean): string {
  return isCompleted ? "Completed" : "Not completed";
}

// Display a task list
function displayTasks(taskList: Task[] = tasks): void {
  console.log(`
================================
          TASK TRACKER
================================
`);

  if (taskList.length === 0) {
    console.log("No tasks available.");
  } else {
    taskList.forEach((task, index) => {
      const {
        title,
        description,
        priority,
        isCompleted,
        estimatedMinutes,
        spentMinutes,
        createdAt,
      } = task;

      const displayDescription = description || "No description provided";

      const priorityLabel = getPriorityLabel(priority);
      const statusLabel = getStatusLabel(isCompleted);

      let remainingMinutes = estimatedMinutes - spentMinutes;

      let exceededMinutes = 0;

      if (remainingMinutes < 0) {
        exceededMinutes = -remainingMinutes;
        remainingMinutes = 0;
      }
      const formattedDate = new Date(createdAt).toLocaleDateString("sv-SE");

      console.log(`${index + 1}. ${title}`);
      console.log("--------------------------------");

      console.log(`Description: ${displayDescription}`);
      console.log(`Priority: ${priorityLabel}`);
      console.log(`Status: ${statusLabel}`);
      console.log(`Estimated time: ${estimatedMinutes} minutes`);
      console.log(`Spent time: ${spentMinutes} minutes`);
      console.log(`Remaining time: ${remainingMinutes} minutes`);

      if (exceededMinutes > 0) {
        console.log(`Exceeded time: ${exceededMinutes} minutes`);
      }

      console.log(`Created: ${formattedDate}`);
      console.log("");
    });
  }

  console.log(`
================================
Total tasks: ${getTaskCount(taskList)}
================================
`);
}

// Display application statistics
function displayStatistics(): void {
  const totalTasks = getTaskCount();
  const completedTasks = getCompletedTasks().length;
  const pendingTasks = getPendingTasks().length;

  const completionRate =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  console.log(`
================================
          STATISTICS
================================

Total tasks: ${totalTasks}
Completed: ${completedTasks}
Pending: ${pendingTasks}
Completion rate: ${completionRate.toFixed(0)}%

================================
`);
}

// Create an independent backup
function getBackup(): Task[] {
  return structuredClone(tasks);
}

// ========================================
// Application
// ========================================

// Test statistics with an empty task list
displayStatistics();

// Test addTask()
const firstTask = addTask(
  "Learn TypeScript",
  3,
  60,
  "Practice TypeScript fundamentals",
);
const secondTask = addTask("Practice CSS", 2, 45);
const thirdTask = addTask("Learn Git", 1, 30);

addTask("Update portfolio", 2, 120, "Add recent projects to portfolio");

addTask("Read documentation", 1, 30);

addTask("", 2, 30);
addTask("   ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid time", 2, -10);

// Test getTasks()
console.log(getTasks());

// Test getTaskById()
if (firstTask) {
  console.log(getTaskById(firstTask.id));
}

console.log(getTaskById("invalid-id"));

// Test updateTask()
if (secondTask) {
  updateTask(
    secondTask.id,
    "Practice modern CSS",
    3,
    90,
    "Practice Flexbox and Grid",
  );

  console.log(getTaskById(secondTask.id));
}

// Test invalid updates
if (firstTask) {
  updateTask(firstTask.id, "", 3, 60);
  updateTask(firstTask.id, "Invalid update", 8, 60);
  updateTask(firstTask.id, "Invalid update", 3, -20);
}

updateTask("invalid-id", "Unknown task", 2, 30);

// Test completeTask() and reopenTask()
if (firstTask) {
  completeTask(firstTask.id);
  console.log(firstTask.isCompleted);

  reopenTask(firstTask.id);
  console.log(firstTask.isCompleted);
}

// Test invalid IDs
completeTask("invalid-id");
reopenTask("invalid-id");

// Test addSpentTime()
if (firstTask) {
  addSpentTime(firstTask.id, 30);
  addSpentTime(firstTask.id, 40);

  console.log(firstTask.spentMinutes);
}

// Test invalid spent time
if (firstTask) {
  addSpentTime(firstTask.id, -10);
  addSpentTime(firstTask.id, 0);
  addSpentTime(firstTask.id, NaN);
}

// Test invalid ID
addSpentTime("invalid-id", 20);

// Test removeTask()
if (thirdTask) {
  removeTask(thirdTask.id);
}

// Test invalid ID
removeTask("invalid-id");

console.log(getTasks());

// Test searchTasks()
console.log(searchTasks("learn"));
console.log(searchTasks("LEARN"));
console.log(searchTasks("typescript"));
console.log(searchTasks("something else"));

// Test completed and pending tasks
if (firstTask) {
  completeTask(firstTask.id);
}

console.log("Completed tasks:");
console.log(getCompletedTasks());

console.log("Pending tasks:");
console.log(getPendingTasks());

console.log("All tasks:");
console.log(getTasks());

// Test getSortedTasks()
addTask("Learn Git", 1, 30);

console.log("Sorted tasks:");
console.log(getSortedTasks());

console.log("Original tasks:");
console.log(getTasks());

// Test getPriorityLabel()
console.log(getPriorityLabel(1));
console.log(getPriorityLabel(2));
console.log(getPriorityLabel(3));
console.log(getPriorityLabel(5));

// Test getStatusLabel()
console.log(getStatusLabel(true));
console.log(getStatusLabel(false));

// Test displayTasks()
console.log("\n--- All tasks ---");
displayTasks();

console.log("\n--- Search results ---");
displayTasks(searchTasks("learn"));

console.log("\n--- Completed tasks ---");
displayTasks(getCompletedTasks());

console.log("\n--- Pending tasks ---");
displayTasks(getPendingTasks());

console.log("\n--- Sorted tasks ---");
displayTasks(getSortedTasks());

console.log("\n--- Empty task list ---");
displayTasks([]);

// Test getTaskCount()
console.log("Total tasks:", getTaskCount());
console.log("Completed tasks:", getTaskCount(getCompletedTasks()));
console.log("Empty list:", getTaskCount([]));

// Test displayStatistics()
displayStatistics();

// Test getBackup()
const backupTasks = getBackup();

const backupTask = backupTasks[0];

if (backupTask) {
  backupTask.title = "Modified backup task";
}

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);
