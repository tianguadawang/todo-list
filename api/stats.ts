import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.url?.includes('fail=500')) return res.status(500).json({ message: 'Mock 500' });
  return res.status(200).json({ total: 2, done: 1 });
}