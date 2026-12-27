import type { Handler } from '@netlify/functions';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

let todos: Todo[] = [
  { id: 1, text: 'Netlify Mock 任务 1', done: false },
  { id: 2, text: 'Netlify Mock 任务 2', done: true },
];
let nextId = 3;

export const handler: Handler = async (event) => {
  const method = event.httpMethod;
  const path = event.path;

  if (method === 'GET' && event.rawQuery?.includes('fail=500')) {
    return { statusCode: 500, body: JSON.stringify({ message: 'Mock 500' }) };
  }

  if (method === 'GET') {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todos),
    };
  }

  if (method === 'POST') {
    const data = event.body ? JSON.parse(event.body) : {};
    const text = data.text?.trim();
    if (!text) {
      return { statusCode: 400, body: JSON.stringify({ message: 'text 必填' }) };
    }
    const todo: Todo = { id: nextId++, text, done: false };
    todos.push(todo);
    return {
      statusCode: 201,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    };
  }

  if (method === 'PUT') {
    const id = Number(event.queryStringParameters?.id);
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return { statusCode: 404, body: JSON.stringify({ message: 'not found' }) };
    const data = event.body ? JSON.parse(event.body) : {};
    todos[idx] = { ...todos[idx], ...data, id };
    return { statusCode: 200, body: JSON.stringify(todos[idx]) };
  }

  if (method === 'DELETE') {
    const id = Number(event.queryStringParameters?.id);
    todos = todos.filter(t => t.id !== id);
    return { statusCode: 204, body: '' };
  }

  return { statusCode: 405, body: JSON.stringify({ message: 'Method Not Allowed' }) };
};