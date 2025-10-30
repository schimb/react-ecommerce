const cache = new Map<string, Promise<string>>();

export function imgCache(src: string): Promise<string> {
  if (!cache.has(src)) {
    cache.set(src, preload(src));
  }

  return cache.get(src)!;
}

function preload(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(src);
    img.onerror = reject;
  });
}
