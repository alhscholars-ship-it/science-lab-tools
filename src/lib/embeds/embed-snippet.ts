export function buildCalculatorEmbedUrl(slug: string, baseUrl = "https://sciencecalchub.com"): string {
  const safeSlug = slug.trim().replace(/[^a-z0-9-]/gi, "").toLowerCase();
  return `${baseUrl.replace(/\/+$/, "")}/embed/${safeSlug}`;
}

export function buildCalculatorEmbedIframe(
  slug: string,
  title: string,
  height = 540,
  baseUrl = "https://sciencecalchub.com",
): string {
  const src = buildCalculatorEmbedUrl(slug, baseUrl);
  const safeTitle = title.replaceAll('"', "&quot;");
  const safeHeight = Math.max(320, Math.min(1200, Math.floor(height)));
  return [
    `<iframe src="${src}" title="${safeTitle}" width="100%" height="${safeHeight}" loading="lazy" style="border:1px solid #cbd5e1;border-radius:12px;"></iframe>`,
    `<p style="font-size:12px;margin-top:6px;">Interactive tool by <a href="${baseUrl}/calculators/${encodeURIComponent(slug)}" rel="noopener" target="_blank">ALH Science Hub</a></p>`,
  ].join("\n");
}
