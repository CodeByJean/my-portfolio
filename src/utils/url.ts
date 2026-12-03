export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export function absoluteUrl(path: string, site?: URL): string {
  const basePath = withBase(path);
  const origin = site
    ? site.toString().replace(/\/$/, "")
    : "https://codebyjean.github.io";
  return `${origin}${basePath}`;
}
