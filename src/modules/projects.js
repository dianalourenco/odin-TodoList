export default class Project {
    constructor(id, name, todos) {
        this.id = id;
        this.name = name;
        this.todos = todos || [];
    }

    addTodo(todo) {
        this.todos.push(todo);
    }

    removeTodo(id) {
        this.todos.splice(id, 1);
    }

    getTodosByPriority(priority) {
        return this.todos.filter(todo => todo.priority === priority);
    }


}