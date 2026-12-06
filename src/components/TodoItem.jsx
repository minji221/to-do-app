import { getPriority, priorityLabels } from '../priority.js';

export default function TodoItem({ todo, onToggle, onDelete, onPriorityChange }) {
  const priority = getPriority(todo);
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span title={todo.text}>{todo.text}</span>
      </label>
      <span className="todo-priority" data-priority={priority}>
        <select
          aria-label={`${todo.text} 긴급도`}
          value={priority}
          onChange={(event) => onPriorityChange(todo.id, Number(event.target.value))}
        >
          {priorityLabels.map((label, value) => (
            <option key={label} value={value}>{label}</option>
          ))}
        </select>
      </span>
      <button
        className="delete-button"
        type="button"
        aria-label={`${todo.text} 삭제`}
        onClick={() => onDelete(todo)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5" />
        </svg>
      </button>
    </li>
  );
}
