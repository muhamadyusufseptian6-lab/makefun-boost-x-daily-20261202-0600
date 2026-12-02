// Boost-X harian 2 Des 2026 — program entry.
//
// Menyalin POSTS.json dari root repositori ke direktori output apa adanya,
// byte-identik, tanpa mengubah isinya. Hanya standard library, deterministik:
// dua kali jalan menghasilkan byte yang sama dan selalu keluar dengan kode 0.
//
// Direktori repositori diambil dari MAKEFUN_BOT_DIR kalau berkasnya ada di
// sana, kalau tidak dari lokasi main.ts sendiri. Direktori output diambil
// dari MAKEFUN_OUTPUT_DIR, kalau tidak disetel memakai /output. Isi direktori
// output dikosongkan dulu per item (direktorinya sendiri tidak dihapus).
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function pickRepoDir(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && existsSync(join(fromEnv, "POSTS.json"))) {
    return fromEnv;
  }
  return dirname(fileURLToPath(import.meta.url));
}

const repoDir = pickRepoDir();
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : "/output";

const src = join(repoDir, "POSTS.json");
if (!existsSync(src)) {
  console.error("POSTS.json tidak ditemukan di " + repoDir);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
copyFileSync(src, join(outDir, "POSTS.json"));
