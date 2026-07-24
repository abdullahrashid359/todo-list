
const projectList = document.querySelector("#project-list");
const selectedProject = document.querySelector("#selected-project");
const todoList = document.querySelector("#todo-list");


export const renderProjectList = (projects) => {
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
        editBtn.textContent = "Edit";
        buttonsDiv.append(editBtn);

        if(index !== 0) {
            const removeBtn = document.createElement("button");
            removeBtn.classList.add("project-remove-btn");
            removeBtn.textContent = "Remove";
            buttonsDiv.append(removeBtn);
        }

         index++;
        projectDiv.append(projectTitle, buttonsDiv);
        projectList.append(projectDiv);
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

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("task-remove-btn");
        removeBtn.textContent = "Remove";

        taskDiv.append(leftDiv, removeBtn);
        todoList.append(taskDiv);
    }
}