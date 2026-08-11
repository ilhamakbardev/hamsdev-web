import { get, put, del } from '@vercel/blob';
import { capabilitiesData } from '@/data/capabilities';
import { portfolioData } from '@/data/portfolio';
import { reportsData } from '@/data/reports';
import { timelineData } from '@/data/timeline';
import { footerData } from '@/data/footer';
import { vitalsData } from '@/data/vitals';

export type DataType = 'capabilities' | 'portfolio' | 'reports' | 'timeline' | 'footer' | 'vitals';

// Git-tracked seed data. These bundled files are the source of truth for the
// app: any commit that changes them is picked up automatically (see seedHash
// below), so "change the data files in git → the app changes" always holds.
export const SEED_MAP: Record<DataType, unknown[]> = {
  capabilities: capabilitiesData,
  portfolio: portfolioData,
  reports: reportsData,
  timeline: timelineData,
  footer: footerData,
  vitals: vitalsData,
};

// Where a read's data actually came from:
//  - 'seed'       no stored override exists → bundled git data
//  - 'blob'       stored admin override is in sync with the current seed
//  - 'seed-newer' the git seed changed since the override was written → seed wins
//  - 'legacy'     stored override predates git-version tracking (plain array)
export type DataSource = 'seed' | 'blob' | 'seed-newer' | 'legacy';

export function isDataType(value: string): value is DataType {
  return value in SEED_MAP;
}

function blobPathname(dataType: DataType) {
  return `admin-data/${dataType}.json`;
}

/**
 * Content hash of the bundled seed for a data type. Admin overrides stored in
 * Blob are tagged with the hash of the seed they were written against; when a
 * git change alters the seed, the hash no longer matches and the seed takes
 * precedence again until the next admin save re-baselines the override.
 */
export function seedHash(dataType: DataType): string {
  const json = JSON.stringify(SEED_MAP[dataType]);
  let h = 2166136261; // FNV-1a offset basis
  for (let i = 0; i < json.length; i++) {
    h ^= json.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'h' + (h >>> 0).toString(36);
}

/** Blob payload written by writeData: the override data + the seed hash it was based on. */
interface DataEnvelope {
  __seedHash: string;
  __data: unknown[];
}

function isEnvelope(value: unknown): value is DataEnvelope {
  return (
    typeof value === 'object' &&
    value !== null &&
    '__seedHash' in value &&
    '__data' in value
  );
}

/**
 * Fetch and parse the stored override for a data type. Returns null when no
 * override exists or the blob read fails, so both readData and getDataStatus
 * share one parse path.
 */
async function readBlob(dataType: DataType): Promise<unknown[] | DataEnvelope | null> {
  try {
    const result = await get(blobPathname(dataType), { access: 'private', useCache: false });
    if (!result) return null;
    return JSON.parse(await new Response(result.stream).text()) as unknown[] | DataEnvelope | null;
  } catch {
    return null;
  }
}

export async function readData(dataType: DataType): Promise<unknown[]> {
  const parsed = await readBlob(dataType);
  if (parsed === null) return SEED_MAP[dataType];

  // Plain array → legacy override written before git-sync envelopes existed.
  if (Array.isArray(parsed)) return parsed;

  // Envelope → admin override, honored only while the seed it was based on
  // is unchanged. A changed seed (a newer git commit) takes precedence.
  if (isEnvelope(parsed)) {
    return parsed.__seedHash === seedHash(dataType) ? parsed.__data : SEED_MAP[dataType];
  }

  return SEED_MAP[dataType];
}

export async function writeData(dataType: DataType, data: unknown[]): Promise<void> {
  const envelope: DataEnvelope = { __seedHash: seedHash(dataType), __data: data };
  await put(blobPathname(dataType), JSON.stringify(envelope), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

/**
 * Remove the stored override so the app serves the git seed again. Deleting a
 * pathname that has no blob (already reset / never written) is treated as a
 * success — the end state is the same either way.
 */
export async function resetData(dataType: DataType): Promise<void> {
  try {
    await del(blobPathname(dataType));
  } catch {
    // No stored override is exactly what a reset is meant to achieve.
  }
}

/** Report which source is currently serving each data type (for the admin UI). */
export async function getDataStatus(dataType: DataType): Promise<DataSource> {
  const parsed = await readBlob(dataType);
  if (parsed === null) return 'seed';
  if (Array.isArray(parsed)) return 'legacy';
  if (isEnvelope(parsed)) {
    return parsed.__seedHash === seedHash(dataType) ? 'blob' : 'seed-newer';
  }
  return 'legacy';
}
