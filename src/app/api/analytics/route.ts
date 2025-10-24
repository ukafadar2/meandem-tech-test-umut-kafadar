import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const res = await fetch('http://localhost:4000/collect/secure', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'supersecretkey',
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
