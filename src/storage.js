import Todo from "./todo.js";

export const save = (projectManager) => {
    localStorage.setItem("selected", JSON.stringify(projectManager.getSelectedProject().id))
    localStorage.setItem("projects", JSON.stringify(projectManager.getAllProjects()));
}

export const load = (projectManager) => {
    if(!localStorage.getItem("projects")) {
        const newProject = projectManager.createProject("Default");
        projectManager.changeSelectedProject(newProject.id);
        return;
    }

    const projects = JSON.parse(localStorage.getItem("projects"));

    for(const project of projects) {
        const newProject = projectManager.createProject(project.title, project.id);
        const todos = project.todos;

        for(const todo of todos) {
            newProject.addTask(new Todo(todo.title, todo.description, todo.dueDate, todo.priority, todo.id, todo.isCompleted));
        }
    }

    const selectedID = JSON.parse(localStorage.getItem("selected"));
    projectManager.changeSelectedProject(selectedID);
}