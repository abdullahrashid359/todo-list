import Todo from "./todo.js";

export function initTodoController(projectManager, dom, storage) {
    const todoList = document.querySelector("#todo-list");
    const addTaskBtn = document.querySelector("#add-task-btn");
    const addTaskDialog = document.querySelector("#add-task-dlg")
    const addTaskForm = document.querySelector("#add-task-form");
    const addTaskCloseBtn = document.querySelector("#add-task-form-close-btn");
    const taskTitle = document.querySelector("#task-title");
    const taskDescription = document.querySelector("#task-description");
    const taskDueDate = document.querySelector("#task-due-date");
    const taskPriority = document.querySelector("#task-priority");
    const taskFormHeading = document.querySelector("#add-task-dlg h2");
    const taskAddButton = document.querySelector("#task-add-btn");
    let editingTask = null;

    addTaskBtn.addEventListener("click", () => {
        addTaskDialog.showModal();
    })

    addTaskCloseBtn.addEventListener("click", () => {
        addTaskDialog.close();
        addTaskForm.reset();

        if (editingTask) {
            editingTask = null;
            taskFormHeading.textContent = "New Task";
            taskAddButton.textContent = "Add Task"
        }
    })

    function taskFormSubmission() {
        addTaskDialog.close();

        if (!editingTask)
            projectManager.getSelectedProject().addTask(new Todo(taskTitle.value, taskDescription.value, taskDueDate.value, taskPriority.value));
        else {
            editingTask.editDetails("title", taskTitle.value);
            editingTask.editDetails("description", taskDescription.value);
            editingTask.editDetails("dueDate", taskDueDate.value);
            editingTask.editDetails("priority", taskPriority.value);

            editingTask = null;
            taskFormHeading.textContent = "New Task";
            taskAddButton.textContent = "Add Task"
        }
        addTaskForm.reset();
        dom.renderTodoList(projectManager.getSelectedProject().getAllTodos());
        storage.save(projectManager);
    }

    addTaskForm.addEventListener("submit", (event) => {
        event.preventDefault();
        taskFormSubmission();
    })

    todoList.addEventListener("click", (event) => {
        const card = event.target.closest(".task-card");

        if (!card)
            return;

        const id = card.dataset.id;
        const selectedProject = projectManager.getSelectedProject();
        const task = selectedProject.findTodo(id);
        const removeBtn = event.target.closest(".task-remove-btn");

        if (removeBtn) {
             if(!confirm("Are you sure you want to delete this task?")) 
                return;
            
            selectedProject.removeTask(id);
            dom.renderTodoList(selectedProject.getAllTodos());
            storage.save(projectManager);
            return;
        }

        if (event.target.classList.contains("task-checkbox")) {
            task.toggleCompletion();
            dom.renderTodoList(selectedProject.getAllTodos());
            storage.save(projectManager);
            return;
        }

        editingTask = task;

        taskFormHeading.textContent = "Edit Task"
        taskAddButton.textContent = "Save Changes";

        addTaskDialog.showModal();
        taskTitle.value = task.getProperty("title");
        taskDescription.value = task.getProperty("description");
        taskDueDate.value = task.getProperty("dueDate");
        taskPriority.value = task.getProperty("priority");
    })
}