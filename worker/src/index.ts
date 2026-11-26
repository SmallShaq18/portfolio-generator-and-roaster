import { Hono } from 'hono';
import { roastRouter } from './routes/roast';
import { exportRouter } from './routes/export';
import { corsMiddleware } from './middleware/cors';
import { bodyLimitMiddleware } from './middleware/bodyLimit';
import { notFoundHandler, errorHandler } from './middleware/errors';

interface Bindings {
  GROQ_API_KEY?: string;
  ALLOWED_ORIGINS?: string;
  RATE_LIMITER?: any;
  ROAST_RATE_LIMITER?: any;
  EXPORT_RATE_LIMITER?: any;
}

const app = new Hono<{ Bindings: Bindings }>();

// Global middleware
app.use('*', corsMiddleware());
app.use('*', bodyLimitMiddleware());

// Root endpoint
app.get('/', (c) => {
  return c.json({
    name: 'Portfolio Roaster API (Cloudflare Worker)',
    status: 'online',
    endpoints: ['/health', '/api/roast', '/api/export'],
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount production routes
app.route('/api/roast', roastRouter);
app.route('/api/export', exportRouter);

// 404 & Error handlers
app.notFound(notFoundHandler);
app.onError(errorHandler);

export default app;
