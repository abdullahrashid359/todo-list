export function initProjectController(projectManager, dom, storage) {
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

        if (editingProject) {
            editingProject = null;
            projectFormHeading.textContent = "New Project";
            projectCreateBtn.textContent = "Create Project";
        }
    })

    function projectFormSubmission() {
        newProjectDialog.close();

        if (!editingProject)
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

        if (!card)
            return;

        const id = card.dataset.id;
        const project = projectManager.findProject(id);

        if (event.target.classList.contains("project-edit-btn")) {
            editingProject = project;

            projectFormHeading.textContent = "Edit Project";
            projectCreateBtn.textContent = "Save Changes";

            newProjectDialog.showModal();
            projectTitle.value = project.getTitle();
            return;
        }

        if (event.target.classList.contains("project-remove-btn")) {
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
}