// Prepare a transparent figure once, so each moving fragment contains real artwork.
const cache = new Map<string, Promise<HTMLCanvasElement>>();

export function figureTexture(src: string, mask?: string) {
  const key = JSON.stringify([src, mask]);
  const cached = cache.get(key);
  if (cached) return cached;
  const load = async (url: string) => {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  };
  const pending = Promise.all([load(src), mask ? load(mask) : null]).then(([image, matte]) => {
    const canvas = document.createElement("canvas");
    canvas.height = Math.min(1200, image.naturalHeight);
    canvas.width = Math.round(canvas.height * image.naturalWidth / image.naturalHeight);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    if (matte) {
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(matte, 0, 0, canvas.width, canvas.height);
    }
    return canvas;
  }).catch((error) => { cache.delete(key); throw error; });
  cache.set(key, pending);
  return pending;
}

export function makeFragments(texture: HTMLCanvasElement, x: number, y: number, width: number, height: number) {
  const columns = 32;
  const rows = Math.max(1, Math.round(columns * height / width));
  const pieces: { sx: number; sy: number; x: number; y: number; delay: number; drift: number; lift: number }[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const noise = Math.random();
      pieces.push({
        sx: col * texture.width / columns, sy: row * texture.height / rows,
        x: x + col * width / columns, y: y + row * height / rows,
        delay: .23 * (1 - col / columns) + .12 * noise,
        drift: width * (.13 + .22 * noise), lift: height * (Math.random() - .5) * .16,
      });
    }
  }
  const sw = texture.width / columns, sh = texture.height / rows;
  const dw = width / columns, dh = height / rows;
  return (ctx: CanvasRenderingContext2D, progress: number, direction: number) => {
    if (progress <= 0) {
      ctx.globalAlpha = 1;
      ctx.drawImage(texture, x, y, width, height);
      return;
    }
    for (const piece of pieces) {
      const t = Math.min(1, Math.max(0, (progress - piece.delay) / .65));
      if (t === 1) continue;
      const size = 1 - t * t;
      ctx.globalAlpha = size;
      ctx.drawImage(texture, piece.sx, piece.sy, sw, sh,
        piece.x + direction * (progress * .04 * width + piece.drift * t) + dw * (1 - size) / 2,
        piece.y + piece.lift * t * t, (dw + .35) * size, (dh + .35) * size);
    }
  };
}
