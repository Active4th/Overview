import fs from 'node:fs';
import path from 'node:path';
import type { UiLabels } from './ui-strings';

export interface LanguageConfig {
  code: string;
  htmlLang?: string;
  label: string;
  name: string;
  file: string;
  infographic?: string;
  presentationPdf?: string;
  ui?: Partial<UiLabels>;
}

export interface SiteConfig {
  defaultLang: string;
  repositoryUrl?: string;
  heroVideoUrl?: string;
  totalScienceVideoUrl?: string;
  infographic?: string;
  presentationPdf?: string;
  languages: LanguageConfig[];
}

export interface MarkdownLink {
  label: string;
  href: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface ProjectProfile {
  id: string;
  shortCode: string;
  category: 'chem' | 'digital' | 'eco' | 'universal';
  title: string;
  paragraphs: string[];
  orderedItems: string[];
  bulletItems: string[];
  portalLink: MarkdownLink | null;
}

export interface SubSection {
  title: string;
  paragraphs: string[];
  bullets: string[];
  orderedItems: string[];
}

export interface ParsedSection {
  index: string;
  title: string;
  paragraphs: string[];
  bullets: string[];
  orderedItems: string[];
  blockquotes: string[];
  actionLink?: MarkdownLink | null;
  table: TableData | null;
  projects: ProjectProfile[];
  subSections: SubSection[];
}

export interface SiteDocument {
  lang: LanguageConfig;
  brandTitle: string;
  heroSubtitle: string;
  mission: string;
  ecosystemPortal: MarkdownLink | null;
  sections: ParsedSection[];
  disclaimer: string;
  rawMarkdown: string;
}

const PUBLIC_DIR = path.join(process.cwd(), 'public');

export function loadSiteConfig(): SiteConfig {
  const configPath = path.join(PUBLIC_DIR, 'config.json');
  const raw = fs.readFileSync(configPath, 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as SiteConfig;
}

export function extractFirstLink(text: string): MarkdownLink | null {
  const match = text.match(/\[([^\]]+)\]\(([^)]+)\)/);
  if (!match) return null;
  return { label: match[1].trim(), href: match[2].trim() };
}

function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

function classifyProject(title: string, index: number): ProjectProfile['category'] {
  const lower = title.toLowerCase();
  if (lower.includes('wtim') || lower.includes('water')) return 'chem';
  if (lower.includes('ai-vp-chem') || lower.includes('virtual')) return 'digital';
  if (lower.includes('ecosolver')) return 'eco';
  if (lower.includes('superman')) return 'universal';
  const order: ProjectProfile['category'][] = ['chem', 'digital', 'eco', 'universal'];
  return order[index % order.length];
}

function makeProjectId(title: string, index: number): { id: string; shortCode: string } {
  const clean = stripMarkdownFormatting(title).replace(/^\d+\.\d+\.?\s*/, '');
  const rawCode = clean.split(/\s*[—–]\s*|\s+-\s+/)[0].trim();
  const shortCode =
    rawCode.toLowerCase().includes('ai-vp-chem') ||
    clean.toLowerCase().includes('virtual productions')
      ? 'VP'
      : rawCode;
  const slug = shortCode
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return {
    id: slug || `project-${index + 1}`,
    shortCode: shortCode || `Project ${index + 1}`,
  };
}

function parseTable(lines: string[]): TableData | null {
  if (lines.length < 2) return null;
  const parseRow = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());

  const headers = parseRow(lines[0]);
  const rows: string[][] = [];
  for (let i = 1; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (/^[\s|:-]+$/.test(trimmed)) continue;
    rows.push(parseRow(trimmed));
  }
  return { headers, rows };
}

interface BlockResult {
  paragraphs: string[];
  bullets: string[];
  orderedItems: string[];
  blockquotes: string[];
  table: TableData | null;
}

function parseBodyBlocks(lines: string[]): BlockResult {
  const paragraphs: string[] = [];
  const bullets: string[] = [];
  const orderedItems: string[] = [];
  const blockquotes: string[] = [];
  let table: TableData | null = null;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blockquotes.push(quoteLines.join(' ').trim());
      continue;
    }

    if (trimmed.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      if (!table) {
        table = parseTable(tableLines);
      }
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        bullets.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        orderedItems.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      lines[i].trim() !== '---' &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      paragraphs.push(paraLines.join(' '));
    }
  }

  return { paragraphs, bullets, orderedItems, blockquotes, table };
}

