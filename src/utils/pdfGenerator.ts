import { jsPDF } from 'jspdf';
import {
  AGENCY_CONFIG,
  BRAND_AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  COMPETITORS,
  GROWTH_STATIONS,
  PACKAGE_DETAILS,
  ROADMAP_PHASES,
  SCRATCH_INSIGHT_CARD,
} from '../data/proposalData';
import { assetUrl } from './assetUrl';

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

const COLORS = {
  obsidian: [20, 20, 19] as const,
  charcoal: [30, 29, 27] as const,
  chalk: [245, 244, 241] as const,
  stone: [233, 231, 226] as const,
  ink: [20, 20, 19] as const,
  muted: [90, 88, 83] as const,
  brass: [154, 123, 79] as const,
  brassLight: [197, 165, 114] as const,
  ruleLight: [212, 209, 202] as const,
  ruleDark: [56, 54, 50] as const,
  whiteSoft: [214, 211, 205] as const,
};

async function loadImageAsDataUrl(url: string): Promise<LoadedImage | null> {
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

export async function generateProposalPdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = doc.internal.pageSize.getWidth(); // 210
  const pageH = doc.internal.pageSize.getHeight(); // 297
  const M = 16; // margin
  const CW = pageW - M * 2; // 178

  const [ahsLight, rexLight, ahsDark, rexDark] = await Promise.all([
    loadImageAsDataUrl(assetUrl('assets/logos/ahs-light.png')),
    loadImageAsDataUrl(assetUrl('assets/logos/rex-light.png')),
    loadImageAsDataUrl(assetUrl('assets/logos/ahs-dark.png')),
    loadImageAsDataUrl(assetUrl('assets/logos/rex-dark.png')),
  ]);

  const drawLogo = (
    img: LoadedImage | null,
    x: number,
    y: number,
    targetH: number,
  ) => {
    if (!img) return;
    const w = (img.width / img.height) * targetH;
    doc.addImage(img.dataUrl, 'PNG', x, y, w, targetH, undefined, 'FAST');
  };

  const drawLightChrome = (sectionLabel: string, pageNum: number) => {
    doc.setFillColor(...COLORS.chalk);
    doc.rect(0, 0, pageW, pageH, 'F');

    drawLogo(ahsDark, M, 10.5, 7.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.brass);
    doc.text(sectionLabel.toUpperCase(), pageW - M, 15.5, { align: 'right' });

    doc.setDrawColor(...COLORS.ruleLight);
    doc.setLineWidth(0.25);
    doc.line(M, 21.5, pageW - M, 21.5);

    doc.line(M, pageH - 15.5, pageW - M, pageH - 15.5);
    drawLogo(rexDark, M, pageH - 12.2, 4);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    doc.text(
      `AHS House of Bespoke  ·  Digital Growth Proposal  ·  Page ${pageNum} of 4`,
      pageW - M,
      pageH - 9.2,
      { align: 'right' },
    );
  };

  const writeWrapped = (
    text: string,
    x: number,
    y: number,
    width: number,
    lineH: number,
  ): number => {
    const lines = doc.splitTextToSize(text, width) as string[];
    doc.text(lines, x, y);
    return y + lines.length * lineH;
  };

  // =========================================================================
  // PAGE 1: COVER (OBSIDIAN)
  // =========================================================================
  doc.setFillColor(...COLORS.obsidian);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Subtle brass vertical accent rule along left edge
  doc.setFillColor(...COLORS.brassLight);
  doc.rect(0, 0, 2.2, pageH, 'F');

  drawLogo(ahsLight, M, 26, 20);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('BESPOKE DIGITAL GROWTH PROPOSAL  ·  DHA PHASE 8, KARACHI', M, 68);

  doc.setFont('times', 'normal');
  doc.setFontSize(31);
  doc.setTextColor(...COLORS.chalk);
  const heroTitleY = writeWrapped(CHAPTER_ONE_DATA.headline, M, 84, CW, 12.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...COLORS.whiteSoft);
  const subEndY = writeWrapped(
    CHAPTER_ONE_DATA.subheadline,
    M,
    heroTitleY + 8,
    CW - 12,
    5.6,
  );

  // Executive Package Highlight Panel on Cover
  const panelY = Math.max(subEndY + 18, 162);
  doc.setFillColor(...COLORS.charcoal);
  doc.rect(M, panelY, CW, 42, 'F');
  doc.setDrawColor(...COLORS.brassLight);
  doc.setLineWidth(0.35);
  doc.rect(M, panelY, CW, 42, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('MONTHLY RETAINER PACKAGE', M + 8, panelY + 10);

  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(...COLORS.chalk);
  doc.text(PACKAGE_DETAILS.priceDisplay, M + 8, panelY + 23);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text(
    `${PACKAGE_DETAILS.billingCycle}  ·  ${PACKAGE_DETAILS.horizon}  ·  Ad Spend Separate`,
    M + 8,
    panelY + 32,
  );

  // Right side metric counters inside cover panel
  doc.setDrawColor(...COLORS.ruleDark);
  doc.line(M + 108, panelY + 8, M + 108, panelY + 34);

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('12', M + 116, panelY + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('REELS / MONTH', M + 116, panelY + 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('08', M + 146, panelY + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('STATIC / CAROUSEL', M + 146, panelY + 28);

  // Verified Client Details Block
  const clientY = panelY + 56;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('CLIENT DETAILS', M, clientY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.chalk);
  doc.text(`Instagram:  ${CLIENT_PROFILE.instagramHandle}`, M, clientY + 8);
  doc.text(`WhatsApp:  ${CLIENT_PROFILE.whatsappDisplay}`, M + 68, clientY + 8);
  doc.text(`Location:  ${CLIENT_PROFILE.address}`, M, clientY + 15.5);

  // Cover Footer
  doc.setDrawColor(...COLORS.ruleDark);
  doc.setLineWidth(0.25);
  doc.line(M, pageH - 36, pageW - M, pageH - 36);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('PREPARED BY', M, pageH - 27);
  drawLogo(rexLight, M, pageH - 23.5, 6.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text(
    `${AGENCY_CONFIG.email}  ·  ${AGENCY_CONFIG.phoneDisplay}`,
    pageW - M,
    pageH - 21.5,
    { align: 'right' },
  );
  doc.text(
    `${AGENCY_CONFIG.website}  ·  ${AGENCY_CONFIG.instagramHandle}`,
    pageW - M,
    pageH - 16,
    { align: 'right' },
  );

  // =========================================================================
  // PAGE 2: OPPORTUNITY, AUDIT & COMPETITORS
  // =========================================================================
  doc.addPage();
  drawLightChrome('01 to 03  ·  Opportunity, Audit & Competitors', 2);

  const colGap = 6;
  const colW = (CW - colGap) / 2;

  // Section 01 Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('01  ·  THE OPPORTUNITY', M, 30);

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...COLORS.ink);
  doc.text('Key Risks vs. Immediate Gains', M, 37);

  // Risks Card (Left) & Gains Card (Right)
  const rgY = 41;
  const rgH = 58;
  doc.setFillColor(255, 255, 255);
  doc.rect(M, rgY, colW, rgH, 'F');
  doc.setDrawColor(...COLORS.ruleLight);
  doc.rect(M, rgY, colW, rgH, 'S');

  doc.setFillColor(...COLORS.stone);
  doc.rect(M + colW + colGap, rgY, colW, rgH, 'F');
  doc.rect(M + colW + colGap, rgY, colW, rgH, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.muted);
  doc.text('THREE COMMERCIAL RISKS', M + 5, rgY + 7);
  doc.setTextColor(...COLORS.brass);
  doc.text('THREE IMMEDIATE GAINS', M + colW + colGap + 5, rgY + 7);

  let ry = rgY + 13;
  CHAPTER_ONE_DATA.risks.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(`${item.index}  ${item.title}`, M + 5, ry);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.muted);
    ry = writeWrapped(item.detail, M + 5, ry + 3.6, colW - 10, 3.3) + 3.4;
  });

  let gy = rgY + 13;
  CHAPTER_ONE_DATA.gains.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(`${item.index}  ${item.title}`, M + colW + colGap + 5, gy);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.muted);
    gy = writeWrapped(item.detail, M + colW + colGap + 5, gy + 3.6, colW - 10, 3.3) + 3.4;
  });

  // Section 02: Brand Audit
  const auditTopY = 109;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('02  ·  BRAND AUDIT', M, auditTopY);

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...COLORS.ink);
  doc.text('What Is Built & What Needs Attention', M, auditTopY + 7);

  let ayLeft = auditTopY + 15;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('ALREADY BUILT', M, ayLeft);
  doc.setDrawColor(...COLORS.brassLight);
  doc.line(M, ayLeft + 2, M + colW, ayLeft + 2);
  ayLeft += 7;

  BRAND_AUDIT_DATA.assetsBuilt.forEach((asset) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(asset.title, M, ayLeft);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.muted);
    ayLeft = writeWrapped(asset.detail, M, ayLeft + 4, colW - 2, 3.6) + 4.5;
  });

  let ayRight = auditTopY + 15;
  const rx = M + colW + colGap;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.muted);
  doc.text('OPPORTUNITIES AHEAD', rx, ayRight);
  doc.setDrawColor(...COLORS.ruleLight);
  doc.line(rx, ayRight + 2, rx + colW, ayRight + 2);
  ayRight += 7;

  BRAND_AUDIT_DATA.gapsToClose.forEach((gap) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(gap.title, rx, ayRight);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.muted);
    ayRight = writeWrapped(gap.detail, rx, ayRight + 4, colW - 2, 3.6) + 4.5;
  });

  // Section 03: Competitive Table
  const compTopY = Math.max(ayLeft, ayRight) + 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('03  ·  COMPETITIVE LANDSCAPE', M, compTopY);

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...COLORS.ink);
  doc.text('Direct Karachi DHA & Clifton Comparison', M, compTopY + 7);

  const tblY = compTopY + 12;
  const cols = [44, 29, 32, 73]; // sum = 178
  const colX = [M, M + cols[0], M + cols[0] + cols[1], M + cols[0] + cols[1] + cols[2]];

  // Table header
  doc.setFillColor(...COLORS.stone);
  doc.rect(M, tblY, CW, 8.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.muted);
  doc.text('HOUSE', colX[0] + 3, tblY + 5.5);
  doc.text('AREA', colX[1] + 2, tblY + 5.5);
  doc.text('VIDEO CADENCE', colX[2] + 2, tblY + 5.5);
  doc.text('POSITIONING / OPENING FOR AHS', colX[3] + 2, tblY + 5.5);

  let rowY = tblY + 8.5;

  // Highlighted AHS row
  doc.setFillColor(...COLORS.obsidian);
  doc.rect(M, rowY, CW, 11.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.chalk);
  doc.text('AHS House of Bespoke', colX[0] + 3, rowY + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('DHA Phase 8', colX[1] + 2, rowY + 7);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('12 Reels & 8 Posts', colX[2] + 2, rowY + 7);
  doc.setTextColor(...COLORS.chalk);
  doc.text('Quiet architectural tailoring & fast WhatsApp booking', colX[3] + 2, rowY + 7);
  rowY += 11.5;

  COMPETITORS.forEach((comp, idx) => {
    const openingLines = doc.splitTextToSize(comp.ahsOpening, cols[3] - 4) as string[];
    const rowH = Math.max(12, openingLines.length * 3.8 + 5);

    doc.setFillColor(idx % 2 === 0 ? 255 : 240, idx % 2 === 0 ? 255 : 239, idx % 2 === 0 ? 255 : 235);
    doc.rect(M, rowY, CW, rowH, 'F');
    doc.setDrawColor(...COLORS.ruleLight);
    doc.line(M, rowY + rowH, M + CW, rowY + rowH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.ink);
    doc.text(comp.name, colX[0] + 3, rowY + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    doc.text(comp.area, colX[1] + 2, rowY + 6.5);
    doc.text(comp.videoCadence, colX[2] + 2, rowY + 6.5);

    doc.setTextColor(...COLORS.ink);
    doc.text(openingLines, colX[3] + 2, rowY + 5.5);

    rowY += rowH;
  });

  // =========================================================================
  // PAGE 3: GROWTH SYSTEM & STRATEGIC THESIS
  // =========================================================================
  doc.addPage();
  drawLightChrome('04  ·  Connected Growth System', 3);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('04  ·  CONNECTED GROWTH SYSTEM', M, 31);

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.ink);
  doc.text('Six Interlocking Layers Built for Private Fittings', M, 39);

  // Dark Thesis Callout Card
  const thesisY = 47;
  doc.setFillColor(...COLORS.obsidian);
  doc.rect(M, thesisY, CW, 34, 'F');
  doc.setFillColor(...COLORS.brassLight);
  doc.rect(M, thesisY, 2.2, 34, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('CORE STRATEGIC THESIS', M + 8, thesisY + 9);

  doc.setFont('times', 'bold');
  doc.setFontSize(15.5);
  doc.setTextColor(...COLORS.chalk);
  doc.text(SCRATCH_INSIGHT_CARD.title, M + 8, thesisY + 17.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.whiteSoft);
  writeWrapped(SCRATCH_INSIGHT_CARD.description, M + 8, thesisY + 23.5, CW - 14, 3.8);

  // 2 x 3 Layer Cards Grid
  const gridTop = thesisY + 44;
  const cardW = (CW - colGap) / 2;
  const cardH = 51;
  const rowGap = 6;

  GROWTH_STATIONS.forEach((station, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = M + col * (cardW + colGap);
    const y = gridTop + row * (cardH + rowGap);

    doc.setFillColor(255, 255, 255);
    doc.rect(x, y, cardW, cardH, 'F');
    doc.setDrawColor(...COLORS.ruleLight);
    doc.setLineWidth(0.25);
    doc.rect(x, y, cardW, cardH, 'S');

    // Thin brass top rule
    doc.setFillColor(...COLORS.brass);
    doc.rect(x, y, cardW, 1.2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.brass);
    doc.text(
      `LAYER ${station.index}  ·  ${station.classification.toUpperCase()}`,
      x + 5,
      y + 8,
    );

    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...COLORS.ink);
    doc.text(station.name, x + 5, y + 15);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    doc.text('Execution:', x + 5, y + 22);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.ink);
    const execEnd = writeWrapped(station.execution, x + 5, y + 26, cardW - 10, 3.7);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.brass);
    doc.text('Outcome:', x + 5, Math.max(execEnd + 3.5, y + 36));
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.muted);
    writeWrapped(
      station.outcome,
      x + 5,
      Math.max(execEnd + 7.5, y + 40),
      cardW - 10,
      3.6,
    );
  });

  // Bottom Note Banner
  const noteY = gridTop + 3 * (cardH + rowGap) + 4;
  doc.setFillColor(...COLORS.stone);
  doc.rect(M, noteY, CW, 17, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.brass);
  doc.text('MONTHLY OUTPUT SUMMARY', M + 5, noteY + 6.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.ink);
  doc.text(
    '12 Bespoke Reels  ·  8 Static / Carousel Posts  ·  Meta Paid Ads  ·  Google Maps  ·  WhatsApp Funnel  ·  Monthly Report',
    M + 5,
    noteY + 12.2,
  );

  // =========================================================================
  // PAGE 4: MONTHLY PACKAGE, 90 DAY PLAN & CONTACT
  // =========================================================================
  doc.addPage();
  drawLightChrome('05 & 06  ·  Monthly Package, 90 Day Plan & Contact', 4);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('05  ·  MONTHLY PACKAGE', M, 31);

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.ink);
  doc.text('One Clear Retainer. Everything Included.', M, 39);

  // Obsidian Retainer Hero Box
  const pkgY = 46;
  doc.setFillColor(...COLORS.obsidian);
  doc.rect(M, pkgY, CW, 42, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brassLight);
  doc.text(PACKAGE_DETAILS.name.toUpperCase(), M + 8, pkgY + 10);

  doc.setFont('times', 'bold');
  doc.setFontSize(29);
  doc.setTextColor(...COLORS.chalk);
  doc.text(PACKAGE_DETAILS.priceDisplay, M + 8, pkgY + 23);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text(
    `${PACKAGE_DETAILS.billingCycle}  ·  ${PACKAGE_DETAILS.horizon}`,
    M + 8,
    pkgY + 31,
  );

  doc.setDrawColor(...COLORS.ruleDark);
  doc.line(M + 102, pkgY + 8, M + 102, pkgY + 34);

  doc.setFont('times', 'bold');
  doc.setFontSize(23);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('12', M + 110, pkgY + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('REELS / MO', M + 110, pkgY + 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(23);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('08', M + 135, pkgY + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('STATIC / CAR.', M + 135, pkgY + 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(23);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('06', M + 160, pkgY + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text('LAYERS', M + 160, pkgY + 28);

  // Inclusions Card (No per-service prices!)
  const incY = pkgY + 46;
  const incH = 58;
  doc.setFillColor(255, 255, 255);
  doc.rect(M, incY, CW, incH, 'F');
  doc.setDrawColor(...COLORS.ruleLight);
  doc.rect(M, incY, CW, incH, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.brass);
  doc.text('INCLUDED IN THE MONTHLY PACKAGE', M + 7, incY + 8.5);
  doc.setDrawColor(...COLORS.ruleLight);
  doc.line(M + 7, incY + 11.5, M + CW - 7, incY + 11.5);

  const iy = incY + 18;
  PACKAGE_DETAILS.inclusions.forEach((item, idx) => {
    const col = idx < 4 ? 0 : 1;
    const row = idx % 4;
    const ix = M + 7 + col * 84;
    const rowTop = iy + row * 9;

    doc.setFillColor(...COLORS.brassLight);
    doc.rect(ix, rowTop - 2.3, 2, 2, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.ink);
    writeWrapped(item, ix + 4.5, rowTop, 76, 3.4);
  });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.4);
  doc.setTextColor(...COLORS.muted);
  doc.text(PACKAGE_DETAILS.adSpendNote, M + 7, incY + 54);

  // Compact 3 Column 90 Day Rollout
  const roadTop = incY + 67;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brass);
  doc.text('90 DAY EXECUTION ROLLOUT', M, roadTop);

  const pGap = 5;
  const pW = (CW - pGap * 2) / 3;
  const pH = 49;
  ROADMAP_PHASES.forEach((phase, idx) => {
    const px = M + idx * (pW + pGap);
    const py = roadTop + 5;

    doc.setFillColor(...COLORS.stone);
    doc.rect(px, py, pW, pH, 'F');
    doc.setDrawColor(...COLORS.ruleLight);
    doc.rect(px, py, pW, pH, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.brass);
    doc.text(phase.phase.toUpperCase(), px + 4.5, py + 7);

    doc.setFont('times', 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(...COLORS.ink);
    doc.text(phase.title, px + 4.5, py + 12.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLORS.muted);
    let pLineY = writeWrapped(phase.summary, px + 4.5, py + 17.5, pW - 9, 3.2) + 3;

    doc.setTextColor(...COLORS.ink);
    phase.points.forEach((pt) => {
      pLineY = writeWrapped(`·  ${pt}`, px + 4.5, pLineY, pW - 9, 3.2) + 1.1;
    });
  });

  // Next Steps & Contact Card
  const contactY = roadTop + 61;
  doc.setFillColor(...COLORS.obsidian);
  doc.rect(M, contactY, CW, 42, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.brassLight);
  doc.text('06  ·  NEXT STEPS & CONTACT', M + 8, contactY + 10);

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...COLORS.chalk);
  doc.text('Ready to Begin Month 01?', M + 8, contactY + 19);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.whiteSoft);
  doc.text(
    'Reach out to confirm Phase 8 shoot dates and lock your launch schedule.',
    M + 8,
    contactY + 26,
  );
  doc.setTextColor(...COLORS.brassLight);
  doc.text(
    `WhatsApp / Tel: ${AGENCY_CONFIG.phoneDisplay}   ·   Email: ${AGENCY_CONFIG.email}   ·   IG: ${AGENCY_CONFIG.instagramHandle}`,
    M + 8,
    contactY + 34,
  );

  doc.save('AHS_House_of_Bespoke_Growth_Proposal_Rex_Media.pdf');
}
