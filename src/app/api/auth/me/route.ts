import { NextResponse } from 'next/server';
import { createSupabaseServer } from '@/lib/supabase';
import { generateImageToken } from '@/lib/auth';

export async function GET() {
  const supabase = await createSupabaseServer();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  // Get profile with preferences
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  // Map DB columns to frontend format
  const preferences = {
    phoneModel: profile.phone_model,
    defaultStyle: profile.default_style,
    showStudyHours: profile.show_study_hours,
    backgroundUrl: profile.background_url,
    goalStartDate: profile.goal_start_date,
    goalDeadline: profile.goal_deadline,
    goalTitle: profile.goal_title,
    birthday: profile.birthday,
  };

  return NextResponse.json({
    user: { id: user.id, email: user.email, preferences },
    imageToken: generateImageToken(user.id),
  });
}
