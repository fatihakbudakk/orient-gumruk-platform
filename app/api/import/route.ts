import { NextRequest, NextResponse } from 'next/server';

// Evrim/CSV/API entegrasyonu için başlangıç noktası.
// Gerçek kullanımda bu endpoint sadece server-side secret ile çağrılmalıdır.
export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-import-secret');
  if (secret !== process.env.EVRIM_IMPORT_SECRET) {
    return NextResponse.json({ error: 'Yetkisiz istek' }, { status: 401 });
  }
  const payload = await req.json();
  // TODO: payload içindeki dosya durumlarını Supabase'e upsert et.
  return NextResponse.json({ ok: true, received: payload?.length || 0 });
}
