import { useEffect, useState } from 'react';
import Calendar from './components/Calendar.jsx';
import Toast from './components/Toast.jsx';
import TodoInput from './components/TodoInput.jsx';
import TodoList from './components/TodoList.jsx';
import { formatDate, formatDateLabel, getMonth } from './date.js';
import { getPriority } from './priority.js';

export default function App() {
  const today = formatDate(new Date());
  const [selectedDate, setSelectedDate] = useState(today);
  const [month, setMonth] = useState(() => getMonth(new Date()));
  const [todos, setTodos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('todos'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [deletedTodo, setDeletedTodo] = useState(null);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [todos]);

  useEffect(() => {
    if (!deletedTodo) return;
    const timeout = setTimeout(() => setDeletedTodo(null), 3000);
    return () => clearTimeout(timeout);
  }, [deletedTodo]);

  const selectedTodos = todos
    .filter((todo) => todo.date === selectedDate)
    .sort((first, second) => Number(first.done) - Number(second.done)
      || second.createdAt - first.createdAt);
  const remaining = selectedTodos.filter((todo) => !todo.done).length;
  const dayStatus = new Map();
  for (const todo of todos) {
    const status = dayStatus.get(todo.date) ?? { pending: -1, completed: -1 };
    const group = todo.done ? 'completed' : 'pending';
    status[group] = Math.max(status[group], getPriority(todo));
    dayStatus.set(todo.date, status);
  }

  function goToToday() {
    const now = new Date();
    setMonth(getMonth(now));
    setSelectedDate(formatDate(now));
  }

  function addTodo(text, priority) {
    const todo = {
      id: crypto.randomUUID(),
      text,
      priority,
      done: false,
      date: selectedDate,
      createdAt: Date.now(),
    };
    setTodos((current) => [todo, ...current]);
  }

  function toggleTodo(id) {
    setTodos((current) => current.map((todo) => (
      todo.id === id ? { ...todo, done: !todo.done } : todo
    )));
  }

  function deleteTodo(todo) {
    setTodos((current) => current.filter((item) => item.id !== todo.id));
    setDeletedTodo(todo);
  }

  function changePriority(id, priority) {
    setTodos((current) => current.map((todo) => (
      todo.id === id ? { ...todo, priority } : todo
    )));
  }

  function undoDelete() {
    setTodos((current) => [...current, deletedTodo]);
    setDeletedTodo(null);
  }

  return (
    <main className="planner">
      <Calendar
        month={month}
        today={today}
        selectedDate={selectedDate}
        dayStatus={dayStatus}
        onSelect={setSelectedDate}
        onMove={(offset) => setMonth((current) => getMonth(current, offset))}
        onToday={goToToday}
      />
      <section className="todo-panel" aria-labelledby="selected-date">
        <header className="date-header">
          <h2 id="selected-date">{formatDateLabel(selectedDate)}</h2>
          <span aria-live="polite">남은 할 일 {remaining}개</span>
        </header>
        <TodoInput onAdd={addTodo} />
        {storageError && <p role="alert">할 일을 브라우저에 저장하지 못했어요.</p>}
        <TodoList
          todos={selectedTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onPriorityChange={changePriority}
        />
      </section>
      {deletedTodo && <Toast onUndo={undoDelete} />}
    </main>
  );
}
