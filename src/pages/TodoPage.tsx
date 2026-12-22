import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTheme } from '../ThemeContext';
import { useTodos } from '../hooks/useTodos';
import type { Todo } from '../types';

const loadTodos = (): Todo[] => {
  try {
    const saved = localStorage.getItem('todos');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos(loadTodos());
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <div className={theme}>
      <h1>Todo V4.0 RC</h1>

      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <NavLink to="/" end>首页</NavLink>
        <NavLink to="/todos" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Todo
        </NavLink>
        <NavLink to="/archive" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Archive
        </NavLink>
      </nav>

      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        切换主题 (当前: {theme})
      </button>

      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} />

      <p style={{ marginTop: 16 }}>
        <Link to="/not-exist">测试未知路径</Link>
      </p>
    </div>
  );
}