const to_do = document.querySelector("#todo");
const inProgress = document.querySelector("#in-progress"); 
const review = document.querySelector("#review");
const done = document.querySelector("#done");

const taskCards = document.querySelectorAll(".task-card");
let dragElement = null;

const addTaskButton = document.querySelector(".add-task-btn");
const modal = document.querySelector(".modal");
const bgModal = document.querySelector(".bg");
const newTaskButton = document.querySelector(".add-new-task-btn");

const taskTitle = document.querySelector(".task-title");
const taskDescription = document.querySelector(".task-description");

const columns = [to_do,inProgress,review,done];

;
if(localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"));
    for(const col in data){
        const column = document.querySelector(`#${col}`);
        data[col].forEach(tasks=>{
            addTask(tasks.taskTitle,tasks.taskDescription,column);
        })
    }
    updateCounts();
};
function updateCounts(){
    columns.forEach(col=>{
        const tasks = col.querySelectorAll(".task-card");
        const count = col.querySelector(".count");
        count.innerText = tasks.length;
    });
};
function updateTaskData(){
    let taskData = {};
    columns.forEach(col=>{
        const tasks = col.querySelectorAll(".task-card");

        taskData[col.id] = [...tasks].map(t=>{
            return{
                taskTitle: t.querySelector("h3").innerText,
                taskDescription: t.querySelector("p").innerText
            };
        });
    });
    localStorage.setItem("tasks",JSON.stringify(taskData));
}
function addTask(title,description,column){
    const div = document.createElement("div");
    div.classList.add("task-card");
    div.setAttribute("draggable","true");
    div.innerHTML = `<h3>${title}</h3>
                     <p>${description}</p>
                     <button>Delete</button>`;
    column.appendChild(div);
    div.addEventListener("dragstart", ()=>{
        dragElement = div;
    });
    const deleteButton = div.querySelector("button");
    deleteButton.addEventListener("click", ()=>{
        div.remove();
        updateCounts();
        updateTaskData();
    });
};
addTaskButton.addEventListener("click", ()=>{
    modal.classList.add("active");
})

newTaskButton.addEventListener("click", ()=>{
    const title = taskTitle.value;
    const desc = taskDescription.value;
    addTask(title,desc,to_do);
    updateCounts();
    updateTaskData();
    modal.classList.remove("active");
    taskTitle.value = "";
    taskDescription.value = "";
});

bgModal.addEventListener("click",(event)=>{
    modal.classList.remove("active");
});

function dragEnterOrLeave(column){
    column.addEventListener("dragenter", (event)=>{
        event.preventDefault();
        column.classList.add("hover-over");
    });
    column.addEventListener("dragleave", (event)=>{
        event.preventDefault();
        column.classList.remove("hover-over");
    });
    column.addEventListener("dragover", (event)=>{
        event.preventDefault();

    });
    column.addEventListener("drop", (event)=>{
        event.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        updateCounts();
        updateTaskData();
    });
}
dragEnterOrLeave(to_do);
dragEnterOrLeave(inProgress);
dragEnterOrLeave(review);
dragEnterOrLeave(done);
