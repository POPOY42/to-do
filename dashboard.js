const welcomeName = document.getElementById("welcomeName");
let loginEmail = localStorage.getItem("username");
if (loginEmail) {
    welcomeName.textContent = loginEmail.split("@")[0];
}

// Elements
const addTaskButton = document.getElementById("addTaskButton");
const taskInput = document.getElementById("taskInput");
const taskContainer = document.getElementById("taskContainer");
const finishSection = document.getElementById("finish");
const todoSection = document.getElementById("TODO");
const finishNav = document.querySelector('a[href="#finish"]');
const todoNav = document.querySelector('a[href="#TODO"]');

// Initial state
finishSection.style.display = "none";

// Navigation
finishNav.addEventListener("click", (e) => {
    e.preventDefault();
    todoSection.style.display = "none";
    finishSection.style.display = "block";
});

todoNav.addEventListener("click", (e) => {
    e.preventDefault();
    todoSection.style.display = "block";
    finishSection.style.display = "none";
});

// Load from storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let finishedTasks = JSON.parse(localStorage.getItem("finishedTasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("finishedTasks", JSON.stringify(finishedTasks));
}

// Add Task
addTaskButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();
    if (taskText === ""){
        alert("enter a tasks");
        return;
    }

    tasks.push(taskText);
    saveTasks();
    renderTasks();
    taskInput.value = "";
});

// Render Active Tasks
function renderTasks() {
    taskContainer.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.marginBottom = "10px";

        const span = document.createElement("span");
        span.textContent = task;

        const buttonGroup = document.createElement("div");

        const finishBtn = document.createElement("button");
        finishBtn.classList.add("finishBtn");
        finishBtn.textContent = "Finish";
        finishBtn.style.marginRight = "5px";
        finishBtn.addEventListener("click", () => {
            finishedTasks.push(task);
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
            renderFinishedTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("deleteBtn")
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        buttonGroup.appendChild(finishBtn);
        buttonGroup.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(buttonGroup);

        taskContainer.appendChild(li);
    });
}

// Render Finished Tasks
function renderFinishedTasks() {
    finishSection.innerHTML = "<h3>finished tasks</h3>";
    if (finishedTasks.length === 0) {
        finishSection.innerHTML += "<p>No finished tasks yet.</p>";
        return;
    }

    const ul = document.createElement("ul");

    finishedTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.marginBottom = "10px";

        const span = document.createElement("span");
        span.textContent = task;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("deleteBtn")
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            finishedTasks.splice(index, 1);
            saveTasks();
            renderFinishedTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        ul.appendChild(li);
    });

    finishSection.appendChild(ul);
}

// Initial render
renderTasks();
renderFinishedTasks();