const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasklist = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const completedcount = document.getElementById("completedCount");
const noTaskMsg = document.getElementById("noTaskMsg")
const filterButtons = document.querySelectorAll(" .filter-btn");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all"){
    tasklist.innerHTML = "";
    let filteredTasks = tasks.filter(task => {
        if(filter === "completed") return task.completed;
        if(filter === "pending") return !task.completed;
        return true;

    });

    filteredTasks.forEach((task, index) =>  {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        if(task.completed) li.classList.add("completed");


       
        li.innerHTML = `
            <span>${task.text}</span>
            <button class="btn btn-sm btn-danger">Delete</button>
        `;

        li.querySelector("span").addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks(filter);

        

        });
        li.querySelector("span").addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks(filter);

        });

        tasklist.appendChild(li);


    });
    totalCount.textContent = tasks.length;
    completedCount.textContent = tasks.filter(t => t.completed).length;
    noTaskMsg.style.display = tasks.length === 0 ? "block" : "none";
}

function addTask() {
    const text = taskInput.value.trim();
    if(text === "") {
        alert("Task cannot be empty!");
        return;
    }

    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") addTask();
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        renderTasks(btn.dataset.filter);
    });
});

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

renderTasks();
    