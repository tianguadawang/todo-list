import type { Handler } from '@netlify/functions';

export const handler: Handler = async (event) => {
  if (event.rawQuery?.includes('fail=500')) {
    return { statusCode: 500, body: JSON.stringify({ message: 'Mock 500' }) };
  }
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ total: 2, done: 1 }),
  };
};