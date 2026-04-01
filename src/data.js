let todos = [
  { id: 1, text: "Learn React", done: false },
  { id: 2, text: "Understand Props", done: false },
  { id: 3, text: "make a Todo App", done: false },
];

export function getTodos() {
  return [...todos];
}

export function addTodo(newTodo) {
  todos.push(newTodo);
}

export function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
}

export function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

export function editTodo(id, newText) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, text: newText } : todo
  );
}

export function deleteAllTodos() {
  todos = [];
}