const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <div>
            <button class="complete-btn">Done</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

// Event Delegation
taskList.addEventListener("click", function (e) {
    if (e.target.classList.contains("complete-btn")) {
        e.target.closest("li").classList.toggle("completed");
    }

    if (e.target.classList.contains("delete-btn")) {
        e.target.closest("li").remove();
    }
});
