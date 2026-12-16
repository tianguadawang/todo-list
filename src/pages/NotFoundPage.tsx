import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div>
      <h1>404 - 页面不存在</h1>
      <p>你访问的路径没有匹配到任何页面。</p>
      <Link to="/">返回首页</Link>
      <br />
      <Link to="/todos">去 Todo 页面</Link>
    </div>
  );
}