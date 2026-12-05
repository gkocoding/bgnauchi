import { createFileRoute } from "@tanstack/react-router";
import { BACKEND_URL } from "@/bg/lib/backend.server";

// Transparent proxy to the existing Django backend on Azure (avoids CORS for this domain).
async function forward({ request }: { request: Request }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/bg/, "");
  if (!path.startsWith("/api/") && !path.startsWith("/media/")) {
    return new Response("Not found", { status: 404 });
  }
  const headers = new Headers();
  for (const h of ["authorization", "content-type", "accept"]) {
    const v = request.headers.get(h);
    if (v) headers.set(h, v);
  }
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const res = await fetch(`${BACKEND_URL}${path}${url.search}`, {
    method: request.method,
    headers,
    ...(hasBody ? { body: await request.arrayBuffer() } : {}),
    redirect: "manual",
  });
  const out = new Headers();
  const ct = res.headers.get("content-type");
  if (ct) out.set("content-type", ct);
  out.set("cache-control", "no-store");
  return new Response(res.body, { status: res.status, headers: out });
}

export const Route = createFileRoute("/api/bg/$")({
  server: {
    handlers: { GET: forward, POST: forward, PUT: forward, PATCH: forward, DELETE: forward },
  },
});
