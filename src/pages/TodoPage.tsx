import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTheme } from '../ThemeContext';

export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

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
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: Date.now(), text: trimmed, done: false }]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className={theme}>
      <h1>Todo V4.0 RC</h1>

      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <NavLink to="/" end>
          首页
        </NavLink>
        <NavLink
          to="/todos"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          Todo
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