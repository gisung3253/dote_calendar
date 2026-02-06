import { createSupabaseServer } from './supabase';
import { UserPreferences } from './types';

export async function getUserProfile(userId: string) {
  const supabase = await createSupabaseServer();
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
  return data;
}

export async function getUserById(userId: string) {
  return getUserProfile(userId);
}

export async function updateUserPreferences(userId: string, preferences: Partial<UserPreferences>) {
  const supabase = await createSupabaseServer();
  // Map UserPreferences to DB columns
  const dbUpdate: Record<string, unknown> = {};
  if (preferences.phoneModel !== undefined) dbUpdate.phone_model = preferences.phoneModel;
  if (preferences.defaultStyle !== undefined) dbUpdate.default_style = preferences.defaultStyle;
  if (preferences.showStudyHours !== undefined) dbUpdate.show_study_hours = preferences.showStudyHours;
  if (preferences.backgroundUrl !== undefined) dbUpdate.background_url = preferences.backgroundUrl;
  if (preferences.goalStartDate !== undefined) dbUpdate.goal_start_date = preferences.goalStartDate;
  if (preferences.goalDeadline !== undefined) dbUpdate.goal_deadline = preferences.goalDeadline;
  if (preferences.goalTitle !== undefined) dbUpdate.goal_title = preferences.goalTitle;
  if (preferences.birthday !== undefined) dbUpdate.birthday = preferences.birthday;
  dbUpdate.updated_at = new Date().toISOString();

  const { data } = await supabase.from('profiles').update(dbUpdate).eq('id', userId).select().single();
  return data;
}

export async function addStudyLog(userId: string, date: string, hours: number) {
  const supabase = await createSupabaseServer();
  const { data } = await supabase
    .from('study_logs')
    .upsert({ user_id: userId, date, hours }, { onConflict: 'user_id,date' })
    .select()
    .single();
  return data;
}

export async function getStudyLogs(userId: string, from?: string, to?: string) {
  const supabase = await createSupabaseServer();
  let query = supabase.from('study_logs').select('date, hours').eq('user_id', userId);
  if (from) query = query.gte('date', from);
  if (to) query = query.lte('date', to);
  const { data } = await query;

  // Convert to Record<string, number>
  const result: Record<string, number> = {};
  if (data) {
    for (const log of data) {
      result[log.date] = log.hours;
    }
  }
  return result;
}
