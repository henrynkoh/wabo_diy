import { NextResponse } from 'next/server';
import { fetchListings } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const listings = await fetchListings();
    return NextResponse.json({ listings, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error('Error in listings API:', error);
    return NextResponse.json(
      { error: 'Failed to fetch listings' },
      { status: 500 }
    );
  }
}

