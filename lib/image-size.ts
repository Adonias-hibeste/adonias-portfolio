import fs from "node:fs";
import path from "node:path";

export type Size = { width: number; height: number };

/** Turns a public address such as "/images/a.jpg" into a file path under public/. */
export function publicPath(src: string) {
  return path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
}

export function publicFileExists(src: string) {
  try {
    return fs.statSync(publicPath(src)).isFile();
  } catch {
    return false;
  }
}

/**
 * Reads the pixel size of a PNG, JPEG, GIF or WebP file in public/.
 * next/image needs a width and height so the page does not shift while images load.
 * Returns null when the file is missing or is not one of those formats.
 */
export function imageSize(src: string): Size | null {
  let buf: Buffer;
  try {
    buf = fs.readFileSync(publicPath(src));
  } catch {
    return null;
  }

  // PNG: width and height are in the IHDR chunk.
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // GIF
  if (buf.length > 10 && buf.toString("ascii", 0, 3) === "GIF") {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }

  // WebP
  if (buf.length > 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (kind === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    return null;
  }

  // JPEG: walk the segments to the start-of-frame marker.
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = buf[i + 1];
      const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isFrame) return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      if (marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01 || marker === 0xff) {
        i += marker === 0xff ? 1 : 2;
        continue;
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }

  return null;
}
