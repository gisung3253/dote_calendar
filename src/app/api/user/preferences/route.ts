import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServer } from '@/lib/supabase';

export async function PUT(request: NextRequest) {
  const supabase = await createSupabaseServer();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const preferences = await request.json();

    // Whitelist and map to DB columns
    const dbUpdate: Record<string, unknown> = {};
    const fieldMap: Record<string, string> = {
      phoneModel: 'phone_model',
      defaultStyle: 'default_style',
      showStudyHours: 'show_study_hours',
      backgroundUrl: 'background_url',
      goalStartDate: 'goal_start_date',
      goalDeadline: 'goal_deadline',
      goalTitle: 'goal_title',
      birthday: 'birthday',
    };

    for (const [key, dbCol] of Object.entries(fieldMap)) {
      if (key in preferences) {
        dbUpdate[dbCol] = preferences[key];
      }
    }
    dbUpdate.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('profiles')
      .update(dbUpdate)
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, preferences: data });
  } catch (error) {
    console.error('Preferences update error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
