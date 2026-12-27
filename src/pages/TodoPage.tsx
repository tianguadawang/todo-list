import { Link, NavLink } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTheme } from '../ThemeContext';
import { useTodos } from '../hooks/useTodos';
import { useStats } from '../hooks/useStats';

export default function TodoPage() {
  const { todos, loading, error, submitting, addTodo, toggleTodo, removeTodo, reload } = useTodos();
  const { stats, loading: statsLoading, error: statsError } = useStats();
  const { theme, setTheme } = useTheme();

  return (
    <div className={theme}>
      <h1>Todo V5.0</h1>

      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <NavLink to="/" end>首页</NavLink>
        <NavLink to="/todos" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>Todo</NavLink>
        <NavLink to="/archive" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>Archive</NavLink>
      </nav>

      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        切换主题 (当前: {theme})
      </button>

      <div style={{ margin: '8px 0' }}>
        {statsLoading && <span>统计加载中...</span>}
        {statsError && <span style={{ color: 'red' }}>统计失败：{statsError}</span>}
        {stats && <span>总计 {stats.total}，已完成 {stats.done}</span>}
      </div>

      {loading && <p>加载中...</p>}
      {error && (
        <p style={{ color: 'red' }}>
          加载失败：{error} <button onClick={reload}>重试</button>
        </p>
      )}

      {!loading && !error && (
        <>
          <TodoForm onAdd={addTodo} disabled={submitting} />
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} />
        </>
      )}

      <p style={{ marginTop: 16 }}>
        <Link to="/not-exist">测试未知路径</Link>
      </p>
    </div>
  );
}