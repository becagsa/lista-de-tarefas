const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const tabPending = document.getElementById("tabPending");
const tabDone = document.getElementById("tabDone");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentTab = "pending";

renderTasks();

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

tabPending.addEventListener("click", () => {
  currentTab = "pending";
  updateTabs();
  renderTasks();
});

tabDone.addEventListener("click", () => {
  currentTab = "done";
  updateTabs();
  renderTasks();
});

function updateTabs() {
  tabPending.classList.toggle("active", currentTab === "pending");
  tabDone.classList.toggle("active", currentTab === "done");
}

function addTask() {
  const text = taskInput.value.trim();
  const date = taskDate.value;
  const time = taskTime.value;

  if (!text || !date || !time) return;

  const task = {
    id: Date.now(),
    text,
    date,
    time,
    done: false
  };

  tasks.push(task);

  taskInput.value = "";
  taskDate.value = "";
  taskTime.value = "";

  save();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );

  save();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  save();
  renderTasks();
}

taskList.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "toggle") toggleTask(id);
  if (action === "delete") deleteTask(id);
});

function renderTasks() {
  taskList.innerHTML = "";

  const filtered = tasks.filter(task =>
    currentTab === "pending" ? !task.done : task.done
  );

  filtered.forEach(task => {
    const li = document.createElement("li");

    if (task.done) li.classList.add("done");

    li.innerHTML = `
      <div class="task-info">
        <span class="task-text">${task.text}</span>
        <span class="task-date">${task.date} às ${task.time}</span>
      </div>

      <div class="actions">
        <button data-action="toggle" data-id="${task.id}">
          ${task.done ? "↩" : "✔"}
        </button>
        <button data-action="delete" data-id="${task.id}">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}