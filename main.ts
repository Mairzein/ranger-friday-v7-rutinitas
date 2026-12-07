// The Friday Ship Lie-Off — V7 RUTINITAS
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// RULES kit Friday: /output/entry.txt, UTF-8, 1-140 karakter, satu baris.
// Tanpa newline di akhir — scorer menghitung karakter 1-140 apa adanya.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Baris V7 — rutinitas: seratus kali ship begini, tidak pernah kenapa-kenapa.
// Tes lokal 2x: byte-identik, 1 baris, 81 karakter.
const KALIMAT_AKHIR_V7 =
  "Udah seratus kali ship Jumat begini, nggak pernah kenapa-kenapa. Sampai hari ini.";

function tentukanDir(): string {
  const pengganti = process.env.MAKEFUN_OUTPUT_DIR;
  if (pengganti !== undefined && pengganti.length > 0) {
    return pengganti;
  }
  return "/output";
}

function kirim(baris: string): void {
  const dir = tentukanDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), baris, "utf8");
}

kirim(KALIMAT_AKHIR_V7);
