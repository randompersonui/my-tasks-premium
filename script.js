/* =================================
   ELEMENTS
================================= */

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const emptyState = document.getElementById("emptyState");

const allCount = document.getElementById("allCount");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const clearCompleted = document.getElementById("clearCompleted");

const filters = document.querySelectorAll(".filter");

const dayName = document.getElementById("dayName");
const currentDate = document.getElementById("currentDate");


/* =================================
   DATA
================================= */

let tasks = JSON.parse(localStorage.getItem("taskflowTasks")) || [];

let currentFilter = "all";


/* =================================
   DATE
================================= */

function showDate() {

    const date = new Date();

    const day = date.toLocaleDateString("en-US", {
        weekday: "long"
    });

    const formattedDate = date.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short"
    });

    dayName.textContent = day;
    currentDate.textContent = formattedDate;
}

showDate();


/* =================================
   SAVE TASKS
================================= */

function saveTasks() {
    localStorage.setItem(
        "taskflowTasks",
        JSON.stringify(tasks)
    );
}


/* =================================
   ADD TASK
================================= */

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.unshift(newTask);

    taskInput.value = "";

    saveTasks();
    renderTasks();

    taskInput.focus();
}


/* =================================
   DELETE TASK
================================= */

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}


/* =================================
   TOGGLE TASK
================================= */

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}


/* =================================
   FILTER TASKS
================================= */

function getFilteredTasks() {

    if (currentFilter === "active") {
        return tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        return tasks.filter(task => task.completed);
    }

    return tasks;
}


/* =================================
   RENDER TASKS
================================= */

function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <button
                class="checkbox"
                aria-label="Complete task"
            ></button>

            <div class="task-content">
                <p class="task-text"></p>
            </div>

            <button
                class="delete-btn"
                aria-label="Delete task"
            >
                ×
            </button>
        `;

        const taskText = li.querySelector(".task-text");

        taskText.textContent = task.text;

        const checkbox = li.querySelector(".checkbox");

        checkbox.addEventListener("click", () => {
            toggleTask(task.id);
        });

        const deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(li);
    });

    updateCounts();
    updateProgress();
    updateEmptyState();
}


/* =================================
   COUNTS
================================= */

function updateCounts() {

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const active = tasks.length - completed;

    allCount.textContent = tasks.length;
    activeCount.textContent = active;
    completedCount.textContent = completed;
}


/* =================================
   PROGRESS
================================= */

function updateProgress() {

    if (tasks.length === 0) {

        progressText.textContent = "0% completed";

        progressFill.style.width = "0%";

        return;
    }

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const percentage = Math.round(
        (completed / tasks.length) * 100
    );

    progressText.textContent =
        `${percentage}% completed`;

    progressFill.style.width =
        `${percentage}%`;
}


/* =================================
   EMPTY STATE
================================= */

function updateEmptyState() {

    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
}


/* =================================
   FILTER BUTTONS
================================= */

filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        renderTasks();
    });

});


/* =================================
   CLEAR COMPLETED
================================= */

clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(
        task => !task.completed
    );

    saveTasks();
    renderTasks();
});


/* =================================
   ADD BUTTON
================================= */

addTaskBtn.addEventListener("click", addTask);


/* =================================
   ENTER KEY
================================= */

taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        addTask();
    }

});


/* =================================
   INITIAL RENDER
================================= */

renderTasks();