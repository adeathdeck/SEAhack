import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, "..", "mlky-newroot-partnership-proposal.pdf");

const ink = "#1a1a1a";
const muted = "#4a4a4a";
const accent = "#0f3d3e";
const rule = "#c8c8c8";
const soft = "#f4f6f5";

const margin = { top: 50, bottom: 48, left: 56, right: 56 };

const doc = new PDFDocument({
  size: "LETTER",
  margins: margin,
  info: {
    Title: "Newroot × MLKY Partnership Proposal",
    Author: "Newroot (Josh & Conor)",
    Subject: "Marketing & strategy partnership proposal for MLKY cofounders",
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

const pageWidth = doc.page.width;
const contentWidth = pageWidth - margin.left - margin.right;
const left = margin.left;

function resetFlow(y) {
  doc.x = left;
  if (typeof y === "number") doc.y = y;
}

function sectionTitle(text) {
  doc.moveDown(0.4);
  resetFlow();
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(accent)
    .text(text.toUpperCase(), left, doc.y, {
      width: contentWidth,
      characterSpacing: 0.4,
    });
  const lineY = doc.y + 3;
  doc
    .strokeColor(rule)
    .lineWidth(0.8)
    .moveTo(left, lineY)
    .lineTo(left + contentWidth, lineY)
    .stroke();
  resetFlow(lineY + 10);
}

function body(text) {
  resetFlow();
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor(muted)
    .text(text, left, doc.y, {
      width: contentWidth,
      lineGap: 2.2,
      align: "left",
    });
}

function bullet(text) {
  resetFlow();
  const y = doc.y;
  doc.circle(left + 3, y + 5, 1.4).fill(accent);
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor(muted)
    .text(text, left + 14, y, {
      width: contentWidth - 14,
      lineGap: 1.8,
    });
  doc.moveDown(0.15);
  resetFlow();
}

function pageFooter(label) {
  // Writing below maxY triggers an extra page — temporarily clear bottom margin.
  const prevBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor("#888888")
    .text(label, left, doc.page.height - 32, {
      width: contentWidth,
      align: "right",
      lineBreak: false,
    });
  doc.page.margins.bottom = prevBottom;
}

// ─── PAGE 1 ───────────────────────────────────────────────
doc.rect(0, 0, pageWidth, 7).fill(accent);

resetFlow(margin.top + 6);
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(accent)
  .text("NEWROOT  ->  MLKY", left, doc.y, { width: contentWidth });

doc.moveDown(0.25);
resetFlow();
doc
  .font("Helvetica-Bold")
  .fontSize(20)
  .fillColor(ink)
  .text("Partnership Proposal", left, doc.y, { width: contentWidth });

doc.moveDown(0.15);
resetFlow();
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(muted)
  .text(
    "Marketing & Strategy  ·  From Josh & Conor (Newroot)  ·  For MLKY Cofounders",
    left,
    doc.y,
    { width: contentWidth }
  );

doc.moveDown(0.4);
doc
  .strokeColor(rule)
  .lineWidth(1)
  .moveTo(left, doc.y)
  .lineTo(left + contentWidth, doc.y)
  .stroke();
resetFlow(doc.y + 8);

sectionTitle("The Ask");
body(
  "Josh and Conor are joining the MLKY team to lead marketing and strategy. We want to help build demand, community, and distribution for Pokemon RWA NFT lending — starting lean, staying focused, and aligning incentives from day one."
);

sectionTitle("Equity");
body(
  "We propose Newroot take a small minority stake of 10% equity in exchange for marketing and strategy support ahead of funding."
);
doc.moveDown(0.25);
body(
  "Ideally we would land closer to 15–25%. We are choosing 10% because we believe the two cofounders should retain majority ownership even after the first seed round. That ownership structure keeps the company healthy for the long term — and that matters more to us than maximizing our first allocation."
);

sectionTitle("Cap Table Rationale");
body(
  "After a seed round that sells an estimated 10–20%, plus 1–5% for the founder of ALT as an advisor, cofounders should still hold roughly 50%+ ownership. That leaves headroom for future rounds without forcing an early squeeze on founder control."
);
doc.moveDown(0.35);

const boxTop = doc.y;
const boxPad = 11;
const rows = [
  ["Newroot (Josh & Conor)", "10%"],
  ["Seed round (est.)", "10–20%"],
  ["ALT founder advisor", "1–5%"],
  ["Cofounders post-seed target", "~50%+"],
];
const rowH = 17;
const boxH = boxPad * 2 + rows.length * rowH;
doc.rect(left, boxTop, contentWidth, boxH).fill(soft);

rows.forEach(([label, value], i) => {
  const rowY = boxTop + boxPad + i * rowH;
  const font = i === rows.length - 1 ? "Helvetica-Bold" : "Helvetica";
  doc
    .font(font)
    .fontSize(10)
    .fillColor(ink)
    .text(label, left + boxPad, rowY, {
      width: contentWidth - 110,
      lineBreak: false,
    });
  doc
    .font(font)
    .fontSize(10)
    .fillColor(accent)
    .text(value, left + contentWidth - 78, rowY, {
      width: 66,
      align: "right",
      lineBreak: false,
    });
});

resetFlow(boxTop + boxH + 6);

sectionTitle("Compensation Path");
body(
  "Until initial funding closes, Newroot works for equity only. Once the team secures funding, Newroot begins earning a salary/retainer for ongoing marketing and community management. Equity aligns us early; cash compensation follows once the business can support it."
);

pageFooter("Page 1 of 2");

// ─── PAGE 2 ───────────────────────────────────────────────
doc.addPage();
doc.rect(0, 0, pageWidth, 7).fill(accent);

resetFlow(margin.top + 6);
doc
  .font("Helvetica-Bold")
  .fontSize(16)
  .fillColor(ink)
  .text("Go-to-Market & Next Week", left, doc.y, { width: contentWidth });

doc.moveDown(0.12);
resetFlow();
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(muted)
  .text(
    "Lean distribution, borrower-first growth, and a clear near-term checklist.",
    left,
    doc.y,
    { width: contentWidth }
  );

sectionTitle("Lean Marketing");
body(
  "We will run a low-budget, high-signal content engine across Twitter, Discord, and Telegram. No bloated spend — consistent presence, clear product narrative, and community management that compounds."
);

sectionTitle("Conor's Role");
body(
  "Conor will become more vocal as an NFT lender and shift his public presence toward Pokemon RWA NFTs. In parallel, we will start monitoring small whales in the Pokemon scene — useful early signal for both liquidity and borrower activity."
);

sectionTitle("Core Thesis: Borrowers First");
body(
  "We do not believe lenders will be the primary bottleneck. Borrowers will. Unlocking demand — collectors who want liquidity against RWA TCG collateral without selling — is the critical path. Marketing and partnerships should be built around that reality."
);

sectionTitle("Priority Partnership: Phygitals");
body(
  "It is critical that MLKY lock in a deal with Phygitals (x.com/phygitals). Access to their cards, plus distribution into a ~59K Twitter community already full of RWA TCG collectors, is the fastest onboarding path available. This is the highest-leverage GTM move on the table."
);

sectionTitle("Focus for Next Week");
bullet("Ship a clear Twitter content cadence (product, loans, collector narrative).");
bullet("Stand up initial loans on live mainnet.");
bullet("Cofounders acquire cards for real usage and social proof.");
bullet("Conor tests the product as a lender end-to-end.");
bullet("Advance an audit for additional DeFi peace of mind.");

doc.moveDown(0.35);
sectionTitle("Close");
body(
  "We are here to help MLKY win the demand side of Pokemon RWA lending — carefully on equity so founders stay in control, and aggressively on the partnerships and content that actually onboard collectors. Happy to align on terms and execute next week's checklist immediately."
);

doc.moveDown(0.55);
resetFlow();
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(ink)
  .text("Josh & Conor", left, doc.y, { width: contentWidth });
resetFlow();
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("Newroot", left, doc.y, { width: contentWidth });

pageFooter("Page 2 of 2");

doc.end();

stream.on("finish", () => {
  console.log(`Wrote ${outPath}`);
});
