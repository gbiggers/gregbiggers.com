// Markdown for agents: answer "Accept: text/markdown" with a markdown version of a page,
// leave HTML as the default for everything else (browsers, plain curl, crawlers).

// True when the client prefers text/markdown over text/html.
export function wantsMarkdown(request) {
  const accept = request.headers.get("accept");
  if (!accept) return false;
  const q = {};
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().toLowerCase().split(";");
    let weight = 1;
    for (const p of params) {
      const [k, v] = p.trim().split("=");
      if (k === "q") weight = parseFloat(v);
    }
    if (type) q[type.trim()] = isNaN(weight) ? 1 : weight;
  }
  const md = q["text/markdown"] || 0;
  const html = q["text/html"] ?? q["*/*"] ?? 0;
  return md > 0 && md >= html;
}

// Serve `markdown` when asked for it, otherwise the normal static page.
export async function negotiate(context, markdown) {
  const { request } = context;
  const method = request.method;
  if ((method === "GET" || method === "HEAD") && wantsMarkdown(request)) {
    return new Response(method === "HEAD" ? null : markdown, {
      headers: {
        "content-type": "text/markdown; charset=utf-8",
        "vary": "Accept",
        "cache-control": "public, max-age=3600",
        "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
        "content-signal": "ai-train=no, search=yes, ai-input=yes",
      },
    });
  }
  const res = await context.next();
  const out = new Response(res.body, res);
  out.headers.append("vary", "Accept");
  return out;
}
