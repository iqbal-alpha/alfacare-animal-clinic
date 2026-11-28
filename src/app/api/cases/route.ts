import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabaseServer';
import { CASE_STUDIES } from '@/data/mockData';
import { CaseStudyItem } from '@/types';

interface SupabaseCaseStudyRow {
  id: string;
  slug: string;
  category: 'emergency' | 'dermatology' | 'dental' | 'inpatient';
  species: 'CAT' | 'DOG';
  pet_name: string;
  breed: string | null;
  age: string | null;
  before_image_url: string;
  after_image_url: string;
  veterinarian_name: string;
  veterinarian_title: string | null;
  recovery_duration_id: string;
  recovery_duration_en: string;
  title_id: string;
  title_en: string;
  clinical_summary_id: string;
  clinical_summary_en: string;
  owner_name: string;
  review_quote_id: string;
  review_quote_en: string;
  rating: number;
}

const LEGACY_MISMATCHED_IMAGES: Record<string, string> = {
  'photo-1543466835-00a7907e9de1': '/cases/kopi-after.jpg',
  'photo-1533738363-b7f9aef128ce': '/cases/cleo-before.jpg',
  'photo-1518791841217-8f162f1e1131': '/cases/cleo-after.jpg',
  'photo-1537151625747-768eb6cf92b2': '/cases/max-after.jpg',
};

function normalizeCaseImageUrl(url: string): string {
  for (const [legacyId, replacement] of Object.entries(LEGACY_MISMATCHED_IMAGES)) {
    if (url.includes(legacyId)) return replacement;
  }
  return url;
}

export async function GET() {
  try {
    const supabase = getSupabaseServerClient();

    if (!supabase) {
      return NextResponse.json({
        success: true,
        source: 'mock',
        data: CASE_STUDIES,
      });
    }

    const { data, error } = await supabase
      .from('case_studies')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      if (error) {
        console.warn('[Supabase Cases Query Warning]', error.message);
      }
      return NextResponse.json({
        success: true,
        source: 'mock_fallback',
        data: CASE_STUDIES,
      });
    }

    const formattedCases: CaseStudyItem[] = (data as SupabaseCaseStudyRow[]).map((row) => ({
      id: row.id,
      slug: row.slug,
      category: row.category,
      species: row.species,
      petName: row.pet_name,
      breed: row.breed || '',
      age: row.age || '',
      beforeImageUrl: normalizeCaseImageUrl(row.before_image_url),
      afterImageUrl: normalizeCaseImageUrl(row.after_image_url),
      veterinarianName: row.veterinarian_name,
      veterinarianTitle: row.veterinarian_title || 'Spesialis Medis AlfaCare',
      recoveryDuration: {
        id: row.recovery_duration_id,
        en: row.recovery_duration_en,
      },
      title: {
        id: row.title_id,
        en: row.title_en,
      },
      clinicalSummary: {
        id: row.clinical_summary_id,
        en: row.clinical_summary_en,
      },
      ownerName: row.owner_name,
      ownerReviewQuote: {
        id: row.review_quote_id,
        en: row.review_quote_en,
      },
      rating: row.rating || 5,
    }));

    return NextResponse.json({
      success: true,
      source: 'supabase',
      data: formattedCases,
    });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[API Route Cases Error]', errMsg);
    return NextResponse.json({
      success: true,
      source: 'mock_fallback_on_error',
      data: CASE_STUDIES,
    });
  }
}
