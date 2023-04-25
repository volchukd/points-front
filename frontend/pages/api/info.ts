import type { NextApiRequest, NextApiResponse } from 'next'

import { info } from './mocks/info';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json(info);
  };
}