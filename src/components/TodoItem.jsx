import { useEffect, useRef, useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef(null);
  // Escape отменяет правку, и тогда сохранение по потере фокуса не нужно
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  function startEditing() {
    setDraft(todo.text);
    setEditing(true);
  }

  function save() {
    const value = draft.trim();

    if (!value) {
      setEditing(false);
      setDraft(todo.text);
      return;
    }

    onEdit(todo.id, value);
    setEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      save();
    }

    if (event.key === 'Escape') {
      cancelledRef.current = true;
      setDraft(todo.text);
      setEditing(false);
    }
  }

  function handleBlur() {
    if (cancelledRef.current) {
      cancelledRef.current = false;
      return;
    }

    save();
  }

  return (
    <li className={todo.completed ? 'todo-item completed' : 'todo-item'}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Отметить «${todo.text}»`}
      />

      {editing ? (
        <input
          ref={inputRef}
          className="todo-edit"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          aria-label="Редактирование задачи"
        />
      ) : (
        <span className="todo-text" onDoubleClick={startEditing}>
          {todo.text}
        </span>
      )}

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Удалить «${todo.text}»`}
      >
        Удалить
      </button>
    </li>
  );
}
