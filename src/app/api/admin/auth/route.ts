import { NextResponse } from 'next/server';
import { login, logout, verifyAuth } from '@/lib/auth';

export async function GET() {
  const isAuthorized = await verifyAuth();
  return NextResponse.json({ authenticated: isAuthorized });
}

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const success = await login(email, password);
    if (success) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}

export async function DELETE() {
  await logout();
  return NextResponse.json({ success: true });
}
