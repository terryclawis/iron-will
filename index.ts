import { serve } from "bun";

const server = serve({
  port: 8080,
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/") return new Response(Bun.file("index.html"));
    return new Response("Not Found", { status: 404 });
  },
});

console.log(`IRON WILL Server running at http://localhost:${server.port}`);
