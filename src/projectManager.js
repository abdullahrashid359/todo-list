import Project from "./project.js";

export default class ProjectManager {
    constructor() {
        this.projects = [];
        this.projects.push(new Project("Default"));
        this.currentProject = this.projects[0];
    }

    findProjectIndex(title) {
       const index = this.projects.findIndex(project => project.title === title);
        
        return index;
    }

    findProject(title) {
        const index = this.findProjectIndex(title);
        
        if(index > -1)
                return this.projects[index];
        
        return null;
    }
    
    createProject(title, description = "") {
        this.projects.push(new Project(title, description));
    }

    deleteProject(title) {
        const index = this.findProjectIndex(title);
        
        if(index > -1)
                this.projects.splice(index, 1);
    }

    getAllProjects() {
        return this.projects;
    }

    changeCurrentProject(title) {
        const index = this.findProjectIndex(title);
        
        if(index > -1)
                this.currentProject = this.projects[index];
    }

    getCurrentProject() {
        return this.currentProject;
    }
}