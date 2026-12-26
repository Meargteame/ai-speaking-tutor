/*
 * Gemini's speech arrives as bare samples: 16-bit little-endian, one channel,
 * 24,000 a second. Shared by the server (/api/speak) and the app (speak.ts).
 */
export const PCM_RATE = 24_000;

/** Joins pieces of speech into one WAV file. */
export function wavOf(pieces: Uint8Array[]): Uint8Array<ArrayBuffer> {
  const size = pieces.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(44 + size);
  const v = new DataView(out.buffer);
  const text = (at: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i)); };
  text(0, "RIFF"); v.setUint32(4, 36 + size, true); text(8, "WAVE");
  text(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); // PCM, mono
  v.setUint32(24, PCM_RATE, true); v.setUint32(28, PCM_RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  text(36, "data"); v.setUint32(40, size, true);
  let at = 44;
  for (const p of pieces) { out.set(p, at); at += p.length; }
  return out;
}

/** Turns pieces of any length into samples, keeping an odd last byte for the next piece. */
export function sampleReader() {
  let odd: number | null = null;
  return (piece: Uint8Array): Float32Array<ArrayBuffer> => {
    let bytes = piece;
    if (odd !== null) { bytes = new Uint8Array(piece.length + 1); bytes[0] = odd; bytes.set(piece, 1); }
    odd = bytes.length % 2 ? bytes[bytes.length - 1] : null;
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
    const out = new Float32Array(bytes.length >> 1);
    for (let i = 0; i < out.length; i++) out[i] = v.getInt16(i * 2, true) / 0x8000;
    return out;
  };
}
