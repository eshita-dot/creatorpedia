import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const { name, email, instagram_handle, youtube_channel, niche } = await req.json()

    if (!name?.trim() || !email?.trim() || !instagram_handle?.trim()) {
      return NextResponse.json({ error: 'Name, email, and Instagram handle are required' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const { error } = await sb.from('creator_waitlist').insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      instagram_handle: instagram_handle.trim().replace(/^@/, ''),
      youtube_channel: youtube_channel?.trim() || null,
      niche: niche?.trim() || null,
    })

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: 'This email is already on the waitlist' }, { status: 409 })
      }
      throw error
    }

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[onboard] error:', e)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
