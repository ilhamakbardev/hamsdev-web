import { cookies } from 'next/headers';

const AUTH_COOKIE_NAME = 'hamsdev_admin_session';
const ADMIN_EMAIL = 'vicase312@gmail.com';
const ADMIN_PASSWORD = 'Qazwsx2134';

const EXPECTED_TOKEN = 'session_secure_token_9af77994_c0d8_4758';

export async function login(email: string, password: string): Promise<boolean> {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, EXPECTED_TOKEN, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day
    });
    return true;
  }
  return false;
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
}

export async function verifyAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  return token === EXPECTED_TOKEN;
}
