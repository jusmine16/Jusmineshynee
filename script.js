
document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

 
    const li = document.createElement("li");


    const span = document.createElement("span");
    span.textContent = taskText;


    const completeBtn = document.createElement("button");
    completeBtn.textContent = "C";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

  
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function () {
        li.remove();
    };

   
    const buttonsContainer = document.createElement("div");
    buttonsContainer.className = "task-buttons";
    buttonsContainer.appendChild(completeBtn);
    buttonsContainer.appendChild(deleteBtn);

  
    li.appendChild(span);
    li.appendChild(buttonsContainer);

    document.getElementById("taskList").appendChild(li);


    input.value = "";
}
