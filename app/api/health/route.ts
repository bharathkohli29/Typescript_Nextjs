import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    framework: 'Next.js 14 App Router',
    compiler: 'TypeScript 5.4.5'
  });
}
