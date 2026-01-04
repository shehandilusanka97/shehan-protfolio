import { NextRequest, NextResponse } from 'next/server';

// Configure for static export - API routes are not supported with output: 'export'
export const dynamic = 'force-static';

// Placeholder for static export compatibility
export async function GET() {
  return NextResponse.json(
    { message: 'Contact form API is not available in static export mode. Please use a third-party service like Formspree, Netlify Forms, or Vercel Forms.' },
    { status: 501 }
  );
}

export async function POST() {
  return NextResponse.json(
    { message: 'Contact form API is not available in static export mode. Please use a third-party service like Formspree, Netlify Forms, or Vercel Forms.' },
    { status: 501 }
  );
}