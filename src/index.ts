// Backend for the super app. Vercel runs this file as a function; every route is under /api.
// The browser files live in public/ and are served by Vercel's CDN, not by this file.
//
// Every route is described in OpenAPI. The contract is published at:
//   /api/openapi.json   — give this to your AI agent before asking it to call the API
//   /api/docs           — the same contract as a page you can click through
//
// Secret keys (weather, AI, …) are read here from process.env — never in public/.
// Anything in public/ can be read by anyone who opens the site.
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import { swaggerUI } from '@hono/swagger-ui';

const ErrorSchema = z.object({ error: z.string() }).openapi('Error');

const app = new OpenAPIHono({
  // A request that does not match the contract gets a 400 with a readable reason
  defaultHook: (result, c) => {
    if (!result.success) {
      return c.json({ error: result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') }, 400);
    }
  },
}).basePath('/api');

// ── GET /api/health ──────────────────────────────────────────────
const health = createRoute({
  method: 'get',
  path: '/health',
  summary: 'Is the backend up?',
  tags: ['system'],
  responses: {
    200: {
      description: 'Backend is running',
      content: {
        'application/json': {
          schema: z.object({ ok: z.boolean(), time: z.string().openapi({ example: '2026-11-29T12:00:00.000Z' }) }),
        },
      },
    },
  },
});

app.openapi(health, (c) => c.json({ ok: true, time: new Date().toISOString() }, 200));

// ── GET /api/hello ───────────────────────────────────────────────
const hello = createRoute({
  method: 'get',
  path: '/hello',
  summary: 'Say hello',
  tags: ['example'],
  request: {
    query: z.object({
      name: z.string().trim().max(40).optional().openapi({ example: 'Hein' }),
    }),
  },
  responses: {
    200: {
      description: 'A greeting',
      content: { 'application/json': { schema: z.object({ message: z.string().openapi({ example: 'Hello, Hein' }) }) } },
    },
    400: { description: 'Bad input', content: { 'application/json': { schema: ErrorSchema } } },
  },
});

app.openapi(hello, (c) => {
  const { name } = c.req.valid('query');
  return c.json({ message: `Hello, ${name || 'friend'}` }, 200);
});

// ── The contract ─────────────────────────────────────────────────
export const docConfig = {
  openapi: '3.1.0',
  info: { title: 'Super App API', version: '1.0.0', description: 'Backend for every mini app. Same origin as the app: call it with fetch("/api/...").' },
  servers: [{ url: '/' }],
};

app.doc31('/openapi.json', docConfig);

app.get('/docs', swaggerUI({ url: '/api/openapi.json' }));

app.notFound((c) => c.json({ error: `No route: ${c.req.method} ${c.req.path}` }, 404));

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: 'Server error' }, 500);
});

export default app;
