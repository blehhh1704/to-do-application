import { getTasks } from "./api.js";

import 
{
    showLoading,
    showError,
    renderTasks,
    showInputError,
    getInputValue,
    clearInput
} from "./ui.js";

let tasks = [];

const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

async function loadTasks() 
{
    showLoading();

    try 
    {
        tasks = await getTasks();
        console.log(tasks);
        renderTasks(tasks);
    } catch (error) 
    {
        console.error(error);
        showError();
    }
}

form.addEventListener("submit", function (event) 
{
    event.preventDefault();

    const title = getInputValue().trim();

    if (title === "") 
    {
        showInputError();
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    clearInput();
    renderTasks(tasks);
});

taskList.addEventListener("change", function (event) 
{
    if (event.target.classList.contains("complete-checkbox")) 
        {
        const id = Number(event.target.dataset.id);

        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id === id) {
                tasks[i].completed = event.target.checked;
                break;
            }
        }

        renderTasks(tasks);
    }
});

taskList.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-button")) {
        const id = Number(event.target.dataset.id);
        const remainingTasks = [];

        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id !== id) {
                remainingTasks.push(tasks[i]);
            }
        }

        tasks = remainingTasks;
        renderTasks(tasks);
    }
});

loadTasks();
