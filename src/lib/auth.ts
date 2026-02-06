import { createSupabaseServer } from './supabase';
import { NextRequest } from 'next/server';
import { createHmac } from 'crypto';

// Use a dedicated secret, or fall back to a server-only key (never a NEXT_PUBLIC_ key)
const TOKEN_SECRET = process.env.DOTE_TOKEN_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || (() => {
  console.warn('WARNING: No DOTE_TOKEN_SECRET or SUPABASE_SERVICE_ROLE_KEY set. Image token signing is insecure.');
  return 'insecure-dev-only-secret-change-me';
})();

/** Generate a signed token for a user ID */
export function generateImageToken(userId: string): string {
  const sig = createHmac('sha256', TOKEN_SECRET).update(userId).digest('hex').slice(0, 16);
  return `${userId}.${sig}`;
}

/** Verify a signed token, returns user ID or null */
function verifyImageToken(token: string): string | null {
  const dotIdx = token.lastIndexOf('.');
  if (dotIdx === -1) return null;
  const userId = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expected = createHmac('sha256', TOKEN_SECRET).update(userId).digest('hex').slice(0, 16);
  if (sig !== expected) return null;
  return userId;
}

export async function getAuthUser(request: NextRequest) {
  // Check for token param (for automation/image generation URLs)
  const urlToken = new URL(request.url).searchParams.get('token');
  if (urlToken) {
    const userId = verifyImageToken(urlToken);
    if (!userId) return null;

    const supabase = await createSupabaseServer();
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (profile) {
      return { ...profile, id: profile.id, email: profile.email };
    }
    return null;
  }

  // Session-based auth via Supabase cookies
  const supabase = await createSupabaseServer();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;

  // Get profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile ? { ...profile, email: user.email } : null;
}
