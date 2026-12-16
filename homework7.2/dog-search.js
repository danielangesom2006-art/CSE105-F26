const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

function addTask(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        taskInput.focus();
        return;
    }

    const taskItem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = taskName;

    const taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = "Complete";
    completeButton.setAttribute("aria-pressed", "false");

    completeButton.addEventListener("click", () => {
        const isCompleted = taskItem.classList.toggle("completed");
        completeButton.setAttribute("aria-pressed", String(isCompleted));
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
        taskItem.remove();
        taskInput.focus();
    });

    taskActions.append(completeButton, removeButton);
    taskItem.append(taskText, taskActions);
    taskList.appendChild(taskItem);

    taskInput.value = "";
    taskInput.focus();
}

taskForm.addEventListener("submit", addTask);