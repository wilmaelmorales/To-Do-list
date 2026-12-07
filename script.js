const today = new Date();

document.getElementById("dateHeading").textContent =
    "Tasks for " +
    today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

function addTask() {
    let taskText = document.getElementById("taskInput").value;

    if (taskText.trim() === "") {
        return;
    }

    let taskList = document.getElementById("taskList");

    let emptyMessage = document.getElementById("emptyMessage");
    if (emptyMessage) {
        emptyMessage.remove();
    }

    let newTask = document.createElement("div");
    newTask.classList.add("task");

    newTask.innerHTML = `
        <input type="checkbox" onchange="toggleCompleted(this); updateProgress();">
        <label>${taskText}</label>
        <button onclick="this.parentElement.remove(); updateProgress(); checkEmptyList();">
            Remove
        </button>
    `;

    taskList.appendChild(newTask);

    document.getElementById("taskInput").value = "";

    updateProgress();
}

function toggleCompleted(checkbox) {
    let label = checkbox.nextElementSibling;
    label.classList.toggle("completed", checkbox.checked);
}

function removeAllTasks() {
    document.getElementById("taskList").innerHTML =
        '<p id="emptyMessage">No tasks yet. Add one above!</p>';

    updateProgress();
}

function updateProgress() {
    let checkboxes = document.querySelectorAll(
        "#taskList input[type='checkbox']"
    );

    let completed = document.querySelectorAll(
        "#taskList input[type='checkbox']:checked"
    );

    document.getElementById("progress").textContent =
        `${completed.length} / ${checkboxes.length} tasks completed`;

    if (
        checkboxes.length > 0 &&
        completed.length === checkboxes.length
    ) {
        alert("🎉 Great job! You completed all your tasks!");
    }
}

function checkEmptyList() {
    let tasks = document.querySelectorAll("#taskList .task");

    if (tasks.length === 0) {
        document.getElementById("taskList").innerHTML =
            '<p id="emptyMessage">No tasks yet. Add one above!</p>';
    }
}