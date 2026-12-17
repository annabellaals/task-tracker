// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
}

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================

// Validate task information
function validateTask(title: string, estimatedMinutes: number): boolean {
  if (title.trim() === "") {
    console.log("Task title cannot be empty!");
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
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (!validateTask(title, estimatedMinutes)) {
    return undefined;
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description?.trim() || undefined,
    priority,
    estimatedMinutes,
    spentMinutes: 0,
    status: "todo",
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
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  if (!validateTask(title, estimatedMinutes)) {
    return;
  }
  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}

// Update task status
function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  task.status = status;

  console.log(`Task status updated: ${task.title} (${status})`);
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

// Get tasks by status
function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

// Get completed tasks
function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

// Get pending tasks
function getPendingTasks(): Task[] {
  return tasks.filter((task) => task.status !== "completed");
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
function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Low";

    case "medium":
      return "Medium";

    case "high":
      return "High";
  }
}

// Get a readable status label
function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "To do";

    case "in-progress":
      return "In progress";

    case "completed":
      return "Completed";
  }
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
        status,
        estimatedMinutes,
        spentMinutes,
        createdAt,
      } = task;

      const displayDescription = description ?? "No description provided";

      const priorityLabel = getPriorityLabel(priority);
      const statusLabel = getStatusLabel(status);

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
  "high",
  60,
  "Practice TypeScript fundamentals",
);
const secondTask = addTask("Practice CSS", "medium", 45);
const thirdTask = addTask("Learn Git", "low", 30);

addTask("Update portfolio", "medium", 120, "Add recent projects to portfolio");

addTask("Read documentation", "low", 30);

addTask("", "medium", 30);
addTask("   ", "medium", 30);
addTask("Invalid time", "medium", -10);
addTask("Invalid time", "medium", 0);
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
    "high",
    90,
    "Practice Flexbox and Grid",
  );

  console.log(getTaskById(secondTask.id));
}

// Test invalid updates
if (firstTask) {
  updateTask(firstTask.id, "", "high", 60);
  updateTask(firstTask.id, "Invalid update", "high", -20);
}

updateTask("invalid-id", "Unknown task", "medium", 30);

// Test updateTaskStatus()
if (firstTask) {
  updateTaskStatus(firstTask.id, "in-progress");
  updateTaskStatus(firstTask.id, "completed");
  updateTaskStatus(firstTask.id, "todo");
}

// Test invalid ID
updateTaskStatus("invalid-id", "completed");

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

// Test filtering by status
if (firstTask) {
  updateTaskStatus(firstTask.id, "completed");
}

if (secondTask) {
  updateTaskStatus(secondTask.id, "in-progress");
}

console.log("To do tasks:");
console.log(getTasksByStatus("todo"));

console.log("In progress tasks:");
console.log(getTasksByStatus("in-progress"));

console.log("Completed tasks:");
console.log(getCompletedTasks());

console.log("Pending tasks:");
console.log(getPendingTasks());

console.log("All tasks:");
console.log(getTasks());

// Test getSortedTasks()
addTask("Learn Git", "low", 30);

console.log("Sorted tasks:");
console.log(getSortedTasks());

console.log("Original tasks:");
console.log(getTasks());

// Test getPriorityLabel()
console.log(getPriorityLabel("low"));
console.log(getPriorityLabel("medium"));
console.log(getPriorityLabel("high"));

// Test getStatusLabel()
console.log(getStatusLabel("todo"));
console.log(getStatusLabel("in-progress"));
console.log(getStatusLabel("completed"));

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
