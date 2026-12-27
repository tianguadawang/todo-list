import { useState, useCallback, useEffect, useRef } from 'react';
import type { Todo } from '../types';
import { fetchTodos, createTodo, updateTodo, deleteTodo, ApiError } from '../api/todos';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const submittingRef = useRef(false);

  const load = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTodos(controller.signal);
      if (!controller.signal.aborted) setTodos(data);
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return;
      setError(e instanceof ApiError ? e.message : '加载失败');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
  }, [load]);

  const addTodo = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const created = await createTodo(trimmed);
      setTodos(prev => [...prev, created]);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : '创建失败');
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }, []);

  const toggleTodo = useCallback(async (id: number) => {
    const target = todos.find(t => t.id === id);
    if (!target) return;
    const updated = { ...target, done: !target.done };
    setTodos(prev => prev.map(t => (t.id === id ? updated : t)));
    try {
      await updateTodo(updated);
    } catch {
      setTodos(prev => prev.map(t => (t.id === id ? target : t)));
      setError('更新失败');
    }
  }, [todos]);

  const removeTodo = useCallback(async (id: number) => {
    const target = todos.find(t => t.id === id);
    if (!target) return;
    setTodos(prev => prev.filter(t => t.id !== id));
    try {
      await deleteTodo(id);
    } catch {
      setTodos(prev => [...prev, target]);
      setError('删除失败');
    }
  }, [todos]);

  return { todos, loading, error, submitting, addTodo, toggleTodo, removeTodo, reload: load };
}