import { Todo } from "../types";

const todos: Todo[] = [
    { id: 1, note: "hello", done: false },
    { id: 2, note: "hello2", done: true },
]

export const getTodos = async () => todos

export const addTodo = async (todo: Todo) => {
    todos.push(todo)
}

export const deleteTodo = async (todo: Todo) => {
    todos.splice(todos.indexOf(todo), 1)
}

export const updateTodo = async (todo: Todo) => {
    const index = todos.findIndex(t => t.id === todo.id)
    if(index !== -1)
    todos[index] = todo
}