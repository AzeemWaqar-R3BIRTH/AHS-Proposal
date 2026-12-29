import { jsPDF } from 'jspdf';
import {
  AGENCY_CONFIG,
  BRAND_AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  COMMERCIAL_ADDONS,
  COMPETITORS,
  CONTENT_PILLARS,
  GROWTH_STATIONS,
  ROADMAP_PHASES,
} from '../data/proposalData';
import { assetUrl } from './assetUrl';

async function loadImageAsDataUrl(url: string): Promise<{
  dataUrl: string;
  width: number;
  height: number;
} | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read image'));
      reader.readAsDataURL(blob);
    });
    const dims = await new Promise<{ width: number; height: number }>(
      (resolve) => {
        const img = new Image();
        img.onload = () =>
          resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => resolve({ width: 100, height: 100 });
        img.src = dataUrl;
      },
    );
    return { dataUrl, ...dims };
  } catch {
    return null;
  }
}

export async function generateProposalPdf(
  selectedAddOnIds: string[],
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;

  const [ahsLight, rexLight, ahsDark, rexDark] = await Promise.all([
    loadImageAsDataUrl(assetUrl('assets/logos/ahs-light.png')),
    loadImageAsDataUrl(assetUrl('assets/logos/rex-light.png')),
    loadImageAsDataUrl(assetUrl('assets/logos/ahs-dark.png')),
    loadImageAsDataUrl(assetUrl('assets/logos/rex-dark.png')),
  ]);

  const drawLightPageChrome = (chapterLabel: string, pageNum: number) => {
    doc.setFillColor(245, 244, 241);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    if (ahsDark) {
      const h = 8;
      const w = (ahsDark.width / ahsDark.height) * h;
      doc.addImage(ahsDark.dataUrl, 'PNG', margin, 12, w, h);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(154, 123, 79);
    doc.text(chapterLabel.toUpperCase(), pageWidth - margin, 17, {
      align: 'right',
    });

    doc.setDrawColor(210, 207, 200);
    doc.line(margin, 23, pageWidth - margin, 23);

    // Footer
    doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16);
    if (rexDark) {
      const h = 4.2;
      const w = (rexDark.width / rexDark.height) * h;
      doc.addImage(rexDark.dataUrl, 'PNG', margin, pageHeight - 13, w, h);
    }
    doc.setFontSize(8);
    doc.setTextColor(90, 88, 83);
    doc.text(
      `AHS - House of Bespoke · Confidential Commercial Proposal · Page ${pageNum}`,
      pageWidth - margin,
      pageHeight - 10,
      { align: 'right' },
    );
  };

  // PAGE 1: COVER PAGE (Sartorial Obsidian Dark Surface)
  doc.setFillColor(20, 20, 19);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  if (ahsLight) {
    const h = 24;
    const w = (ahsLight.width / ahsLight.height) * h;
    doc.addImage(ahsLight.dataUrl, 'PNG', margin, 28, w, h);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(197, 165, 114);
  doc.text('BESPOKE DIGITAL GROWTH & BRAND PROPOSAL', margin, 74);

  doc.setFont('times', 'normal');
  doc.setFontSize(28);
  doc.setTextColor(245, 244, 241);
  const titleLines = doc.splitTextToSize(CHAPTER_ONE_DATA.headline, maxWidth);
  doc.text(titleLines, margin, 90);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(205, 203, 197);
  const subLines = doc.splitTextToSize(CHAPTER_ONE_DATA.subheadline, maxWidth);
  doc.text(subLines, margin, 122);

  doc.setDrawColor(197, 165, 114);
  doc.line(margin, 160, margin + 42, 160);

  doc.setFontSize(9);
  doc.setTextColor(197, 165, 114);
  doc.text('VERIFIED CLIENT FOOTPRINT', margin, 174);
  doc.setTextColor(245, 244, 241);
  doc.setFontSize(10);
  doc.text(
    `Instagram: ${CLIENT_PROFILE.instagramHandle}   |   Web: ahspremiumwear.com`,
    margin,
    182,
  );
  doc.text(
    `Phase 8 Atelier: ${CLIENT_PROFILE.locations[0].address}`,
    margin,
    189,
  );
  doc.text(
    `Phase 5 Presence: ${CLIENT_PROFILE.locations[1].address}`,
    margin,
    196,
  );
  doc.text(`WhatsApp Concierge: ${CLIENT_PROFILE.whatsappDisplay}`, margin, 203);

  doc.setDrawColor(60, 58, 54);
  doc.line(margin, pageHeight - 40, pageWidth - margin, pageHeight - 40);

  doc.setFontSize(8);
  doc.setTextColor(165, 162, 156);
  doc.text('PREPARED BY', margin, pageHeight - 31);
  if (rexLight) {
    const h = 7;
    const w = (rexLight.width / rexLight.height) * h;
    doc.addImage(rexLight.dataUrl, 'PNG', margin, pageHeight - 27, w, h);
  }
  doc.text(
    `${AGENCY_CONFIG.website}  ·  ${AGENCY_CONFIG.email}  ·  ${AGENCY_CONFIG.phoneDisplay}`,
    pageWidth - margin,
    pageHeight - 22,
    { align: 'right' },
  );

  // PAGE 2: CHAPTERS 01 & 02 — OPPORTUNITY & BRAND AUDIT
  doc.addPage();
  drawLightPageChrome('Chapters 01 & 02 · Opportunity & Audit', 2);
  let y = 34;

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 19);
  doc.text('Chapter 01: Immediate Business Gains & Strategic Context', margin, y);
  y += 8;

  CHAPTER_ONE_DATA.immediateGains.forEach((gain) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(154, 123, 79);
    doc.text(`${gain.index}. ${gain.title}`, margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(65, 63, 59);
    const lines = doc.splitTextToSize(gain.detail, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.6 + 4;
  });

  y += 4;
  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 19);
  doc.text('Chapter 02: Brand Audit — Assets Built & Opportunities', margin, y);
  y += 8;

  BRAND_AUDIT_DATA.assetsBuilt.forEach((asset) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 20, 19);
    doc.text(`Asset: ${asset.title} (${asset.status})`, margin, y);
    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 78, 73);
    const lines = doc.splitTextToSize(asset.detail, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.3 + 3.5;
  });

  y += 2;
  BRAND_AUDIT_DATA.strategicOpportunities.forEach((opp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(154, 123, 79);
    doc.text(`Opportunity: ${opp.title} (${opp.status})`, margin, y);
    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 78, 73);
    const lines = doc.splitTextToSize(opp.detail, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.3 + 3.5;
  });

  // PAGE 3: CHAPTER 03 — COMPETITIVE LANDSCAPE
  doc.addPage();
  drawLightPageChrome('Chapter 03 · Competitive Intelligence', 3);
  y = 34;

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 19);
  doc.text('Direct Karachi DHA & Clifton Competitive Landscape', margin, y);
  y += 9;

  COMPETITORS.forEach((comp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 19);
    doc.text(`${comp.name} — ${comp.karachiPresence}`, margin, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 78, 73);
    const posLines = doc.splitTextToSize(`Positioning: ${comp.positioning}`, maxWidth);
    doc.text(posLines, margin, y);
    y += posLines.length * 4.2 + 1.5;

    doc.setTextColor(154, 123, 79);
    const counterLines = doc.splitTextToSize(
      `Rex Counter Strategy: ${comp.rexCounterStrategy}`,
      maxWidth,
    );
    doc.text(counterLines, margin, y);
    y += counterLines.length * 4.2 + 6;
  });

  // PAGE 4: CHAPTER 04 — EIGHT-LAYER GROWTH ARCHITECTURE
  doc.addPage();
  drawLightPageChrome('Chapter 04 · 8-Layer Growth Architecture', 4);
  y = 34;

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 19);
  doc.text('Eight-Layer Bespoke Growth System', margin, y);
  y += 8;

  GROWTH_STATIONS.forEach((station) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 20, 19);
    doc.text(
      `${station.index}. ${station.name} [${station.classification}]`,
      margin,
      y,
    );
    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(80, 78, 73);
    const lines = doc.splitTextToSize(
      `${station.executionStrategy} Contribution: ${station.expectedCommercialContribution}`,
      maxWidth,
    );
    doc.text(lines, margin, y);
    y += lines.length * 4.1 + 3.5;
  });

  // PAGE 5: CHAPTERS 05–08 — CONTENT, ROADMAP & COMMERCIAL SCOPE
  doc.addPage();
  drawLightPageChrome('Chapters 05–08 · Content, Roadmap & Next Steps', 5);
  y = 34;

  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(20, 20, 19);
  doc.text('Content Pillars & 90-Day Execution Roadmap', margin, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(80, 78, 73);
  doc.text(
    `Six Content Pillars: ${CONTENT_PILLARS.map((p) => `${p.index} ${p.title}`).join('  |  ')}`,
    margin,
    y,
    { maxWidth },
  );
  y += 12;

  ROADMAP_PHASES.forEach((phase) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(154, 123, 79);
    doc.text(`${phase.phase}: ${phase.title}`, margin, y);
    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(65, 63, 59);
    const lines = doc.splitTextToSize(phase.summary, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.2 + 4.5;
  });

  y += 3;
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(20, 20, 19);
  doc.text('Configured Commercial Scope & Optional Modules', margin, y);
  y += 7;

  const selectedAddOns = COMMERCIAL_ADDONS.filter((a) =>
    selectedAddOnIds.includes(a.id),
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(65, 63, 59);
  doc.text(
    `Core Retainer: 8 Integrated Growth Layers (Retainer & Media Spend Finalised in Private Consultation)`,
    margin,
    y,
  );
  y += 6;
  doc.text(
    selectedAddOns.length > 0
      ? `Selected Optional Add-Ons (${selectedAddOns.length}): ${selectedAddOns.map((a) => a.title).join(', ')}`
      : 'Selected Optional Add-Ons: None selected yet (can be added at Month 01 or seasonal drops)',
    margin,
    y,
    { maxWidth },
  );
  y += 14;

  doc.setDrawColor(154, 123, 79);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 19);
  doc.text('Initiate Partnership with Rex Media', margin, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(65, 63, 59);
  doc.text(
    `Website: ${AGENCY_CONFIG.website}  ·  Email: ${AGENCY_CONFIG.email}  ·  WhatsApp / Tel: ${AGENCY_CONFIG.phoneDisplay}  ·  IG: ${AGENCY_CONFIG.instagramHandle}`,
    margin,
    y,
    { maxWidth },
  );

  doc.save('AHS-House-of-Bespoke-Growth-Proposal-Rex-Media.pdf');
}
