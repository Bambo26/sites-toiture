// Génère des rangées de tuiles canal en SVG (déterministe, pour la scène d'en-tête et les visuels de démo).
export function tuiles(x0: number, y0: number, w: number, rows: number, tw: number, th: number, abime = false, graine = 1234567): string {
  let s = graine;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let out = '';
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * th * 0.72, off = (r % 2) * tw / 2;
    for (let x = x0 - tw + off; x < x0 + w; x += tw) {
      const k = rnd();
      if (abime && k < 0.06) continue;
      const fill = abime
        ? (k < 0.35 ? '#7d7a62' : k < 0.6 ? '#9a6b52' : '#8a5a44')
        : (k < 0.3 ? 'var(--terra-d)' : k < 0.65 ? 'var(--terra)' : 'color-mix(in srgb,var(--terra) 80%,#fff)');
      out += `<path d="M${x.toFixed(1)} ${y + th} q${tw / 2} ${-th * 0.25} ${tw} 0 v${-th} q${-tw / 2} ${-th * 0.3} ${-tw} 0z" fill="${fill}"/>`;
      out += `<path d="M${(x + tw * 0.2).toFixed(1)} ${y + 2} q${tw * 0.3} ${-th * 0.18} ${tw * 0.6} 0" stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none"/>`;
      if (abime && k > 0.82) out += `<ellipse cx="${(x + tw / 2).toFixed(1)}" cy="${y + th * 0.6}" rx="${tw * 0.35}" ry="${th * 0.22}" fill="#5f7a3c" opacity=".8"/>`;
    }
  }
  return out;
}
