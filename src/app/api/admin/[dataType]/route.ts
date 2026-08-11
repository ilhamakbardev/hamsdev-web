import { NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth';
import { isDataType, readData, writeData, resetData } from '@/lib/dataStore';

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
    if (!isDataType(dataType)) {
      return NextResponse.json({ error: 'Invalid data type' }, { status: 400 });
    }

    const data = await readData(dataType);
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
    if (!isDataType(dataType)) {
      return NextResponse.json({ error: 'Invalid data type' }, { status: 400 });
    }

    const body = await request.json();
    if (!Array.isArray(body)) {
      return NextResponse.json({ error: 'Payload must be an array' }, { status: 400 });
    }

    await writeData(dataType, body);
    return NextResponse.json({ success: true, data: body });
  } catch (error) {
    console.error('API Error in POST:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ dataType: string }> }
) {
  try {
    const isAuthorized = await verifyAuth();
    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { dataType } = await params;
    if (!isDataType(dataType)) {
      return NextResponse.json({ error: 'Invalid data type' }, { status: 400 });
    }

    // Drop the stored override so the git-tracked seed serves this schema again.
    await resetData(dataType);
    return NextResponse.json({ success: true, dataType });
  } catch (error) {
    console.error('API Error in DELETE:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