export function parseMarkdownContent(rawMarkdown: string, lang: LanguageConfig): SiteDocument {
  const cleanMd = rawMarkdown.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const lines = cleanMd.split('\n');

  let brandTitle = 'Active4th (Active Force Ecosystem)';
  let heroSubtitle = '';
  let mission = '';
  let ecosystemPortal: MarkdownLink | null = null;
  let disclaimer = '';

  const firstH2Index = lines.findIndex((l) => /^##\s+/.test(l.trim()));
  const headerLines = firstH2Index === -1 ? lines : lines.slice(0, firstH2Index);

  for (const line of headerLines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('# ')) {
      const fullH1 = trimmed.slice(2).trim();
      const colonIdx = fullH1.indexOf(':');
      if (colonIdx !== -1) {
        brandTitle = fullH1.slice(0, colonIdx).trim();
        heroSubtitle = fullH1.slice(colonIdx + 1).trim();
      } else {
        brandTitle = fullH1;
      }
    } else if (trimmed.startsWith('>')) {
      mission += (mission ? ' ' : '') + trimmed.replace(/^>\s?/, '');
    }
  }

  // Split remaining lines by top-level ## sections
  const sectionChunks: Array<{ heading: string; lines: string[] }> = [];
  if (firstH2Index !== -1) {
    let currentHeading = '';
    let currentLines: string[] = [];
    for (let i = firstH2Index; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (/^##\s+/.test(trimmed)) {
        if (currentHeading) {
          sectionChunks.push({ heading: currentHeading, lines: currentLines });
        }
        currentHeading = trimmed.replace(/^##\s+/, '').trim();
        currentLines = [];
      } else {
        currentLines.push(lines[i]);
      }
    }
    if (currentHeading) {
      sectionChunks.push({ heading: currentHeading, lines: currentLines });
    }
  }

  const sections: ParsedSection[] = sectionChunks.map((chunk, sIdx) => {
    const numMatch = chunk.heading.match(/^(\d+)\.\s*(.+)$/);
    const index = numMatch ? numMatch[1].padStart(2, '0') : String(sIdx + 1).padStart(2, '0');
    const title = numMatch ? numMatch[2].trim() : chunk.heading;

    const firstH3 = chunk.lines.findIndex((l) => /^###\s+/.test(l.trim()));
    const mainLines = firstH3 === -1 ? chunk.lines : chunk.lines.slice(0, firstH3);
    const parsedMain = parseBodyBlocks(mainLines);

    let actionLink: MarkdownLink | null = null;

    for (const bq of parsedMain.blockquotes) {
      const link = extractFirstLink(bq);
      if (link) {
        if (sIdx === 0) {
          ecosystemPortal = link;
        } else {
          actionLink = link;
        }
      } else if (sIdx === sectionChunks.length - 1) {
        disclaimer = bq;
      }
    }

    const projects: ProjectProfile[] = [];
    const subSections: SubSection[] = [];

    if (firstH3 !== -1) {
      const h3Chunks: Array<{ heading: string; lines: string[] }> = [];
      let curH3 = '';
      let curH3Lines: string[] = [];
      for (let i = firstH3; i < chunk.lines.length; i++) {
        const trimmed = chunk.lines[i].trim();
        if (/^###\s+/.test(trimmed)) {
          if (curH3) h3Chunks.push({ heading: curH3, lines: curH3Lines });
          curH3 = trimmed.replace(/^###\s+/, '').trim();
          curH3Lines = [];
        } else {
          curH3Lines.push(chunk.lines[i]);
        }
      }
      if (curH3) h3Chunks.push({ heading: curH3, lines: curH3Lines });

      h3Chunks.forEach((h3, pIdx) => {
        const parsedH3 = parseBodyBlocks(h3.lines);
        const isProjectProfile = /^\d+\.\d+/.test(h3.heading);
        if (isProjectProfile) {
          const { id, shortCode } = makeProjectId(h3.heading, pIdx);
          let portalLink: MarkdownLink | null = null;
          for (const bq of parsedH3.blockquotes) {
            const link = extractFirstLink(bq);
            if (link) portalLink = link;
          }
          projects.push({
            id,
            shortCode,
            category: classifyProject(h3.heading, pIdx),
            title: h3.heading.replace(/^\d+\.\d+\.?\s*/, '').trim(),
            paragraphs: parsedH3.paragraphs,
            orderedItems: parsedH3.orderedItems,
            bulletItems: parsedH3.bullets,
            portalLink,
          });
        } else {
          if (sIdx === sectionChunks.length - 1 && parsedH3.blockquotes.length > 0) {
            const nonLinkQuotes = parsedH3.blockquotes.filter((bq) => !extractFirstLink(bq));
            if (nonLinkQuotes.length > 0) {
              disclaimer = nonLinkQuotes[nonLinkQuotes.length - 1];
            }
          }
          subSections.push({
            title: h3.heading,
            paragraphs: parsedH3.paragraphs,
            bullets: parsedH3.bullets,
            orderedItems: parsedH3.orderedItems,
          });
        }
      });
    }

    return {
      index,
      title,
      paragraphs: parsedMain.paragraphs,
      bullets: parsedMain.bullets,
      orderedItems: parsedMain.orderedItems,
      blockquotes: parsedMain.blockquotes,
      actionLink,
      table: parsedMain.table,
      projects,
      subSections,
    };
  });

  return {
    lang,
    brandTitle,
    heroSubtitle,
    mission,
    ecosystemPortal,
    sections,
    disclaimer,
    rawMarkdown: cleanMd,
  };
}

export function loadLanguageDocument(langCode: string): {
  config: SiteConfig;
  doc: SiteDocument;
} {
  const config = loadSiteConfig();
  const normalized = langCode.toLowerCase();
  const found =
    config.languages.find((l) => l.code.toLowerCase() === normalized) ||
    config.languages.find((l) => l.code.toLowerCase() === config.defaultLang.toLowerCase()) ||
    config.languages[0];

  const relFile = found.file.replace(/^\.\//, '');
  const fullPath = path.join(PUBLIC_DIR, relFile);
  const rawMarkdown = fs.readFileSync(fullPath, 'utf8');
  const doc = parseMarkdownContent(rawMarkdown, found);

  return { config, doc };
}
