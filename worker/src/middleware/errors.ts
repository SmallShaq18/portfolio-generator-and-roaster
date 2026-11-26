import { Context, ErrorHandler, NotFoundHandler } from 'hono';

export const notFoundHandler: NotFoundHandler = (c) => {
  return c.json({ error: 'Not found' }, 404);
};

export const errorHandler: ErrorHandler = (err, c) => {
  console.error(JSON.stringify({
    route: c.req.path,
    error: err.message || 'Internal server error',
    timestamp: Date.now()
  }));
  return c.json({ error: 'Internal server error' }, 500);
};
