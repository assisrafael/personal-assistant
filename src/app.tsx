import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Hono } from 'hono';
import { jsxRenderer } from 'hono/jsx-renderer';

const require = createRequire(import.meta.url);
const htmxPath = require.resolve('htmx.org/dist/htmx.min.js');

export function createApp() {
  const app = new Hono();

  app.get('/static/htmx.min.js', async (c) => {
    const script = await readFile(htmxPath, 'utf8');
    return c.body(script, 200, { 'Content-Type': 'text/javascript; charset=utf-8' });
  });

  app.use(
    '*',
    jsxRenderer(
      ({ children }) => (
        <html lang="en">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>Personal assistant</title>
            <script src="/static/htmx.min.js"></script>
          </head>
          <body>{children}</body>
        </html>
      ),
      { docType: true },
    ),
  );

  app.get('/', (c) => c.render(<h1>Personal assistant</h1>));

  return app;
}
