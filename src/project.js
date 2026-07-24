export default class Project {
    constructor(title, todos = [], id = crypto.randomUUID()) {
        this.id = id;
        this.title = title;
        this.todos = todos;
    }

    findTodoIndex(id) {
        const index = this.todos.findIndex(todo => todo.id === id);

        return index;
    }

    addTask(task) {
        this.todos.push(task);
    }

    removeTask(id) {
        const index = this.findTodoIndex(id);

        if(index > -1)
            this.todos.splice(index, 1);
    }

    findTodo(id) {
        const index = this.findTodoIndex(id);

        if(index > -1) 
            return this.todos[index];

        return null;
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