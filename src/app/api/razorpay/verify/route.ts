import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const DEVICE_COOKIE = 'crp_device'

export async function POST(req: NextRequest) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, creatorId, email } =
    await req.json()

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex')

  if (expectedSignature !== razorpay_signature) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const cookieStore = await cookies()
  const deviceToken = cookieStore.get(DEVICE_COOKIE)?.value
  const normalizedEmail = email?.trim().toLowerCase() || null

  if (deviceToken) {
    const { error } = await sb.from('creator_unlocks').insert({
      device_token: deviceToken,
      creator_id: creatorId,
      razorpay_order_id,
      razorpay_payment_id,
      email: normalizedEmail,
    })
    if (error) console.error('[razorpay/verify] DB insert:', error)
  }

  if (normalizedEmail) {
    cookieStore.set('crp_email', normalizedEmail, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 730,
      path: '/',
    })
  }

  cookieStore.set(`unlocked_${creatorId}`, '1', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
  })

  return NextResponse.json({ ok: true })
}
