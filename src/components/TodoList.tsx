import { useMemo } from 'react';
import TodoItem from './TodoItem';
import type { Todo } from '../types';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  const sorted = useMemo(
    () => [...todos].sort((a, b) => a.id - b.id),
    [todos]
  );

  if (sorted.length === 0) return <p>暂无任务</p>;

  return (
    <ul>
      {sorted.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}