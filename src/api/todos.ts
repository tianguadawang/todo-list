import type { Todo } from '../types';

const BASE = import.meta.env.VITE_API_URL ?? '';

export class ApiError extends Error {
  kind: 'network' | 'http' | 'parse' | 'business';
  status?: number;
  constructor(kind: ApiError['kind'], message: string, status?: number) {
    super(message);
    this.kind = kind;
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, init);
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e;
    throw new ApiError('network', e instanceof Error ? e.message : '网络错误');
  }

  if (!res.ok) {
    throw new ApiError('http', `HTTP ${res.status}`, res.status);
  }

  try {
    return (await res.json()) as T;
  } catch {
    throw new ApiError('parse', '响应不是合法 JSON');
  }
}

export async function fetchTodos(signal?: AbortSignal): Promise<Todo[]> {
  const data = await request<unknown>('/api/todos', { signal });
  if (!Array.isArray(data)) {
    throw new ApiError('business', '返回结构不是数组');
  }
  return data as Todo[];
}

export async function createTodo(text: string): Promise<Todo> {
  const data = await request<Todo>('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, done: false }),
  });
  if (!data || typeof data.id !== 'number') {
    throw new ApiError('business', '创建返回结构异常');
  }
  return data;
}

export async function updateTodo(todo: Todo): Promise<Todo> {
  return request<Todo>(`/api/todos/${todo.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  });
}

export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`${BASE}/api/todos/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new ApiError('http', `HTTP ${res.status}`, res.status);
}