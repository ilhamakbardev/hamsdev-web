import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { verifyAuth } from '@/lib/auth';

// Define paths to data files
const DATA_DIR = path.join(process.cwd(), 'src/data');

const FILE_MAP: Record<string, { filename: string; variableName: string; interfaces: string }> = {
  capabilities: {
    filename: 'capabilities.ts',
    variableName: 'capabilitiesData',
    interfaces: `export interface CapabilityItem {
  id: string;
  title: string;
  label: string;
  icon: string;
  skills: string[];
  theme: 'primary' | 'secondary';
}`,
  },
  portfolio: {
    filename: 'portfolio.ts',
    variableName: 'portfolioData',
    interfaces: `export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  arch: string;
  core: string;
  tags: string[];
  theme: 'primary' | 'secondary' | 'tertiary';
  flagship?: boolean;
  features?: string[];
  liveUrl?: string;
  repoUrl?: string;
}`,
  },
  reports: {
    filename: 'reports.ts',
    variableName: 'reportsData',
    interfaces: `export interface ReportSection {
  title: string;
  content: string;
}

export interface ReportItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  description: string;
  longDescription: string;
  image?: string;
  icon?: string;
  theme: 'primary' | 'secondary';
  featured?: boolean;
  author: string;
  sections?: ReportSection[];
}`,
  },
  timeline: {
    filename: 'timeline.ts',
    variableName: 'timelineData',
    interfaces: `export interface TimelineItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  theme: 'primary' | 'secondary' | 'tertiary';
  status: '[CURRENT]' | '[ARCHIVED]' | '[HISTORY]';
  coreObjectives: string[];
  systemImpact: string;
}`,
  },
  footer: {
    filename: 'footer.ts',
    variableName: 'footerData',
    interfaces: `export interface FooterLink {
  id: string;
  label: string;
  url: string;
  page: 'all' | 'home' | 'logs' | 'reports';
}`,
  },
  vitals: {
    filename: 'vitals.ts',
    variableName: 'vitalsData',
    interfaces: `export interface VitalItem {
  id: string;
  label: string;
  value: string;
  icon: string;
  theme: 'primary' | 'secondary';
}`,
  },
};

// Element type rendered into the generated file's type annotation.
const ITEM_TYPE: Record<string, string> = {
  capabilities: 'CapabilityItem',
  portfolio: 'PortfolioProject',
  reports: 'ReportItem',
  timeline: 'TimelineItem',
  footer: 'FooterLink',
  vitals: 'VitalItem',
};

// Helper to parse file content
function readDataFile(dataType: string) {
  const config = FILE_MAP[dataType];
  if (!config) return null;

  const filePath = path.join(DATA_DIR, config.filename);
  if (!fs.existsSync(filePath)) return null;

  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Find index of variable definition first to bypass interface brackets (e.g. skills: string[])
  const marker = `${config.filename.replace('.ts', '')}Data`;
  const markerIndex = content.indexOf(marker);
  if (markerIndex === -1) return [];

  const startIndex = content.indexOf('[', markerIndex);
  const endIndex = content.lastIndexOf(']');

  if (startIndex === -1 || endIndex === -1) {
    return [];
  }

  const arrayStr = content.substring(startIndex, endIndex + 1);
  try {
    // Safely evaluate the JS/TS array string into standard JS object
    return new Function(`return ${arrayStr}`)();
  } catch (err) {
    console.error(`Error parsing ${config.filename}:`, err);
    return [];
  }
}

// Helper to write file content
function writeDataFile(dataType: string, data: any[]) {
  const config = FILE_MAP[dataType];
  if (!config) return false;

  const filePath = path.join(DATA_DIR, config.filename);
  const fileContent = `${config.interfaces}

export const ${config.variableName}: ${ITEM_TYPE[dataType]}[] = ${JSON.stringify(data, null, 2)};
`;

  fs.writeFileSync(filePath, fileContent, 'utf-8');
  return true;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ dataType: string }> }
) {
  try {
    const isAuthorized = await verifyAuth();
    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { dataType } = await params;
    if (!FILE_MAP[dataType]) {
      return NextResponse.json({ error: 'Invalid data type' }, { status: 400 });
    }

    const data = readDataFile(dataType);
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error in GET:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ dataType: string }> }
) {
  try {
    const isAuthorized = await verifyAuth();
    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { dataType } = await params;
    if (!FILE_MAP[dataType]) {
      return NextResponse.json({ error: 'Invalid data type' }, { status: 400 });
    }

    const body = await request.json();
    if (!Array.isArray(body)) {
      return NextResponse.json({ error: 'Payload must be an array' }, { status: 400 });
    }

    const success = writeDataFile(dataType, body);
    if (!success) {
      return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: body });
  } catch (error) {
    console.error('API Error in POST:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
