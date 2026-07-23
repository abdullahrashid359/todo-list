export default class Project {
    constructor(title, todos = []) {
        this.id = crypto.randomUUID();
        this.title = title;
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

   updateTitle(title) {
        this.title = title;
   }

   getTitle() {
        return this.title;
   }

    getAllTodos() {
        return this.todos;
    }
}