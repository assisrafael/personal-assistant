import { describe, expect, it } from 'vitest';
import { createApp } from './app.js';

describe('createApp', () => {
  it('renders the home page with htmx', async () => {
    const res = await createApp().request('/');

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toMatch(/^text\/html/);
    const body = await res.text();
    expect(body).toMatch(/^<!DOCTYPE html>/i);
    expect(body).toContain('<meta name="viewport"');
    expect(body).toContain('<h1>Personal assistant</h1>');
    expect(body).toContain('<script src="/static/htmx.min.js"></script>');
  });

  it('serves htmx from the installed package', async () => {
    const res = await createApp().request('/static/htmx.min.js');

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toMatch(/^text\/javascript/);
    expect(await res.text()).toContain('htmx');
  });
});
