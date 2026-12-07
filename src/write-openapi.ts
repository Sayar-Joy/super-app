// `npm run openapi` — writes the API contract to openapi.json at the repo root,
// so it is in Git and an AI agent can read it without running the server.
// Run it after every change to src/index.ts, and commit openapi.json with the change.
import { writeFileSync } from 'node:fs';
import app, { docConfig } from './index.js';

const doc = app.getOpenAPI31Document(docConfig);

writeFileSync('openapi.json', JSON.stringify(doc, null, 2) + '\n');
console.log(`openapi.json: ${Object.keys(doc.paths ?? {}).length} paths`);
