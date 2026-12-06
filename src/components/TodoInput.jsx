import { useRef, useState } from 'react';
import { priorityLabels } from '../priority.js';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState(0);
  const inputRef = useRef(null);
  const trimmedText = text.trim();

  function handleSubmit(event) {
    event.preventDefault();
    if (!trimmedText) return;
    onAdd(trimmedText, priority);
    setText('');
    setPriority(0);
    inputRef.current.focus();
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        aria-label="할 일"
        placeholder="할 일을 입력하세요"
        maxLength={100}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <select
        aria-label="긴급도"
        value={priority}
        onChange={(event) => setPriority(Number(event.target.value))}
      >
        {priorityLabels.map((label, value) => (
          <option key={label} value={value}>{label}</option>
        ))}
      </select>
      <button type="submit" disabled={!trimmedText}>추가</button>
    </form>
  );
}
