/*
  Implement a class `Todo` having below methods
    - add(todo): adds todo to list of todos
    - remove(indexOfTodo): remove todo from list of todos
    - update(index, updatedTodo): update todo at given index
    - getAll: returns all todos
    - get(indexOfTodo): returns todo at given index
    - clear: deletes all todos

  Once you've implemented the logic, test your code by running
  - `npm run test-todo-list`
*/

class Todo {
  constructor() {
    this.todos = [];
  }
  add(todo) {
    this.todos.push(todo);
  }
  remove(idx) {
    this.todos.splice(idx, 1);
  }
  update(idx, updTodo) {
    this.todos.splice(idx, 0, updTodo);
  }
  getAll() {
    return this.todos;
  }
  getByIdx(idx) {
    return this.todos[idx];
  }
  clear() {
    this.todos = [];
  }
}

let t1 = new Todo();
t1.add("code");
t1.add("workout");
t1.add("sleep");
t1.add("eat");
t1.remove(1);
console.log(t1.getAll());
