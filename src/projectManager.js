import Project from "./project.js";

export default class ProjectManager {
    constructor() {
        this.projects = [];
    }

    findProjectIndex(id) {
        const index = this.projects.findIndex(project => project.id === id);
        
        return index;
    }

    findProject(id) {
        const index = this.findProjectIndex(id);
        
        if(index > -1)
                return this.projects[index];
        
        return null;
    }
    
    createProject(title, id = crypto.randomUUID()) {
        const newProject = new Project(title, [], id);
        this.projects.push(newProject);
        return newProject;
    }

    deleteProject(id) {
        const index = this.findProjectIndex(id);
        
        if(index <= 0)
            return;

        if(this.selectedProject === this.projects[index])
            this.selectedProject = this.projects[0];
            
        this.projects.splice(index, 1);
    }

    getAllProjects() {
        return this.projects;
    }

    changeSelectedProject(id) {
        const index = this.findProjectIndex(id);
        
        if(index > -1)
                this.selectedProject = this.projects[index];
    }

    getSelectedProject() {
        return this.selectedProject;
    }
}