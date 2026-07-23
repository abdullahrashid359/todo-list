export default class Todo {
    constructor(title, description, dueDate, priority, notes = "", checkList = []) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.checkList = checkList;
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

    addToCheckList(subtask) {
        this.checkList.push(subtask);
    }

    removeFromCheckList(subtask) {
        const index = this.checkList.indexOf(subtask);
        
        if(index > -1)
            this.checkList.splice(index, 1);
    }
}