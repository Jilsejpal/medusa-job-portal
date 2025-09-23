import { NextRequest, NextResponse } from 'next/server'
import { generateOTP, sendOTP } from '@/lib/otp'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Check if user exists
    const payload = await getPayload({ config })
    const user = await payload.find({
      collection: 'users',
      where: {
        email: { equals: email },
      },
      limit: 1,
    })

    if (!user.docs.length) {
      return NextResponse.json({ error: 'User not found with this email' }, { status: 404 })
    }

    // Generate and send OTP
    const otp = await generateOTP()
    const sent = await sendOTP(email, otp)

    if (!sent) {
      return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 })
    }

    return NextResponse.json({ message: 'OTP sent successfully' }, { status: 200 })
  } catch (error: any) {
    console.error('Error requesting OTP:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
