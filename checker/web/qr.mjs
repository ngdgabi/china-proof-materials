/**
 * Minimal QR Code encoder and decoder (byte mode, ECC level M, versions 1–6).
 * No network. Used at build time and in the checker page to draw inline SVGs.
 * The decoder exists so tests can read a URL back out of the SVG.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(function initField() {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) GF_EXP[i] = GF_EXP[i - 255];
})();

// ISO/IEC 18004 generator polynomials, leading 1 omitted. Indexed by ECC length.
const GEN_POLY = {
  10: [251, 67, 46, 61, 118, 70, 64, 94, 32, 45],
  16: [120, 104, 107, 109, 102, 161, 76, 3, 91, 191, 147, 169, 182, 194, 225, 120],
  18: [215, 234, 158, 94, 184, 97, 118, 170, 79, 187, 152, 148, 252, 179, 5, 98, 96, 153],
  24: [229, 121, 135, 48, 211, 117, 251, 126, 159, 180, 169, 152, 192, 226, 228, 218, 111, 0, 117, 232, 87, 96, 227, 21],
  26: [173, 125, 158, 2, 103, 182, 118, 17, 145, 201, 111, 28, 165, 53, 161, 21, 245, 142, 13, 102, 48, 227, 153, 145, 218, 70],
};

function rsRemainder(data, eccLen) {
  const gen = GEN_POLY[eccLen];
  if (!gen) throw new Error(`no Reed-Solomon polynomial for ${eccLen}`);
  const msg = data.concat(new Array(eccLen).fill(0));
  for (let k = 0; k < data.length; k += 1) {
    const coef = msg[k];
    if (coef === 0) continue;
    const log = GF_LOG[coef];
    for (let n = 0; n < eccLen; n += 1) msg[k + n + 1] ^= GF_EXP[log + gen[n]];
  }
  return msg.slice(data.length);
}

// Level M only. Each entry is { n, data, ecc } groups. Versions 1–6.
const GROUPS = [
  null,
  [{ n: 1, data: 16, ecc: 10 }],
  [{ n: 1, data: 28, ecc: 16 }],
  [{ n: 1, data: 44, ecc: 26 }],
  [{ n: 2, data: 32, ecc: 18 }],
  [{ n: 2, data: 43, ecc: 24 }],
  [{ n: 4, data: 27, ecc: 16 }],
];

const ALIGN = [
  null,
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
];

function dataCapacity(version) {
  return GROUPS[version].reduce((sum, group) => sum + group.n * group.data, 0);
}

function encodeBytes(text, dataCodewords) {
  const bytes = [];
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code > 127) throw new Error("QR text must be ASCII");
    bytes.push(code);
  }
  if (bytes.length > 255) return null;
  const bits = [];
  const push = (value, width) => {
    for (let i = width - 1; i >= 0; i -= 1) bits.push((value >>> i) & 1);
  };
  push(0b0100, 4);
  push(bytes.length, 8);
  for (const byte of bytes) push(byte, 8);
  const capacity = dataCodewords * 8;
  if (bits.length > capacity) return null;
  const terminator = Math.min(4, capacity - bits.length);
  push(0, terminator);
  while (bits.length % 8 !== 0) bits.push(0);
  if (bits.length / 8 > dataCodewords) return null;
  const out = [];
  for (let i = 0; i < bits.length; i += 8) {
    let value = 0;
    for (let j = 0; j < 8; j += 1) value = (value << 1) | bits[i + j];
    out.push(value);
  }
  for (let pad = 0; out.length < dataCodewords; pad += 1) out.push(pad % 2 === 0 ? 0xec : 0x11);
  return out;
}

function splitAndEcc(codewords, version) {
  const blocks = [];
  let offset = 0;
  for (const group of GROUPS[version]) {
    for (let i = 0; i < group.n; i += 1) {
      const data = codewords.slice(offset, offset + group.data);
      offset += group.data;
      blocks.push({ data, ecc: rsRemainder(data, group.ecc) });
    }
  }
  const out = [];
  const maxData = Math.max(...blocks.map((block) => block.data.length));
  for (let i = 0; i < maxData; i += 1) {
    for (const block of blocks) if (i < block.data.length) out.push(block.data[i]);
  }
  const maxEcc = Math.max(...blocks.map((block) => block.ecc.length));
  for (let i = 0; i < maxEcc; i += 1) {
    for (const block of blocks) if (i < block.ecc.length) out.push(block.ecc[i]);
  }
  return out;
}

function formatBits(mask) {
  const data = mask & 7;
  let rem = data;
  for (let i = 0; i < 10; i += 1) {
    rem <<= 1;
    if (rem & 0x400) rem ^= 0x537;
  }
  return (((data << 10) | (rem & 0x3ff)) ^ 0x5412) & 0x7fff;
}

function sizeOf(version) {
  return 21 + 4 * (version - 1);
}

function blank(size) {
  return {
    modules: Array.from({ length: size }, () => Array(size).fill(false)),
    reserved: Array.from({ length: size }, () => Array(size).fill(false)),
  };
}

function paintFinder(grid, x0, y0) {
  const { modules, reserved } = grid;
  const size = modules.length;
  for (let dy = -1; dy <= 7; dy += 1) {
    for (let dx = -1; dx <= 7; dx += 1) {
      const x = x0 + dx;
      const y = y0 + dy;
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      const onFinder = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6;
      const edge = dx === 0 || dx === 6 || dy === 0 || dy === 6;
      const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      modules[y][x] = onFinder && (edge || core);
      reserved[y][x] = true;
    }
  }
}

function paintAlignment(grid, cx, cy) {
  const { modules, reserved } = grid;
  if (reserved[cy][cx]) return;
  for (let dy = -2; dy <= 2; dy += 1) {
    for (let dx = -2; dx <= 2; dx += 1) {
      modules[cy + dy][cx + dx] = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
      reserved[cy + dy][cx + dx] = true;
    }
  }
}

function paintFunction(grid, version) {
  const size = grid.modules.length;
  paintFinder(grid, 0, 0);
  paintFinder(grid, size - 7, 0);
  paintFinder(grid, 0, size - 7);
  const pos = ALIGN[version];
  for (const cy of pos) {
    for (const cx of pos) paintAlignment(grid, cx, cy);
  }
  for (let i = 0; i < size; i += 1) {
    if (!grid.reserved[6][i]) {
      grid.modules[6][i] = i % 2 === 0;
      grid.reserved[6][i] = true;
    }
    if (!grid.reserved[i][6]) {
      grid.modules[i][6] = i % 2 === 0;
      grid.reserved[i][6] = true;
    }
  }
}

function paintFormat(grid, mask) {
  const { modules, reserved } = grid;
  const size = modules.length;
  const bits = formatBits(mask);
  const set = (x, y, index) => {
    modules[y][x] = ((bits >>> index) & 1) === 1;
    reserved[y][x] = true;
  };
  for (let i = 0; i <= 5; i += 1) set(8, i, i);
  set(8, 7, 6);
  set(8, 8, 7);
  set(7, 8, 8);
  for (let i = 9; i < 15; i += 1) set(14 - i, 8, i);
  for (let i = 0; i < 8; i += 1) set(size - 1 - i, 8, i);
  for (let i = 8; i < 15; i += 1) set(8, size - 15 + i, i);
  modules[size - 8][8] = true;
  reserved[size - 8][8] = true;
}

function bitAt(bytes, index) {
  if (index >= bytes.length * 8) return false;
  return ((bytes[index >>> 3] >>> (7 - (index & 7))) & 1) === 1;
}

function paintData(grid, bytes) {
  const { modules, reserved } = grid;
  const size = modules.length;
  let index = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert += 1) {
      for (let j = 0; j < 2; j += 1) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (reserved[y][x]) continue;
        modules[y][x] = bitAt(bytes, index);
        index += 1;
      }
    }
  }
}

function maskFlips(mask, x, y) {
  switch (mask) {
    case 0: return (x + y) % 2 === 0;
    case 1: return y % 2 === 0;
    case 2: return x % 3 === 0;
    case 3: return (x + y) % 3 === 0;
    case 4: return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
    case 5: return (x * y) % 2 + (x * y) % 3 === 0;
    case 6: return ((x * y) % 2 + (x * y) % 3) % 2 === 0;
    default: return ((x + y) % 2 + (x * y) % 3) % 2 === 0;
  }
}

function applyMask(grid, mask) {
  const { modules, reserved } = grid;
  const size = modules.length;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!reserved[y][x] && maskFlips(mask, x, y)) modules[y][x] = !modules[y][x];
    }
  }
}

function penalty(modules) {
  const size = modules.length;
  let score = 0;
  const run = (get) => {
    for (let a = 0; a < size; a += 1) {
      let count = 1;
      let prev = get(a, 0);
      for (let b = 1; b < size; b += 1) {
        const bit = get(a, b);
        if (bit === prev) count += 1;
        else {
          if (count >= 5) score += count - 2;
          count = 1;
          prev = bit;
        }
      }
      if (count >= 5) score += count - 2;
    }
  };
  run((row, col) => modules[row][col]);
  run((col, row) => modules[row][col]);
  for (let y = 0; y < size - 1; y += 1) {
    for (let x = 0; x < size - 1; x += 1) {
      const bit = modules[y][x];
      if (bit === modules[y][x + 1] && bit === modules[y + 1][x] && bit === modules[y + 1][x + 1]) score += 3;
    }
  }
  let dark = 0;
  for (const row of modules) for (const bit of row) if (bit) dark += 1;
  score += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
  return score;
}

function buildMatrix(version, codewordBytes, mask) {
  const grid = blank(sizeOf(version));
  paintFunction(grid, version);
  paintFormat(grid, mask);
  paintData(grid, codewordBytes);
  applyMask(grid, mask);
  return grid.modules;
}

export function encodeQr(text) {
  const value = String(text);
  let chosen = 0;
  let data = null;
  for (let version = 1; version < GROUPS.length; version += 1) {
    data = encodeBytes(value, dataCapacity(version));
    if (data) {
      chosen = version;
      break;
    }
  }
  if (!chosen) throw new Error("QR text is too long");
  const bytes = splitAndEcc(data, chosen);
  let best = null;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask += 1) {
    const modules = buildMatrix(chosen, bytes, mask);
    const score = penalty(modules);
    if (score < bestScore) {
      bestScore = score;
      best = modules;
    }
  }
  return { version: chosen, modules: best };
}

export function qrSvg(text, pixels = 88) {
  const { modules } = encodeQr(text);
  const n = modules.length;
  const quiet = 4;
  const dim = n + quiet * 2;
  let path = "";
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      if (modules[y][x]) path += `M${x + quiet} ${y + quiet}h1v1h-1z`;
    }
  }
  const size = Number(pixels) || 88;
  return `<svg class="qr" viewBox="0 0 ${dim} ${dim}" width="${size}" height="${size}" role="img" aria-hidden="true"><rect width="${dim}" height="${dim}" fill="#fff"/><path fill="#1c1914" d="${path}"/></svg>`;
}

function reservedGrid(version) {
  const grid = blank(sizeOf(version));
  paintFunction(grid, version);
  paintFormat(grid, 0);
  return grid.reserved;
}

function readDataBits(modules, reserved) {
  const size = modules.length;
  const bits = [];
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert += 1) {
      for (let j = 0; j < 2; j += 1) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (reserved[y][x]) continue;
        bits.push(modules[y][x] ? 1 : 0);
      }
    }
  }
  return bits;
}

function bitsToBytes(bits, count) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    let value = 0;
    for (let j = 0; j < 8; j += 1) value = (value << 1) | (bits[i * 8 + j] || 0);
    out.push(value);
  }
  return out;
}

function deinterleave(bytes, version) {
  const groups = GROUPS[version];
  const blocks = [];
  for (const group of groups) {
    for (let i = 0; i < group.n; i += 1) blocks.push({ data: new Array(group.data), ecc: group.ecc });
  }
  let offset = 0;
  const maxData = Math.max(...blocks.map((block) => block.data.length));
  for (let i = 0; i < maxData; i += 1) {
    for (const block of blocks) {
      if (i < block.data.length) block.data[i] = bytes[offset++];
    }
  }
  return blocks.flatMap((block) => block.data);
}

function decodePayload(data) {
  let index = 0;
  const take = (width) => {
    let value = 0;
    for (let i = 0; i < width; i += 1) value = (value << 1) | (data[index++] || 0);
    return value;
  };
  const mode = take(4);
  if (mode !== 0b0100) throw new Error(`unexpected QR mode ${mode}`);
  const length = take(8);
  let text = "";
  for (let i = 0; i < length; i += 1) text += String.fromCharCode(take(8));
  return text;
}

function readFormatMask(modules) {
  const size = modules.length;
  const bits = [];
  const at = (x, y) => (modules[y][x] ? 1 : 0);
  for (let i = 0; i <= 5; i += 1) bits.push(at(8, i));
  bits.push(at(8, 7));
  bits.push(at(8, 8));
  bits.push(at(7, 8));
  for (let i = 9; i < 15; i += 1) bits.push(at(14 - i, 8));
  let value = 0;
  for (let i = 0; i < 15; i += 1) value |= bits[i] << i;
  for (let mask = 0; mask < 8; mask += 1) {
    if (formatBits(mask) === value) return mask;
  }
  throw new Error("QR format bits were not readable");
}

export function decodeQrMatrix(modules) {
  const size = modules.length;
  const version = (size - 17) / 4;
  if (!Number.isInteger(version) || !GROUPS[version]) throw new Error("unsupported QR version");
  const mask = readFormatMask(modules);
  const reserved = reservedGrid(version);
  const unmasked = modules.map((row) => row.slice());
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!reserved[y][x] && maskFlips(mask, x, y)) unmasked[y][x] = !unmasked[y][x];
    }
  }
  const bits = readDataBits(unmasked, reserved);
  const total = GROUPS[version].reduce((sum, group) => sum + group.n * (group.data + group.ecc), 0);
  const bytes = bitsToBytes(bits, total);
  const data = deinterleave(bytes, version);
  const dataBits = [];
  for (const byte of data) {
    for (let i = 7; i >= 0; i -= 1) dataBits.push((byte >>> i) & 1);
  }
  return decodePayload(dataBits);
}

export function decodeQrSvg(svg) {
  const view = svg.match(/viewBox="0 0 (\d+) \1"/);
  if (!view) throw new Error("QR svg has no viewBox");
  const dim = Number(view[1]);
  const quiet = 4;
  const n = dim - quiet * 2;
  const modules = Array.from({ length: n }, () => Array(n).fill(false));
  for (const match of svg.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) {
    const x = Number(match[1]) - quiet;
    const y = Number(match[2]) - quiet;
    if (x >= 0 && y >= 0 && x < n && y < n) modules[y][x] = true;
  }
  return decodeQrMatrix(modules);
}
