import TodoItem from './TodoItem';

const EMPTY_MESSAGES = {
  all: 'Пока нет ни одной задачи',
  active: 'Нет активных задач',
  completed: 'Нет выполненных задач',
};

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return <p className="empty">{EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all}</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
