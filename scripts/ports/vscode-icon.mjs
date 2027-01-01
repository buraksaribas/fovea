import { deflateSync } from 'node:zlib';
import { hexToRgb } from '../lib/color.mjs';

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter type 0 (None)
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }

  const idat = deflateSync(raw);
  return Buffer.concat([signature, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

function roundedRectSdf(x, y, cx, cy, hw, hh, r) {
  const qx = Math.abs(x - cx) - hw + r;
  const qy = Math.abs(y - cy) - hh + r;
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  return outside + inside - r;
}

export function buildVscodeIconPng(spec, size = 256) {
  const d = spec.flavors.dusk.colors;
  const p = spec.flavors.paper.colors;

  const scale = size / 256;
  const cx = size / 2;
  const cy = size / 2;
  const samples = 4;
  const sampleCount = samples * samples;

  const duskBg = hexToRgb(d.bg);
  const duskSurface = hexToRgb(d.surface);
  const duskBorder = hexToRgb(d.border);
  const duskFg = hexToRgb(d.fg);
  const duskAmber = hexToRgb(d.amber);
  const duskTeal = hexToRgb(d.teal);
  const duskMauve = hexToRgb(d.mauve);
  const duskSage = hexToRgb(d.sage);
  const paperBg = hexToRgb(p.bg);

  function sampleColor(x, y) {
    const dx = (x - cx) / scale;
    const dy = (y - cy) / scale;
    const r = Math.hypot(dx, dy);

    // Center fovea pinpoint
    if (r <= 8) return duskFg;
    // Inner pupil
    if (r <= 22) return duskBg;
    // Center focal ring
    if (r <= 31) return duskAmber;
    // Inner Dusk/Paper dual-tone optical disc
    if (r <= 61) {
      if (r >= 59.5) return duskBorder;
      return dx + dy < 0 ? duskBg : paperBg;
    }
    // Outer segmented optical ring (4 quadrant arcs separated by 8° gaps at 0°, 90°, 180°, 270°)
    if (r >= 74 && r <= 83) {
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg >= -86 && deg <= -4) return duskAmber;
      if (deg >= 4 && deg <= 86) return duskTeal;
      if (deg >= 94 && deg <= 176) return duskMauve;
      if (deg >= -176 && deg <= -94) return duskSage;
    }
    // Inner rounded square card (x, y in [12, 244], corner radius 44, border 2.5px)
    const sd = roundedRectSdf(dx + 128, dy + 128, 128, 128, 116, 116, 44);
    if (sd <= 0) {
      if (sd >= -2.5) return duskBorder;
      return duskSurface;
    }
    // Canvas background
    return duskBg;
  }

  const rgba = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let rr = 0;
      let gg = 0;
      let bb = 0;
      for (let sy = 0; sy < samples; sy++) {
        const py = y + (sy + 0.5) / samples;
        for (let sx = 0; sx < samples; sx++) {
          const px = x + (sx + 0.5) / samples;
          const col = sampleColor(px, py);
          rr += col[0];
          gg += col[1];
          bb += col[2];
        }
      }
      const idx = (y * size + x) * 4;
      rgba[idx] = Math.round(rr / sampleCount);
      rgba[idx + 1] = Math.round(gg / sampleCount);
      rgba[idx + 2] = Math.round(bb / sampleCount);
      rgba[idx + 3] = 255;
    }
  }

  return encodePng(size, size, rgba);
}
