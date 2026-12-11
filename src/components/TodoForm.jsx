import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const value = text.trim();
    if (!value) return;

    onAdd(value);
    setText('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Что нужно сделать?"
        aria-label="Текст новой задачи"
      />
      <button type="submit" disabled={!text.trim()}>
        Добавить
      </button>
    </form>
  );
}
