export interface MockTodo {
  id: number;
  text: string;
  done: boolean;
}

let todos: MockTodo[] = [
  { id: 1, text: 'Mock 任务 1', done: false },
  { id: 2, text: 'Mock 任务 2', done: true },
];
let nextId = 3;

export function handleApi(
  url: string,
  method: string,
  body?: string
): { status: number; json: unknown } | null {
  const path = url.split('?')[0];

  if (url.includes('fail=500')) {
    return { status: 500, json: { message: 'Mock 500 错误' } };
  }

  if (path === '/api/todos' && method === 'GET') {
    return { status: 200, json: todos };
  }

  if (path === '/api/todos' && method === 'POST') {
    const data = body ? JSON.parse(body) : {};
    if (!data.text || typeof data.text !== 'string') {
      return { status: 400, json: { message: 'text 必填' } };
    }
    const todo: MockTodo = { id: nextId++, text: data.text.trim(), done: false };
    todos = [...todos, todo];
    return { status: 201, json: todo };
  }

  if (path.startsWith('/api/todos/') && method === 'PUT') {
    const id = Number(path.split('/').pop());
    const data = body ? JSON.parse(body) : {};
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return { status: 404, json: { message: 'not found' } };
    todos[idx] = { ...todos[idx], ...data, id };
    return { status: 200, json: todos[idx] };
  }

  if (path.startsWith('/api/todos/') && method === 'DELETE') {
    const id = Number(path.split('/').pop());
    const exists = todos.some(t => t.id === id);
    if (!exists) return { status: 404, json: { message: 'not found' } };
    todos = todos.filter(t => t.id !== id);
    return { status: 204, json: null };
  }

  if (path === '/api/stats' && method === 'GET') {
    return {
      status: 200,
      json: { total: todos.length, done: todos.filter(t => t.done).length },
    };
  }

  return null;
}