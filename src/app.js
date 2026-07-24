import Todo from "./todo.js";
import ProjectManager from "./projectManager.js";
import * as DomManager from "./domManager.js";
import * as Storage from "./storage.js";

const app = () => {
    const projectManager = new ProjectManager();
    const dom = DomManager;
    const storage = Storage;

    const init = () => {
        storage.load(projectManager);
        dom.renderProjectList(projectManager.getAllProjects());
        dom.renderSelectedProject(projectManager.getSelectedProject());
        dom.renderTodoList(projectManager.getSelectedProject().getAllTodos());


        // Project CRUD

        const projectList = document.querySelector("#project-list");
        const newProjectBtn = document.querySelector("#new-project-btn");
        const newProjectCloseBtn = document.querySelector("#new-project-form-close-btn");
        const newProjectDialog = document.querySelector("#new-project-dlg");
        const newProjectForm = document.querySelector("#new-project-form");
        const projectTitle = document.querySelector("#project-title");
        const projectFormHeading = document.querySelector("#new-project-dlg h2");
        const projectCreateBtn = document.querySelector("#project-create-btn");
        let editingProject = null;

        newProjectBtn.addEventListener("click", () => {
            newProjectDialog.showModal();
        })

        newProjectCloseBtn.addEventListener("click", () => {
            newProjectDialog.close();
            newProjectForm.reset();
            
            if(editingProject) {
                editingProject = null;
                projectFormHeading.textContent = "New Project";
                projectCreateBtn.textContent = "Create Project";
            }
        })

        function projectFormSubmission() {
            newProjectDialog.close();

            if(!editingProject)
                projectManager.createProject(projectTitle.value);
            else {
                editingProject.updateTitle(projectTitle.value);
                dom.renderSelectedProject(projectManager.getSelectedProject());
                editingProject = null;
                projectFormHeading.textContent = "New Project";
                projectCreateBtn.textContent = "Create Project";
            }
            newProjectForm.reset();
            dom.renderProjectList(projectManager.getAllProjects())
            storage.save(projectManager);
        }

        newProjectForm.addEventListener("submit", (event) => {
            event.preventDefault();
            projectFormSubmission()
        })

        projectList.addEventListener("click", (event) => {
            const card = event.target.closest(".project-card");

            if(!card)
                    return;

            const id = card.dataset.id;
            const project = projectManager.findProject(id);

            if(event.target.classList.contains("project-edit-btn")) {
                editingProject = project;

                projectFormHeading.textContent = "Edit Project";
                projectCreateBtn.textContent = "Save Changes";

                newProjectDialog.showModal();
                projectTitle.value = project.getTitle();
                return;
            }

            if(event.target.classList.contains("project-remove-btn")) {
                projectManager.deleteProject(id);
                storage.save(projectManager);

                dom.renderProjectList(projectManager.getAllProjects());
                dom.renderSelectedProject(projectManager.getSelectedProject());
                dom.renderTodoList(projectManager.getSelectedProject().getAllTodos());
    
                return;
            }

            projectManager.changeSelectedProject(id);
            storage.save(projectManager);

            dom.renderSelectedProject(projectManager.getSelectedProject());
            dom.renderTodoList(projectManager.getSelectedProject().getAllTodos());
        });

        // Todo CRUD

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

            if(editingTask) {
                editingTask = null;
                taskFormHeading.textContent = "New Task";
                taskAddButton.textContent = "Add Task"
            }
        })

        function taskFormSubmission() {
            addTaskDialog.close();

            if(!editingTask)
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

            if(!card)
                return;

            const id = card.dataset.id;
            const selectedProject = projectManager.getSelectedProject();
            const task = selectedProject.findTodo(id);

            if(event.target.classList.contains("task-remove-btn")) {
                selectedProject.removeTask(id);
                dom.renderTodoList(selectedProject.getAllTodos());
                storage.save(projectManager);
                return;
            }

            if(event.target.classList.contains("task-checkbox")) {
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

    return {init};
}

export default app;