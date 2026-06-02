import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono();

app.use("*", cors());

app.get("/health", (c) => {
  return c.json({
    ok: true,
    service: "streamsurf-api",
  });
});

export default {
  port: Number(process.env.PORT ?? 3000),
  hostname: "0.0.0.0",
  fetch: app.fetch,
};
