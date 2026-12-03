// Usage: npm run stills -- 0 360 1560   (renders half-size JPEG stills of the SIGAP composition)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const root = path.resolve(process.argv[2]);
const out = path.resolve(process.argv[3]);
const frames = process.argv.slice(4).map(Number);
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") , rootDir: root});
const composition = await selectComposition({ serveUrl, id: "SIGAP" });
console.log("media:", JSON.stringify(composition.props.media));
for (const frame of frames) {
  await renderStill({ serveUrl, composition, frame, output: path.join(out, `f${String(frame).padStart(4, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 70, scale: 0.5 });
  console.log("ok", frame);
}
