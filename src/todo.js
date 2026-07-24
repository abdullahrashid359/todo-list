export default class Todo {
    constructor(title, description, dueDate, priority, id = crypto.randomUUID(), isCompleted = false) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.isCompleted = isCompleted;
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