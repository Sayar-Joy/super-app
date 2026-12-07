// Vercel only. Every /api/* request runs this file; it hands the request to the Hono app
// in src/index.ts. Locally `npm run dev` uses src/dev.ts instead and never touches this file.
import { handle } from 'hono/vercel';
import app from '../src/index.js';

export default handle(app);
