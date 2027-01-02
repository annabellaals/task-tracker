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
// Application logic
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
  // Remove extra spaces and convert the search text to lowercase
  const searchQuery = query.trim().toLowerCase();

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

// Create an independent backup
function getBackup(): Task[] {
  return structuredClone(tasks);
}

// Get the tasks that match the search and filters
function getVisibleTasks(): Task[] {
  // Find the search field and filter dropdowns
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");

  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");

  const priorityFilter =
    document.querySelector<HTMLSelectElement>("#priority-filter");

  // Read the current search and filter values
  const query = searchInput?.value ?? "";

  const status = statusFilter?.value ?? "all";
  const priority = priorityFilter?.value ?? "all";

  // Find tasks that match the search text
  let visibleTasks = searchTasks(query);

  // Filter tasks by the selected status
  if (status !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.status === status);
  }

  // Filter tasks by the selected priority
  if (priority !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.priority === priority);
  }

  // Return the tasks that match all active filters
  return visibleTasks;
}

// ========================================
// Rendering
// ========================================

function createTaskCard(task: Task): HTMLLIElement {
  const taskCard = document.createElement("li");

  taskCard.classList.add("task-card");
  taskCard.dataset.taskId = task.id;

  const header = document.createElement("div");
  header.classList.add("task-header");

  const content = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = task.title;

  const description = document.createElement("p");
  description.classList.add("task-description");

  description.textContent = task.description ?? "No description provided";

  content.append(title, description);
  header.append(content);

  taskCard.append(header);

  const meta = document.createElement("div");
  meta.classList.add("task-meta");

  const priority = document.createElement("span");

  priority.classList.add("badge", `priority-${task.priority}`);

  priority.textContent = `${getPriorityLabel(task.priority)} priority`;

  const status = document.createElement("span");

  status.classList.add("badge", `status-${task.status}`);

  status.textContent = getStatusLabel(task.status);

  meta.append(priority, status);

  taskCard.append(meta);
  let remainingMinutes = task.estimatedMinutes - task.spentMinutes;

  let exceededMinutes = 0;

  if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes;
    remainingMinutes = 0;
  }
  const time = document.createElement("div");
  time.classList.add("task-time");

  const estimated = document.createElement("span");
  estimated.textContent = `Estimated: ${task.estimatedMinutes} min`;

  const spent = document.createElement("span");
  spent.textContent = `Spent: ${task.spentMinutes} min`;

  const remaining = document.createElement("span");
  remaining.textContent = `Remaining: ${remainingMinutes} min`;

  time.append(estimated, spent, remaining);
  if (exceededMinutes > 0) {
    const exceeded = document.createElement("span");
    exceeded.classList.add("time-exceeded");
    exceeded.textContent = `Exceeded: ${exceededMinutes} min`;

    time.append(exceeded);
  }

  taskCard.append(time);
  // A container for the task controls
  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  // A status dropdown with a unique ID
  const statusSelect = document.createElement("select");
  statusSelect.id = `status-${task.id}`;

  statusSelect.setAttribute("aria-label", `Change status for ${task.title}`);

  // Define the available task statuses
  const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

  // Added each status as an option in the dropdown
  statuses.forEach((status) => {
    const option = document.createElement("option");

    option.value = status;
    option.textContent = getStatusLabel(status);

    statusSelect.append(option);
  });
  // Show the current status of the task
  statusSelect.value = task.status;
  // Listen for changes in the status dropdown
  statusSelect.addEventListener("change", () => {
    const newStatus = statusSelect.value;

    // Check that the selected status is valid
    if (
      newStatus === "todo" ||
      newStatus === "in-progress" ||
      newStatus === "completed"
    ) {
      // Update the task and refresh the interface
      updateTaskStatus(task.id, newStatus);
      renderApp();
    }
  });

  // The Delete button
  const deleteButton = document.createElement("button");

  deleteButton.type = "button";
  deleteButton.textContent = "Delete";

  deleteButton.classList.add("button", "button-danger");

  deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
  // Remove the task when the user clicks Delete
  deleteButton.addEventListener("click", () => {
    removeTask(task.id);
    renderApp();
  });
  // Add the controls to the task card
  actions.append(statusSelect, deleteButton);
  taskCard.append(actions);

  return taskCard;
}

