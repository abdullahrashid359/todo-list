
const projectList = document.querySelector("#project-list");
const selectedProject = document.querySelector("#selected-project");
const todoList = document.querySelector("#todo-list");


export const renderProjectList = (projects, selectedProject) => {
    projectList.textContent = "";
    let index = 0;

    for (const project of projects) {
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project-card");
        projectDiv.dataset.id = project.id;

        const projectTitle = document.createElement("h3");
        projectTitle.classList.add("project-title");
        projectTitle.textContent = project.title;

        const buttonsDiv = document.createElement("div");
        buttonsDiv.classList.add("project-buttons");

        const editBtn = document.createElement("button");
        editBtn.classList.add("project-edit-btn");
        editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"  stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
        </svg>`;
        editBtn.classList.add("icon-btn");

        buttonsDiv.append(editBtn);

        if(index !== 0) {
            const removeBtn = document.createElement("button");
            removeBtn.classList.add("project-remove-btn");
            removeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>`;
            removeBtn.classList.add("icon-btn");
            buttonsDiv.append(removeBtn);
        }

         index++;
        projectDiv.append(projectTitle, buttonsDiv);
        projectList.append(projectDiv);

        if (project.id === selectedProject.id)
            projectDiv.classList.add("active");
    }
}

export const renderSelectedProject = (project) => {
    selectedProject.textContent = project.title;
}

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric"});
}

export const renderTodoList = (tasks) => {
    todoList.textContent = "";

    if (tasks.length === 0) {
    const empty = document.createElement("p");
    empty.classList.add("empty-state");
    empty.textContent = "No tasks yet. Click “Add Task” to create your first task.";

    todoList.append(empty);
    return;
}

    for (const task of tasks) {
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task-card");
        taskDiv.dataset.id = task.id;

        const leftDiv = document.createElement("div");
        leftDiv.classList.add("task-left");

        const taskCheckbox = document.createElement("input");
        taskCheckbox.type = "checkbox";
        taskCheckbox.classList.add("task-checkbox");
        taskCheckbox.checked = task.isCompleted;

        const titleDateDiv = document.createElement("div");
        titleDateDiv.classList.add("task-title-date");

        const taskTitle = document.createElement("h3");
        taskTitle.classList.add("task-title");
        taskTitle.textContent = task.title;

        const taskDueDate = document.createElement("p");
        taskDueDate.classList.add("task-due-date");
        taskDueDate.textContent = task.dueDate ? formatDate(task.dueDate) : "No due date";

        titleDateDiv.append(taskTitle, taskDueDate);
        leftDiv.append(taskCheckbox, titleDateDiv);

        const rightDiv = document.createElement("div");
        rightDiv.classList.add("task-right");

        const priority = document.createElement("span");
        priority.classList.add("priority", task.priority);
        priority.textContent = "";

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("task-remove-btn");
        removeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
        </svg>`;
        removeBtn.classList.add("icon-btn");

        rightDiv.append(priority, removeBtn);

        taskDiv.append(leftDiv, rightDiv);
        todoList.append(taskDiv);
    }
}