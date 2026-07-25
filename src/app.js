import ProjectManager from "./projectManager.js";
import * as DomManager from "./domManager.js";
import * as Storage from "./storage.js";
import { initProjectController } from "./projectEvents.js";
import { initTodoController } from "./todoEvents.js";

const app = () => {
    const projectManager = new ProjectManager();
    const init = () => {
        Storage.load(projectManager);

        DomManager.renderProjectList(projectManager.getAllProjects(), projectManager.getSelectedProject());
        DomManager.renderSelectedProject(projectManager.getSelectedProject());
        DomManager.renderTodoList(projectManager.getSelectedProject().getAllTodos());

        initProjectController(projectManager, DomManager, Storage);
        initTodoController(projectManager, DomManager, Storage);
    }

    return {init};
}

export default app;