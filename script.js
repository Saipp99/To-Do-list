document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    // Load tasks from Local Storage on startup
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Render initial tasks
    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.textContent = task.text;
            if (task.completed) {
                li.classList.add("completed");
            }

            // Toggle complete state when clicking the task text
            li.addEventListener("click", () => toggleTask(index));

            // Create and append delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "X";
            deleteBtn.classList.add("delete-btn");
            deleteBtn.addEventListener("click", (e) => {
                e.stopPropagation(); // Prevents triggering the complete toggle
                deleteTask(index);
            });

            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Add a new task
    function addTask() {
        const text = taskInput.value.trim();
        if (text === "") return;

        tasks.push({ text, completed: false });
        taskInput.value = "";
        renderTasks();
    }

    // Toggle task completion
    function toggleTask(index) {
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    }

    // Delete a task
    function deleteTask(index) {
        tasks.splice(index, 1);
        renderTasks();
    }

    // Event Listeners
    addBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTask();
    });

    renderTasks();
});
