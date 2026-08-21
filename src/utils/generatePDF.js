import { jsPDF } from "jspdf";
import { AXIS_META } from "../data/questions";

/**
 * Builds and downloads a styled PDF report for the given result, straight to
 * the user's system (browser download) — no server round trip involved.
 * @param {{ code: string, axes: Record<string, {letter: string, strength: number}> }} result
 * @param {object} type - the matching entry from TYPES for result.code
 */
export function generatePDF(result, type) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 56;
  let y = 0;

  const gold = [231, 179, 75];
  const ink = [30, 28, 20];
  const inkDim = [90, 88, 80];

  // Header band
  doc.setFillColor(20, 21, 42);
  doc.rect(0, 0, pageW, 150, "F");
  doc.setTextColor(...gold);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(36);
  doc.text(result.code, margin, 80);
  doc.setFontSize(15);
  doc.setTextColor(240, 238, 230);
  doc.text(type.nick, margin, 106);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(190, 188, 215);
  doc.text(doc.splitTextToSize(type.tagline, pageW - 2 * margin), margin, 126);

  y = 190;

  function heading(text) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...gold);
    doc.text(text.toUpperCase(), margin, y);
    doc.setDrawColor(...gold);
    doc.setLineWidth(1);
    doc.line(margin, y + 5, pageW - margin, y + 5);
    y += 24;
  }

  function paragraph(text) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...inkDim);
    const lines = doc.splitTextToSize(text, pageW - 2 * margin);
    doc.text(lines, margin, y);
    y += lines.length * 14 + 18;
  }

  function bulletList(items) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    items.forEach((item) => {
      doc.setTextColor(...gold);
      doc.text("—", margin, y);
      doc.setTextColor(...inkDim);
      const lines = doc.splitTextToSize(item, pageW - 2 * margin - 16);
      doc.text(lines, margin + 14, y);
      y += lines.length * 14 + 8;
    });
    y += 10;
  }

  function checkPage(needed) {
    if (y + needed > 780) {
      doc.addPage();
      y = 60;
    }
  }

  // Trait breakdown
  checkPage(140);
  heading("Trait Breakdown");
  Object.keys(AXIS_META).forEach((axis) => {
    const meta = AXIS_META[axis];
    const res = result.axes[axis];
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...ink);
    doc.text(`${meta.leftLabel} (${meta.left})  vs  ${meta.rightLabel} (${meta.right})`, margin, y);
    y += 14;

    const barW = pageW - 2 * margin;
    doc.setFillColor(235, 233, 225);
    doc.roundedRect(margin, y, barW, 8, 4, 4, "F");
    const winIsLeft = res.letter === meta.left;
    const fillPct = (winIsLeft ? res.strength : 100 - res.strength) / 100;
    doc.setFillColor(...gold);
    doc.roundedRect(margin, y, barW * fillPct, 8, 4, 4, "F");
    y += 20;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...inkDim);
    doc.text(`Result: ${res.letter} (${res.strength}% preference strength)`, margin, y);
    y += 22;
  });

  checkPage(120);
  heading("Core Disposition");
  paragraph(type.summary);

  checkPage(160);
  heading("Natural Strengths");
  bulletList(type.strengths);

  checkPage(160);
  heading("Growth Edges");
  bulletList(type.growth);

  checkPage(100);
  heading("At Work");
  paragraph(type.work);

  checkPage(100);
  heading("In Relationships");
  paragraph(type.relationships);

  checkPage(80);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(150, 148, 150);
  doc.text(
    doc.splitTextToSize(
      "Compass is a self-reflection tool inspired by the Myers-Briggs framework. It is intended to spark insight and conversation, not to serve as a clinical or scientific assessment.",
      pageW - 2 * margin
    ),
    margin,
    y
  );

  doc.save(`compass-personality-report-${result.code}.pdf`);
}
