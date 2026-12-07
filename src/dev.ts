// Local only: `npm run dev`. Serves public/ and the /api routes on one port, like Vercel does.
// Vercel never runs this file — it uses src/index.ts directly.
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';
import api from './index.js';

const port = Number(process.env.PORT) || 3000;

const app = new Hono();
app.route('/', api);
app.use('/*', serveStatic({ root: './public' }));

serve({ fetch: app.fetch, port }, () => {
  console.log(`Super app: http://localhost:${port}`);
});