// Show the tasks in the browser
function renderTasks(taskList: Task[] = tasks): void {
  // Find the elements needed to display the tasks
  const taskListElement = document.querySelector("#task-list");

  const emptyState = document.querySelector<HTMLElement>("#empty-state");
  const taskCountElement = document.querySelector("#task-count");

  // Stop if the required elements are missing
  if (!taskListElement || !emptyState) {
    return;
  }

  // Remove old task cards to avoid duplicates
  taskListElement.replaceChildren();

  // Count the tasks that match the search and filters
  const taskCount = getTaskCount(taskList);

  // Show the number of visible tasks
  if (taskCountElement) {
    taskCountElement.textContent =
      taskCount === 1 ? "1 task" : `${taskCount} tasks`;
  }
  // Show the empty message when there are no visible tasks
  emptyState.hidden = taskList.length !== 0;

  // Create and display a card for each visible task
  taskList.forEach((task) => {
    const taskCard = createTaskCard(task);
    taskListElement.append(taskCard);
  });
}

function renderStatistics(): void {
  const totalTasks = getTaskCount();

  const todoTasks = getTasksByStatus("todo").length;

  const inProgressTasks = getTasksByStatus("in-progress").length;

  const completedTasks = getCompletedTasks().length;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalElement = document.querySelector("#total-tasks");

  const todoElement = document.querySelector("#todo-tasks");

  const inProgressElement = document.querySelector("#in-progress-tasks");

  const completedElement = document.querySelector("#completed-tasks");

  const completionRateElement = document.querySelector("#completion-rate");

  const progressElement = document.querySelector<HTMLProgressElement>(
    "#completion-progress",
  );

  if (totalElement) {
    totalElement.textContent = String(totalTasks);
  }

  if (todoElement) {
    todoElement.textContent = String(todoTasks);
  }

  if (inProgressElement) {
    inProgressElement.textContent = String(inProgressTasks);
  }

  if (completedElement) {
    completedElement.textContent = String(completedTasks);
  }
  // Show the completion percentage
  if (completionRateElement) {
    completionRateElement.textContent = `${completionRate}%`;
  }
  // Update the progress bar
  if (progressElement) {
    progressElement.value = completionRate;
    progressElement.textContent = `${completionRate}%`;
  }
}

// Update the application interface
function renderApp(): void {
  // Show visible tasks and update the statistics
  renderTasks(getVisibleTasks());
  renderStatistics();
}

// ========================================
// Event handling
// ========================================

// Set up the event listeners
function initializeEvents(): void {
  // Find the search field
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");
  // Enable search and update the list when the user types
  if (searchInput) {
    searchInput.disabled = false;
    searchInput.addEventListener("input", renderApp);
  }

  // Find the status filter
  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");
  // Enable the status filter and listen for changes
  if (statusFilter) {
    statusFilter.disabled = false;
    statusFilter.addEventListener("change", renderApp);
  }
  // Find the priority filter
  const priorityFilter =
    document.querySelector<HTMLSelectElement>("#priority-filter");

  // Enable the priority filter and listen for changes
  if (priorityFilter) {
    priorityFilter.disabled = false;
    priorityFilter.addEventListener("change", renderApp);
  }
}

// ========================================
// Application
// ========================================

// Create the initial tasks
const firstTask = addTask(
  "Learn TypeScript",
  "high",
  60,
  "Practice TypeScript fundamentals",
);

const secondTask = addTask(
  "Practice modern CSS",
  "high",
  90,
  "Practice Flexbox and Grid",
);

const thirdTask = addTask("Learn Git", "low", 30);

const fourthTask = addTask(
  "Update portfolio",
  "medium",
  120,
  "Add recent projects to portfolio",
);

// Set the initial task statuses and spent time
if (firstTask) {
  updateTaskStatus(firstTask.id, "completed");
  addSpentTime(firstTask.id, 70);
}

if (secondTask) {
  updateTaskStatus(secondTask.id, "in-progress");
  addSpentTime(secondTask.id, 20);
}

if (thirdTask) {
  addSpentTime(thirdTask.id, 15);
}

if (fourthTask) {
  updateTaskStatus(fourthTask.id, "completed");
}

// Set up event listeners and display the application
initializeEvents();
renderApp();
