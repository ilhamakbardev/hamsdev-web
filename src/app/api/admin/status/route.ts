import { NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth';
import { SEED_MAP, getDataStatus, type DataSource } from '@/lib/dataStore';

// Reports which source is serving each schema — bundled git seed or a stored
// admin override — and flags when a git seed update is being served instead of
// a stale override. Used by the admin panel to show sync state and offer reset.
export async function GET() {
  try {
    const isAuthorized = await verifyAuth();
    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const statuses: Record<string, DataSource> = {};
    for (const dataType of Object.keys(SEED_MAP)) {
      statuses[dataType] = await getDataStatus(dataType as keyof typeof SEED_MAP);
    }
    return NextResponse.json(statuses);
  } catch (error) {
    console.error('API Error in status GET:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
