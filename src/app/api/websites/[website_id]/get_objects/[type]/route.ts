import { NextRequest, NextResponse } from 'next/server';

const VALID_OBJECT_TYPES = [
  'emails',
  'addresses', 
  'calls_to_action',
  'events',
  'faqs',
  'features',
  'gallery',
  'news',
  'partners',
  'projects',
  'reviews',
  'services',
  'social_medias',
  'targets',
  'team_members',
  'phones',
  'logo',
  'general',
  'website',
  'design'
];

export async function GET(
  request: NextRequest,
  { params }: { params: { website_id: string; type: string } }
) {
  const { website_id, type } = params;

  if (!isValidUUID(website_id)) {
    return NextResponse.json(
      { error: 'Invalid website ID format' },
      { status: 400 }
    );
  }

  if (!VALID_OBJECT_TYPES.includes(type)) {
    return NextResponse.json(
      { error: 'Invalid object type requested.' },
      { status: 400 }
    );
  }

  try {
    const data = await getWebsiteObject(website_id, type);
    
    if (type === 'logo') {
      const logoUrl = `https://qfyxqafyglhgjmpyugot.supabase.co/storage/v1/object/public/logos/${website_id}.png`;
      return NextResponse.redirect(logoUrl, 302);
    }

    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return NextResponse.json(
        { error: 'Website not found' },
        { status: 404 }
      );
    }

    if (error instanceof RelationshipNotFoundError) {
      return NextResponse.json(
        { error: `Relationship '${type}' not defined.` },
        { status: 404 }
      );
    }

    console.error('Error fetching website object:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

async function getWebsiteObject(websiteId: string, type: string) {
  const baseUrl = process.env.API_BASE_URL || 'https://eclair.gg/api';
  const response = await fetch(`${baseUrl}/websites/${websiteId}/get_objects/${type}`, {
    headers: {
      'Accept': 'application/json',
      'Authorization': `Bearer ${process.env.API_TOKEN || ''}`,
    },
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new NotFoundError('Website not found');
    }
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

class RelationshipNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RelationshipNotFoundError';
  }
}