import EmptyState from './EmptyState.jsx';
import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onToggle, onDelete, onPriorityChange }) {
  if (!todos.length) return <EmptyState />;

  return (
    <ul className="todo-list" aria-label="할 일 목록">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onPriorityChange={onPriorityChange}
        />
      ))}
    </ul>
  );
}
