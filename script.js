console.log("JS connect!");

const Tasks = JSON.parse(localStorage.getItem("MyToDoList")) || [];

const form = document.querySelector(".task-form");

const myTasks = document.querySelector(".MyTasks");

const taskList = document.getElementById("task-list");

const showTasksButton = document.getElementById("showTasksButton");

const deleteTaskButton = document.getElementById("deleteTaskButton");

const messageDiv = document.getElementById("message");

function saveTask() {
    localStorage.setItem("MyToDoList", JSON.stringify(Tasks));
}




myTasks.addEventListener("button", function(event) {
    event.preventDefault();

    const title = document.getElementById("task-title").value.trim();
    const desc = document.getElementById("task-desc").value.trim();
    const due = document.getElementById("task-due").value.trim();

    if (!title) {
        alert("Please enter a title for the task!");
        return;
    }

    Tasks.push({ title, desc, due, done: false });
    saveTask();
    form.reset();
    //displayTasks(); // عرض المهام بعد الإضافة
});


form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("task-title").value.trim();
    const desc = document.getElementById("task-desc").value.trim();
    const due = document.getElementById("task-due").value.trim();

    if (!title) {
        alert("Please enter a title for the task!");
        return;
    }

    Tasks.push({ title, desc, due, done: false });
    saveTask();
    form.reset();
    //displayTasks(); // عرض المهام بعد الإضافة
});

function displayTasks() {
    messageDiv.textContent = ""; // مسح الرسالة القديمة
    taskList.innerHTML = "";

    if (Tasks.length === 0) {
        messageDiv.textContent  = "No tasks found! Please add some tasks.";
        return;
    }

    Tasks.forEach((task) => {
        const li = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = "Title: " + task.title + ", Desc: " + (task.desc || "No description") + ", Due: " + (task.due || "No due date") + (task.done ? " ✅" : "" );
        li.appendChild(taskText);

        const doneButton = document.createElement("button");
        doneButton.textContent = "Task Done";
        doneButton.style.marginLeft = "20px";
        doneButton.style.marginTop = "5px";
        doneButton.addEventListener("click", () => {
            task.done = !task.done;
            saveTask();
            displayTasks();
        });
        li.appendChild(doneButton);

        taskList.appendChild(li);
    });
}

showTasksButton.addEventListener("click", displayTasks);

deleteTaskButton.addEventListener("click", function() {
    const remainingTasks = Tasks.filter(task => !task.done);
    Tasks.length = 0;
    Tasks.push(...remainingTasks);
    saveTask();
    displayTasks();
});

window.addEventListener("DOMContentLoaded", displayTasks);
