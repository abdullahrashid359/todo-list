
const projectList = document.querySelector("#project-list");
const selectedProject = document.querySelector("#selected-project");
const todoList = document.querySelector("#todo-list");

export const renderProjectList = (projects) => {
    projectList.textContent = "";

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
        editBtn.textContent = "Edit";

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("project-remove-btn");
        removeBtn.textContent = "Remove";

        buttonsDiv.append(editBtn, removeBtn);
        projectDiv.append(projectTitle, buttonsDiv);
        projectList.append(projectDiv);
    }
}

export const renderSelectedProject = (project) => {
    selectedProject.textContent = project.title;
}

export const renderTodoList = (tasks) => {
    todoList.textContent = "";

    for (const task of tasks) {
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task-card");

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
        taskDueDate.textContent = task.dueDate;

        titleDateDiv.append(taskTitle, taskDueDate);
        leftDiv.append(taskCheckbox, titleDateDiv);

        const buttonsDiv = document.createElement("div");
        buttonsDiv.classList.add("task-buttons");

        const editBtn = document.createElement("button");
        editBtn.classList.add("task-edit-btn");
        editBtn.textContent = "Edit";

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("task-remove-btn");
        removeBtn.textContent = "Remove";

        buttonsDiv.append(editBtn, removeBtn);

        taskDiv.append(leftDiv, buttonsDiv);
        todoList.append(taskDiv);
    }
}