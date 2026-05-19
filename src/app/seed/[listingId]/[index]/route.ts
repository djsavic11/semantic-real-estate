function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function hslToRgb(h: number, s: number, l: number) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hp >= 0 && hp < 1) [r1, g1, b1] = [c, x, 0];
  else if (hp >= 1 && hp < 2) [r1, g1, b1] = [x, c, 0];
  else if (hp >= 2 && hp < 3) [r1, g1, b1] = [0, c, x];
  else if (hp >= 3 && hp < 4) [r1, g1, b1] = [0, x, c];
  else if (hp >= 4 && hp < 5) [r1, g1, b1] = [x, 0, c];
  else if (hp >= 5 && hp < 6) [r1, g1, b1] = [c, 0, x];

  const m = l - c / 2;
  const r = Math.round((r1 + m) * 255);
  const g = Math.round((g1 + m) * 255);
  const b = Math.round((b1 + m) * 255);
  return { r, g, b };
}

function rgbToHex({ r, g, b }: { r: number; g: number; b: number }) {
  const hex = (n: number) => n.toString(16).padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

function seededPalette(seed: string) {
  const base = hashString(seed);
  const hue = base % 360;
  const accentHue = (hue + 40 + (base % 80)) % 360;
  const bg = rgbToHex(hslToRgb(hue, 0.55, 0.62));
  const bg2 = rgbToHex(hslToRgb((hue + 15) % 360, 0.55, 0.5));
  const accent = rgbToHex(hslToRgb(accentHue, 0.65, 0.42));
  return { bg, bg2, accent };
}

function escapeXml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ listingId: string; index: string }> }
) {
  const { listingId, index } = await params;

  const parsedIndex = Number.parseInt(index, 10);
  const photoIndex = Number.isFinite(parsedIndex) ? clamp(parsedIndex, 1, 50) : 1;

  const seed = `${listingId}:${photoIndex}`;
  const palette = seededPalette(seed);
  const label = `${listingId} · ${photoIndex}`;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${palette.bg}"/>
      <stop offset="1" stop-color="${palette.bg2}"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="${palette.accent}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${palette.accent}" stop-opacity="0.2"/>
    </linearGradient>
  </defs>

  <rect x="0" y="0" width="1200" height="900" fill="url(#bg)"/>

  <g opacity="0.22">
    <circle cx="240" cy="180" r="140" fill="${palette.accent}"/>
    <circle cx="980" cy="640" r="220" fill="${palette.accent}"/>
    <circle cx="840" cy="240" r="120" fill="${palette.accent}"/>
  </g>

  <rect x="60" y="640" width="1080" height="200" rx="18" fill="#0b1220" opacity="0.55"/>
  <rect x="60" y="640" width="1080" height="8" rx="4" fill="url(#glow)" opacity="0.85"/>

  <text x="96" y="718" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
        font-size="44" font-weight="700" fill="#ffffff">${escapeXml(label)}</text>
  <text x="96" y="772" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
        font-size="22" font-weight="500" fill="#e2e8f0">Seeded demo image (placeholder)</text>
</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=31536000, immutable"
    }
  });
}

