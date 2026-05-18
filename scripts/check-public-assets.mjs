import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = resolve(root, "public");

const REQUIRED = [
  "images/adhira.JPG",
  "lightning.ico",
  "ai-gen.png",
  "partnr1.jpg",
  "BloodSight.png",
  "seed.jpeg",
  "vanGo.png",
  "tAI1.jpg",
  "medicalapp.png",
  "dataanalytics.jpg",
  "leap2.png",
  "khabar.jpeg",
  "leap.jpg",
  "nshss.png",
  "i2p.png",
];

let missing = 0;
let found = 0;

console.log("Checking public/ assets...\n");

for (const file of REQUIRED) {
  const path = resolve(publicDir, file);
  if (existsSync(path)) {
    console.log(`  OK   public/${file}`);
    found += 1;
  } else {
    console.log(`  MISS public/${file}`);
    missing += 1;
  }
}

console.log(`\n${found}/${REQUIRED.length} present, ${missing} missing.`);

if (missing > 0) {
  console.log(
    "\nCopy your image files into the public/ folder (same names as above)."
  );
  process.exit(1);
}
