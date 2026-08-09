import { get, put } from '@vercel/blob';
import { capabilitiesData } from '@/data/capabilities';
import { portfolioData } from '@/data/portfolio';
import { reportsData } from '@/data/reports';
import { timelineData } from '@/data/timeline';
import { footerData } from '@/data/footer';
import { vitalsData } from '@/data/vitals';

export type DataType = 'capabilities' | 'portfolio' | 'reports' | 'timeline' | 'footer' | 'vitals';

// Seed value is the bundled default, used until the first admin write
// creates the blob for that data type.
export const SEED_MAP: Record<DataType, unknown[]> = {
  capabilities: capabilitiesData,
  portfolio: portfolioData,
  reports: reportsData,
  timeline: timelineData,
  footer: footerData,
  vitals: vitalsData,
};

export function isDataType(value: string): value is DataType {
  return value in SEED_MAP;
}

function blobPathname(dataType: DataType) {
  return `admin-data/${dataType}.json`;
}

export async function readData(dataType: DataType): Promise<unknown[]> {
  try {
    const result = await get(blobPathname(dataType), { access: 'private', useCache: false });
    if (!result) return SEED_MAP[dataType];
    const text = await new Response(result.stream).text();
    return JSON.parse(text);
  } catch {
    return SEED_MAP[dataType];
  }
}

export async function writeData(dataType: DataType, data: unknown[]): Promise<void> {
  await put(blobPathname(dataType), JSON.stringify(data), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}
