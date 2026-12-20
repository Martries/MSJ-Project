import fs from "node:fs";
import sharp from "sharp";
for (const file of fs.readdirSync("public/images",{recursive:true})) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const src = "public/images/"+file;
  for (const width of [400,960,1600]) {
    const dest = src.replace("public/images/", "public/media/"+width+"/")+".webp";
    if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= fs.statSync(src).mtimeMs) continue;
    fs.mkdirSync(dest.slice(0,Math.max(dest.lastIndexOf("/"),dest.lastIndexOf("\\"))),{recursive:true});
    await sharp(src).rotate().resize({width,withoutEnlargement:true}).webp({quality:83}).toFile(dest);
  }
}
