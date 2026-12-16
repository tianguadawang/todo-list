import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <h1>Todo V4.0 RC</h1>
      <p>这是首页。点击下面进入 Todo 页面。</p>
      <Link to="/todos">进入 Todo 页面</Link>
    </div>
  );
}