import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, onToggleComplete, onUpdateTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    return <p className="empty-message">No todos found. Add one above!</p>;
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onUpdateTodo={onUpdateTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
