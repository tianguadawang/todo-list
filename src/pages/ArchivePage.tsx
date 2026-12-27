import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTheme } from '../ThemeContext';
import type { Todo } from '../types';

export default function ArchivePage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const { theme } = useTheme();

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos(prev => [...prev, { id: Date.now(), text: trimmed, done: false }]);
  };
  const toggleTodo = (id: number) =>
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  const removeTodo = (id: number) =>
    setTodos(prev => prev.filter(t => t.id !== id));

  return (
    <div className={theme}>
      <h1>Archive（演示页，纯内存）</h1>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <NavLink to="/" end>首页</NavLink>
        <NavLink to="/todos" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>Todo</NavLink>
        <NavLink to="/archive" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>Archive</NavLink>
      </nav>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} />
      <p style={{ marginTop: 16 }}>
        <Link to="/todos">去 Todo 页面</Link>
      </p>
    </div>
  );
}