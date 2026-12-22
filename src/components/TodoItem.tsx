import { memo } from 'react';
import type { Todo } from '../types';
import { useTheme } from '../ThemeContext';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  console.log('TodoItem render:', todo.id, todo.text);
  const { theme } = useTheme();

  return (
    <li className={`${todo.done ? 'done' : ''} ${theme === 'dark' ? 'dark-li' : ''}`}>
      <span onClick={() => onToggle(todo.id)} style={{ flex: 1, cursor: 'pointer' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>删除</button>
    </li>
  );
}

export default memo(TodoItem);