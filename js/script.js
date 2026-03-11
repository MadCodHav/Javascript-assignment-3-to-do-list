const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', function() {
    const taskValue = taskInput.value.trim();

    if (taskValue !== "") {

        const li = document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            <span class="task-text">${taskValue}</span>
            <div>
                <button class="btn btn-sm btn-success toggle-btn">Done</button>
                <button class="btn btn-sm btn-danger delete-btn">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
        taskInput.value = ""; 

        li.querySelector('.delete-btn').addEventListener('click', function() {
            li.remove();
        });

        li.querySelector('.toggle-btn').addEventListener('click', function() {
            li.querySelector('.task-text').classList.toggle('text-decoration-line-through');
        });
    }
});