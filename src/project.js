export default class Project {
    constructor(title, description = "", todos = []) {
        this.title = title;
        this.description = description;
        this.todos = todos;
    }

    addTask(task) {
        this.todos.push(task);
    }

    removeTask(task) {
        const index = this.todos.findIndex(todo => todo.title === task);

        if(index > -1)
            this.todos.splice(index, 1);
    }

    editDetails(property, updatedValue) {
        if(property === "title" || property === "description")
            this[property] = updatedValue;
    }

    getAllTodos() {
        return this.todos;
    }
}