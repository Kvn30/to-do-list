let currentTab = "daily"; // default tab
let tasks = JSON.parse(localStorage.getItem("tasks")) || { daily: [], weekly: [], monthly: [] };

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".tabs button").forEach(btn => btn.classList.remove("active"));
  document.querySelector(`.tabs button[onclick="switchTab('${tab}')"]`).classList.add("active");
  renderTasks();
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  tasks[currentTab].push({ text: taskText, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[currentTab][index].completed = !tasks[currentTab][index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks[currentTab].splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  tasks[currentTab].forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span onclick="toggleTask(${index})">${task.text}</span>
      <button onclick="deleteTask(${index})">❌</button>
    `;
    taskList.appendChild(li);
  });
}

// Initialize
switchTab("daily");
