import type { VercelRequest, VercelResponse } from '@vercel/node';

interface Todo { id: number; text: string; done: boolean; }
let todos: Todo[] = [
  { id: 1, text: '线上 Mock 任务 1', done: false },
  { id: 2, text: '线上 Mock 任务 2', done: true },
];
let nextId = 3;

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    if (req.url?.includes('fail=500')) return res.status(500).json({ message: 'Mock 500' });
    return res.status(200).json(todos);
  }
  if (req.method === 'POST') {
    const text = req.body?.text?.trim();
    if (!text) return res.status(400).json({ message: 'text 必填' });
    const todo = { id: nextId++, text, done: false };
    todos.push(todo);
    return res.status(201).json(todo);
  }
  if (req.method === 'PUT') {
    const id = Number(req.query.id);
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ message: 'not found' });
    todos[idx] = { ...todos[idx], ...req.body, id };
    return res.status(200).json(todos[idx]);
  }
  if (req.method === 'DELETE') {
    const id = Number(req.query.id);
    todos = todos.filter(t => t.id !== id);
    return res.status(204).end();
  }
  return res.status(405).json({ message: 'Method Not Allowed' });
}