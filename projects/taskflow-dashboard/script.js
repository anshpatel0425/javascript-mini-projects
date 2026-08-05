const totalTask = document.querySelector("#total-tasks")
const completedTask = document.querySelector("#completed-tasks")
const pendingTask = document.querySelector("#pending-tasks")
const progressFill = document.querySelector("#progress-fill")
const progressText = document.querySelector("#progress-text")
const userInput = document.querySelector("#user-input")
const addTaskBtn = document.querySelector("#add-task-btn")
const allBtn = document.querySelector("#all-btn")
const activeBtn = document.querySelector("#active-btn")
const completedBtn = document.querySelector("#completed-btn")
const taskList = document.querySelector("#task-list")
const priority = document.querySelector("#priority")

let tasks = [];
let currentFilter = "all";

function addTask(){
    const taskTitle = userInput.value.trim()
    if(taskTitle === ""){
        alert("Please enter the task")
        return;
    }
    const taskPriority = priority.value;

    const task = {
        id: Date.now(),
        title: taskTitle,
        priority: taskPriority,
        isCompleted: false
    }
    tasks.push(task);
    saveTasks()
    renderCurrentFilter()
     updateDashboard();
    updateProgress();
    userInput.value = ""
    userInput.focus();
}
addTaskBtn.addEventListener("click",addTask)
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


function renderTasks(taskArray = tasks) {
    taskList.innerHTML = ""
     
    if (taskArray.length === 0) {
        const emptyMessage = document.createElement("div")

        emptyMessage.classList.add("empty-message")

        emptyMessage.innerHTML = `
            <div class="empty-icon">📋</div>
            <h3>No tasks yet</h3>
            <p>Add your first task to get started!</p>
        `

        taskList.appendChild(emptyMessage)
        return
    }

    taskArray.forEach(function(task){

        const li = document.createElement("li")
        li.classList.add("task")
        if (task.isCompleted) {
    li.classList.add("completed");
}

        const left = document.createElement("div")
        left.classList.add("task-left")

        const right = document.createElement("div")
        right.classList.add("task-right")

        const checkBox = document.createElement("input")
        checkBox.type = "checkbox";
        checkBox.checked = task.isCompleted
        checkBox.addEventListener("change",function(){
            task.isCompleted = checkBox.checked;
            saveTasks()
            renderCurrentFilter()
            updateDashboard()
            updateProgress()
        })

        const taskP = document.createElement("p")
        taskP.textContent = task.title

        left.appendChild(checkBox);
        left.appendChild(taskP);
        li.appendChild(left)

        const prioritySpan = document.createElement("span")
        prioritySpan.classList.add("priority")
        prioritySpan.classList.add(task.priority.toLowerCase())
        prioritySpan.textContent = task.priority
        right.appendChild(prioritySpan);

        const deletebtn = document.createElement("button")
        deletebtn.classList.add("delete-btn")
        deletebtn.textContent = "🗑️"
        deletebtn.addEventListener("click",function(){
            tasks = tasks.filter(function(item){
                return item.id !== task.id;
            })
            saveTasks()
            renderCurrentFilter()
            updateDashboard()
            updateProgress()
        })

        right.appendChild(deletebtn)
        li.appendChild(right)

        taskList.appendChild(li)
    })
}

function updateDashboard(){
    totalTask.textContent = tasks.length;

    const completed = tasks.filter(function(task){
        return task.isCompleted;
    })
    completedTask.textContent = completed.length;

    const pending = tasks.length - completed.length;

    pendingTask.textContent = pending
}

function updateProgress(){
     if (tasks.length === 0) {
        progressFill.style.width = "0%";
        progressText.textContent = "0 of 0 tasks completed (0%)";
        return;
    }
    const completed = tasks.filter(function(task){
       return task.isCompleted
    })
    const percentage = Math.round((completed.length/tasks.length) * 100);

        progressFill.style.width = `${percentage}%`
        progressText.textContent = `${completed.length} of ${tasks.length} tasks completed (${percentage}%)`
    }

function filterTasks(type){
    currentFilter = type;
    localStorage.setItem("currentFilter", currentFilter);
        let filteredTasks;

         allBtn.classList.remove("active");
    activeBtn.classList.remove("active");
    completedBtn.classList.remove("active");

    if (type === "all") {
        allBtn.classList.add("active");
    } else if (type === "active") {
        activeBtn.classList.add("active");
    } else if (type === "completed") {
        completedBtn.classList.add("active");
    }

        if(type === "active"){
            filteredTasks = tasks.filter(function(task){
                return !task.isCompleted;
            })
        } else if(type === "completed"){
            filteredTasks = tasks.filter(function(task){
                return task.isCompleted;
            }) 
        }else {
                filteredTasks = tasks
            }
            renderTasks(filteredTasks)
    }
    function renderCurrentFilter() {
    filterTasks(currentFilter);
}
    
  


function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){
    const savedTask = localStorage.getItem("tasks");
    const savedFilter = localStorage.getItem("currentFilter");

    if(savedTask){
        tasks = JSON.parse(savedTask)
    }
    if (savedFilter) {
        currentFilter = savedFilter;
    }

    renderCurrentFilter()
    updateDashboard()
    updateProgress()
}

  allBtn.addEventListener("click",function(){
        filterTasks("all")
    })
    activeBtn.addEventListener("click",function(){
        filterTasks("active")
    })
    completedBtn.addEventListener("click",function(){
        filterTasks("completed")
    })

    loadTasks();