import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  const { email, creatorId } = await req.json()
  if (!email?.trim() || !creatorId) {
    return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 })
  }

  const normalizedEmail = email.trim().toLowerCase()

  const { data } = await sb
    .from('creator_unlocks')
    .select('id')
    .eq('email', normalizedEmail)
    .eq('creator_id', creatorId)
    .maybeSingle()

  if (!data) {
    return NextResponse.json({ ok: false, error: 'No purchase found for this email.' })
  }

  const cookieStore = await cookies()
  cookieStore.set('crp_email', normalizedEmail, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 730,
    path: '/',
  })

  return NextResponse.json({ ok: true })
}
