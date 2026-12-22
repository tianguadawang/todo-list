import { Link, NavLink } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTodos } from '../hooks/useTodos';
import { useTheme } from '../ThemeContext';

export default function ArchivePage() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos([]);
  const { theme } = useTheme();

  return (
    <div className={theme}>
      <h1>Archive（演示页，纯内存）</h1>

      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <NavLink to="/" end>首页</NavLink>
        <NavLink to="/todos" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Todo
        </NavLink>
        <NavLink to="/archive" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Archive
        </NavLink>
      </nav>

      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} />

      <p style={{ marginTop: 16 }}>
        <Link to="/todos">去 Todo 页面</Link>
      </p>
    </div>
  );
}