const taskList = document.getElementById("task-list");
const message = document.getElementById("message");
const count = document.getElementById("count");

export function showLoading() {
    message.textContent = "Loading tasks...";
    message.className = "";
    taskList.innerHTML = "";
}

export function showError() {
    message.textContent = "Sorry, the tasks could not be loaded.";
    message.className = "error";
    taskList.innerHTML = "";
}

export function showEmpty() {
    message.textContent = "There are no tasks to show.";
    message.className = "";
    taskList.innerHTML = "";
}

export function showInputError() {
    message.textContent = "Please enter a task.";
    message.className = "error";
}

export function clearMessage() {
    message.textContent = "";
    message.className = "";
}

export function getInputValue() {
    return document.getElementById("task-input").value;
}

export function clearInput() {
    document.getElementById("task-input").value = "";
}

export function renderTasks(tasks) {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        showEmpty();
        updateCount(tasks);
        return;
    }

    clearMessage();

    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];

        const taskDiv = document.createElement("div");
        taskDiv.className = "task";

        if (task.completed) {
            taskDiv.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;
        checkbox.className = "complete-checkbox";

        const title = document.createElement("span");
        title.textContent = task.title;
        title.className = "task-title";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = task.id;
        deleteButton.className = "delete-button";

        taskDiv.appendChild(checkbox);
        taskDiv.appendChild(title);
        taskDiv.appendChild(deleteButton);
        taskList.appendChild(taskDiv);
    }

    updateCount(tasks);
}

function updateCount(tasks) {
    let completedTasks = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completedTasks++;
        }
    }

    count.textContent = completedTasks + " of " + tasks.length + " completed";
}
