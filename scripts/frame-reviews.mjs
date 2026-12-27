/**
 * Sets the Upwork screenshots of assets/reviews/ in matching frames for the site: public/reviews/*.png.
 * Run with `node scripts/frame-reviews.mjs`.
 *
 * The review itself is never retyped: title, stars, dates, words and endorsements are the pixels of the screenshot.
 * Left out are the buttons of Upwork (share, edit, "Less", the visibility switch), a label cut in half,
 * and the row "Identified from job". The backgrounds get one color.
 */
import fs from "node:fs";
import sharp from "sharp";

const FROM = "assets/reviews/";
const TO = "public/reviews/";
const BG = { r: 40, g: 40, b: 40 };
const FRAME = { width: 1400, height: 580 };
const PAD = 58;

const solid = (width, height) => ({ create: { width, height, channels: 3, background: BG } });

/** One background color for all: nothing in the picture is darker than BG. Then `hide` covers the buttons. */
async function clean(file, hide) {
  const { width, height } = await sharp(FROM + file).metadata();
  const even = await sharp(FROM + file)
    .removeAlpha()
    .composite([{ input: solid(width, height), blend: "lighten" }])
    .png()
    .toBuffer();
  return sharp(even)
    .composite(hide.map(([left, top, right, bottom]) => ({ input: solid(right - left, bottom - top), left, top })))
    .png()
    .toBuffer();
}

const cut = (img, left, top, right, bottom) =>
  sharp(img).extract({ left, top, width: right - left, height: bottom - top }).png().toBuffer();

// The review from its title to its last line, then the endorsements, which stand on the same line in every frame.
const reviews = [
  { file: "social-media-app.png", left: 46, title: 48, end: 376, chips: [414, 520], hide: [[690, 106, 766, 182], [403, 340, 474, 378], [1046, 462, 1340, 522]] },
  { file: "dating-app.png", left: 48, title: 38, end: 366, chips: [404, 510], hide: [[688, 96, 764, 172], [757, 330, 830, 368]] },
  { file: "delivery-app.png", left: 26, title: 82, end: 368, chips: [406, 512], hide: [[686, 140, 762, 216], [889, 332, 962, 370]] },
  { file: "mobile-app.png", left: 30, title: 44, end: 288, chips: [326, 432], hide: [[672, 102, 748, 178]] },
];

fs.mkdirSync(TO, { recursive: true });
for (const r of reviews) {
  const img = await clean(r.file, r.hide);
  const right = r.left + FRAME.width - 2 * PAD;
  const chipsHeight = r.chips[1] - r.chips[0];
  await sharp(solid(FRAME.width, FRAME.height))
    .composite([
      { input: await cut(img, r.left, r.title, right, r.end), left: PAD, top: PAD },
      { input: await cut(img, r.left, r.chips[0], right, r.chips[1]), left: PAD, top: FRAME.height - PAD - chipsHeight },
    ])
    .png()
    .toFile(TO + r.file.replace("-app", ""));
}

// The testimonial has longer lines, so it takes the whole row, with the same margin on the page.
const words = { left: 67, top: 268, right: 1692, bottom: 653 };
const margin = 36;
const testimonial = await clean("testimonial.webp", []);
await sharp(solid(words.right - words.left + 2 * margin, words.bottom - words.top + 2 * margin))
  .composite([{ input: await cut(testimonial, words.left, words.top, words.right, words.bottom), left: margin, top: margin }])
  .png()
  .toFile(TO + "testimonial.png");
