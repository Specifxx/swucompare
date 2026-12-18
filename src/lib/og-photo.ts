// A product photo for a share image, fetched once as a data URL. A photo that cannot be fetched (timeout, 404) is null and
// the image is drawn without it: a missing photo never breaks a link preview.
export const productPhotoUrl = (tcgId: number) => `https://tcgplayer-cdn.tcgplayer.com/product/${tcgId}_in_1000x1000.jpg`;

export async function photoDataUrl(src: string, timeoutMs = 8000): Promise<string | null> {
  try {
    const r = await fetch(src, { signal: AbortSignal.timeout(timeoutMs) });
    if (!r.ok) return null;
    const type = r.headers.get("content-type") ?? "image/jpeg";
    if (!type.startsWith("image/")) return null;
    const b = Buffer.from(await r.arrayBuffer());
    return `data:${type};base64,${b.toString("base64")}`;
  } catch {
    return null;
  }
}
