const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks when page opens
window.onload = loadTasks;

// Add Task
addBtn.addEventListener("click", () => {

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    createTask(taskText);

    saveTask(taskText);

    taskInput.value = "";
});

// Create Task Function
function createTask(taskText, completed = false){

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <div>
            <button class="complete-btn">✔</button>
            <button class="delete-btn">✖</button>
        </div>
    `;

    // Completed task
    if(completed){
        li.classList.add("completed");
    }

    // Complete button
    li.querySelector(".complete-btn")
    .addEventListener("click", () => {

        li.classList.toggle("completed");

        updateLocalStorage();
    });

    // Delete button
    li.querySelector(".delete-btn")
    .addEventListener("click", () => {

        li.remove();

        updateLocalStorage();
    });

    taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(taskText){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: taskText,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update localStorage
function updateLocalStorage(){

    const tasks = [];

    document.querySelectorAll("#taskList li")
    .forEach(li => {

        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Tasks
function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {

        createTask(task.text, task.completed);
    });
}