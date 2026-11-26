// Run locally:  npm run fetch-assets
// Downloads every image used by the reference site into /public/assets.
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "https://elevate-creative-learning-studio.lovable.app";
const files = [
  ["/assets/hero-shapes-JY65Gcuz.jpg", "public/assets/hero-shapes.jpg"],
  ["/assets/hero-3d-Bmj4GhvE.jpg", "public/assets/hero-3d.jpg"],
  ["/assets/animation-BFPDojfW.jpg", "public/assets/animation.jpg"],
  ["/assets/marketing-Dtd2xXbH.jpg", "public/assets/marketing.jpg"],
  ["/assets/web-BhAEOM5c.jpg", "public/assets/web.jpg"],
  ["/assets/mobile-CVF55mXz.jpg", "public/assets/mobile.jpg"],
  [
    "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/lovp_47a9wkqvey90ktswkmaby50kt7/5b6c4459486c5a227f35d66ae44c24e5_1793306888591.png",
    "public/og.png",
  ],
];

await mkdir("public/assets", { recursive: true });
for (const [src, dest] of files) {
  const url = src.startsWith("http") ? src : BASE + src;
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`✗ ${res.status} ${url}`);
    continue;
  }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${dest}`);
}
