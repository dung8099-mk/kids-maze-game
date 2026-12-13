/** SVG 문자열이나 이미지 주소를 캔버스에서 쓸 수 있는 이미지로 바꾼다 */
export interface Sprite { img: HTMLImageElement; aspect: number; ready: Promise<void> }
const cache = new Map<string, Sprite>();

export function sprite(src: string): Sprite {
  let s = cache.get(src);
  if (s) return s;
  const img = new Image();
  let aspect = 1;
  if (src.trim().startsWith('<svg')) {
    const vb = /viewBox="([\d.\s-]+)"/.exec(src);
    if (vb) { const [, , w, h] = vb[1].trim().split(/\s+/).map(Number); aspect = w / h; }
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
  } else {
    img.src = src; // PNG 등 파일 주소
  }
  const ready = new Promise<void>(res => {
    if (img.complete && img.naturalWidth) res();
    img.onload = () => { if (!src.trim().startsWith('<svg')) aspect = img.naturalWidth / img.naturalHeight; s!.aspect = aspect; res(); };
    img.onerror = () => res();
  });
  s = { img, aspect, ready };
  cache.set(src, s);
  return s;
}

/** 가운데 (cx, cy)에 너비 w로 그림 */
export function drawSprite(g: CanvasRenderingContext2D, s: Sprite, cx: number, cy: number, w: number, flip = false) {
  if (!s.img.complete || !s.img.naturalWidth) return;
  const h = w / s.aspect;
  g.save();
  g.translate(cx, cy);
  if (flip) g.scale(-1, 1);
  g.drawImage(s.img, -w / 2, -h / 2, w, h);
  g.restore();
}
