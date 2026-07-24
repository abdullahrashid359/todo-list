export default class Todo {
    constructor(title, description, dueDate, priority) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.isCompleted = false;
    }

    toggleCompletion() {
        this.isCompleted = !this.isCompleted;
    }

    changePriority(priority) {
        this.priority = priority;
    }

    editDetails(property, updatedValue) {
        if(property === "isCompleted")   
            return;

        if(property === "priority") {
            this.changePriority(updatedValue);
            return;
        }

        this[property] = updatedValue;
    }

    getProperty(property) {
        return this[property];
    }
}