// app/api/selected-ids/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Request body'den ID'leri al
    const body = await request.json();
    const { ids } = body;

    // Validation
    if (!Array.isArray(ids)) {
      return NextResponse.json(
        { error: 'Invalid request: ids must be an array' },
        { status: 400 }
      );
    }

    if (ids.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request: ids array cannot be empty' },
        { status: 400 }
      );
    }

    // Her ID'nin number olduğunu kontrol et
    if (!ids.every((id: any) => typeof id === 'number' && id > 0)) {
      return NextResponse.json(
        { error: 'Invalid request: all ids must be positive numbers' },
        { status: 400 }
      );
    }

    // Mock API - Gerçek bir database'e kaydetmek yerine log'a yaz
    console.log('📤 Selected IDs received:', ids);
    console.log(`✅ Toplam ${ids.length} müşteri seçildi`);

    // Mock response
    return NextResponse.json(
      {
        success: true,
        message: `${ids.length} müşteri başarıyla gönderildi.`,
        ids: ids,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Error processing request:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// OPTIONS method for CORS (gerekirse)
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}