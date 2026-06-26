let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addTaskBtn");

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = document.getElementById("taskInput").value;
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!text.trim()) {
    alert("Enter a task");
    return;
  }

  tasks.push({
    id: Date.now(),
    text,
    category,
    priority,
    dueDate,
    completed: false
  });

  saveTasks();
  renderTasks();

  document.getElementById("taskInput").value = "";
}

function renderTasks() {

  const search =
    document.getElementById("search").value.toLowerCase();

  const filter =
    document.getElementById("filter").value;

  taskList.innerHTML = "";

  let filtered = tasks.filter(task => {
    const matchSearch =
      task.text.toLowerCase().includes(search);

    const matchFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed);

    return matchSearch && matchFilter;
  });

  filtered.forEach(task => {

    const div = document.createElement("div");

    div.className =
      `task ${task.completed ? "completed" : ""}`;

    div.innerHTML = `
      <div class="task-info">
        <h3>${task.text}</h3>

        <span>${task.category}</span><br><br>

        <span class="badge ${task.priority.toLowerCase()}">
          ${task.priority}
        </span>

        <span>📅 ${task.dueDate || "No Date"}</span>
      </div>

      <div class="actions">
        <button onclick="toggleTask(${task.id})">
          <i class="fas fa-check"></i>
        </button>

        <button onclick="editTask(${task.id})">
          <i class="fas fa-pen"></i>
        </button>

        <button onclick="deleteTask(${task.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;

    taskList.appendChild(div);
  });

  updateProgress();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);

  const newText =
    prompt("Edit task", task.text);

  if (!newText) return;

  task.text = newText;

  saveTasks();
  renderTasks();
}

function updateProgress() {

  if (tasks.length === 0) {
    document.getElementById("progress").style.width =
      "0%";

    document.getElementById("progressText").textContent =
      "0%";

    return;
  }

  const completed =
    tasks.filter(t => t.completed).length;

  const percent =
    Math.round((completed / tasks.length) * 100);

  document.getElementById("progress").style.width =
    percent + "%";

  document.getElementById("progressText").textContent =
    percent + "%";
}

function saveTasks() {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

document
  .getElementById("search")
  .addEventListener("input", renderTasks);

document
  .getElementById("filter")
  .addEventListener("change", renderTasks);

document
  .getElementById("themeBtn")
  .addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

renderTasks();