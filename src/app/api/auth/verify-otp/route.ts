import { NextRequest, NextResponse } from 'next/server'
import { validateOTP } from '@/lib/otp'
import { jwtSign } from 'payload'
import { getPayload } from 'payload'
import config from '@payload-config'
import { cookies as nextCookies } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const payload = await getPayload({ config })
    const { email, otp } = await request.json()

    if (!email || !otp) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 })
    }

    // First, validate OTP (optional: skip if you trust the strategy alone)
    const result = await validateOTP(email, otp)
    if (!result.valid) {
      return NextResponse.json({ error: result.message || 'Invalid OTP' }, { status: 400 })
    }

    const fieldsToSign = {
      id: result?.user?.id,
      collection: 'users',
      email,
    }
    const { exp, token } = await jwtSign({
      fieldsToSign,
      secret: payload.secret,
      tokenExpiration: Number(process.env.OTP_TOKEN_EXPIRY_MINUTES) * 60,
    })

    return NextResponse.json({ user: result?.user, token })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
