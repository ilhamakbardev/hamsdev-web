import { NextResponse } from 'next/server';
import { isDataType, readData } from '@/lib/dataStore';

// Public, unauthenticated read endpoint that serves the same content the
// admin panel edits, for client components that render it on the site.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ dataType: string }> }
) {
  const { dataType } = await params;
  if (!isDataType(dataType)) {
    return NextResponse.json({ error: 'Invalid data type' }, { status: 400 });
  }

  const data = await readData(dataType);
  return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
