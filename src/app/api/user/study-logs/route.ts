import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServer } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const supabase = await createSupabaseServer();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  let query = supabase.from('study_logs').select('date, hours').eq('user_id', user.id);
  if (from) query = query.gte('date', from);
  if (to) query = query.lte('date', to);

  const { data } = await query;

  const logs: Record<string, number> = {};
  if (data) {
    for (const log of data) {
      logs[log.date] = log.hours;
    }
  }

  return NextResponse.json({ logs });
}

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServer();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { date, hours } = await request.json();

    if (!date || hours === undefined) {
      return NextResponse.json({ error: 'Date and hours required' }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Invalid date format. Use YYYY-MM-DD' }, { status: 400 });
    }
    if (hours < 0 || hours > 24) {
      return NextResponse.json({ error: 'Hours must be between 0 and 24' }, { status: 400 });
    }

    const { error } = await supabase
      .from('study_logs')
      .upsert({ user_id: user.id, date, hours }, { onConflict: 'user_id,date' });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, log: { date, hours } });
  } catch (error) {
    console.error('Study log error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
