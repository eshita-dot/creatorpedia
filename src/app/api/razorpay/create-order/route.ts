import { NextRequest, NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { cookies } from 'next/headers'
import crypto from 'crypto'

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

const DEVICE_COOKIE = 'crp_device'

export async function POST(req: NextRequest) {
  try {
    const { creatorId } = await req.json()

    const cookieStore = await cookies()
    if (!cookieStore.get(DEVICE_COOKIE)?.value) {
      cookieStore.set(DEVICE_COOKIE, crypto.randomBytes(32).toString('hex'), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 730,
        path: '/',
      })
    }

    const order = await razorpay.orders.create({
      amount: 49900, // ₹499 in paise
      currency: 'INR',
      receipt: `unlock_${creatorId}_${Date.now()}`.substring(0, 40),
      notes: { creatorId },
    })

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    })
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    console.error('[create-order] error:', msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
