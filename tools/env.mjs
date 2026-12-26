import { createCanvas, DOMMatrix, GlobalFonts } from '@napi-rs/canvas';
import { fileURLToPath } from 'node:url'; import path from 'node:path';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
GlobalFonts.registerFromPath(ROOT + '/fonts/Vollkorn.ttf', 'Vollkorn');
GlobalFonts.registerFromPath(ROOT + '/fonts/Vollkorn-Italic.ttf', 'Vollkorn');
GlobalFonts.registerFromPath(ROOT + '/fonts/SofiaSansCondensed.ttf', 'Sofia Sans Condensed');
globalThis.DOMMatrix ??= DOMMatrix;
export const env = { canvas: (w, h) => createCanvas(w, h), Matrix: DOMMatrix };
export { createCanvas };
