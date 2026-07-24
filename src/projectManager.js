import Project from "./project.js";

export default class ProjectManager {
    constructor() {
        this.projects = [];
        this.projects.push(new Project("Default"));
        this.selectedProject = this.projects[0];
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
    
    createProject(title) {
        this.projects.push(new Project(title));
    }

    deleteProject(id) {
        const index = this.findProjectIndex(id);
        
        if(index > 0) {
            if(this.selectedProject === this.projects[index])
                this.selectedProject = this.projects[0];
            
            this.projects.splice(index, 1);
        }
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