const taskInput = document.getElementById("taskInput");
const taskButton = document.getElementById("taskButton");
const taskList = document.getElementById("taskList");
taskButton.addEventListener("click",()=>{
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    addTaskToUI(taskText);
    taskInput.value = "";
});

function addTaskToUI(taskText){
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const span = document.createElement("span");
    span.textContent = taskText;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    checkbox.addEventListener("change", () => {
        span.classList.toggle("done");
    });
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    });
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.insertBefore(li, taskList.firstChild);
}