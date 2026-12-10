const API = "https://task-management-app-w7iy.onrender.com/tasks";

async function loadTasks() {
    const response = await fetch(API);
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.title;

        if (task.completed) {
            span.classList.add("completed");
        }

        checkbox.onchange = async () => {
            await fetch(`${API}/${task._id}`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    completed: checkbox.checked
                })
            });
            loadTasks();
        };

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete-btn";

        del.onclick = async () => {
            await fetch(`${API}/${task._id}`, {
                method: "DELETE"
            });
            loadTasks();
        };

        li.append(checkbox, span, del);
        list.appendChild(li);
    });
}

async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task!");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title})
    });

    input.value = "";
    loadTasks();
}

loadTasks();