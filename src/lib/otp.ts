'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { sendPayloadEmail } from './data/email'
import { cookies as nextCookies } from 'next/headers'
import crypto from 'crypto'
import { OtpEmailTemplate } from './email-templates/otpEmailTemplate'

const hashOTP = async (otp: string, saltBuf: Buffer): Promise<string> => {
  const hash = crypto.scryptSync(otp, saltBuf, 32)
  return hash.toString('base64')
}

// Generate a random 6-digit OTP
export const generateOTP = async (): Promise<string> => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Send OTP to email
export const sendOTP = async (email: string, otp: string): Promise<boolean> => {
  try {
    const payload = await getPayload({ config })
    // Create OTP record in database (salted hash)
    const salt = crypto.randomBytes(16)
    const otpHash = await hashOTP(otp, salt)

    await payload.create({
      collection: 'otp',
      data: {
        email,
        otpHash,
        salt: salt.toString('base64'),
        expiresAt: new Date(
          Date.now() + Number(process.env.OTP_EXPIRY_MINUTES) * 60 * 1000,
        ).toISOString(),
        isUsed: false,
      },
    })

    await sendPayloadEmail({
      email,
      subject: 'Your Login OTP',
      html: OtpEmailTemplate({ email, otp }),
    })

    return true
  } catch (error) {
    console.error('Error sending OTP:', error)
    return false
  }
}

// Validate OTP
export const validateOTP = async (
  email: string,
  otp: string,
): Promise<{ valid: boolean; user?: any; message?: string }> => {
  try {
    const payload = await getPayload({ config })

    // Find candidate OTPs for this email (cannot query by hash)
    const otpRecord = await payload.find({
      collection: 'otp',
      where: {
        and: [
          { email: { equals: email } },
          { isUsed: { equals: false } },
          { expiresAt: { greater_than: new Date().toISOString() } },
        ],
      },
      limit: 10,
    })

    const now = new Date()
    const matching = otpRecord.docs.find(async (doc: any) => {
      const saltB64 = String(doc.salt)
      const otpHashStored = String(doc.otpHash)
      const exp = new Date(String(doc.expiresAt))
      if (exp <= now) return false

      const saltBuf = Buffer.from(saltB64, 'base64')
      const candidate = Buffer.from(await hashOTP(otp, saltBuf), 'base64')
      const stored = Buffer.from(otpHashStored, 'base64')
      return candidate.length === stored.length && crypto.timingSafeEqual(candidate, stored)
    })

    if (!matching) {
      return { valid: false, message: 'Invalid or expired OTP' }
    }

    // Find user by email
    const user = await payload.find({
      collection: 'users',
      where: { email: { equals: email } },
      limit: 1,
    })

    if (!user.docs.length) {
      return { valid: false, message: 'User not found' }
    }

    // Mark OTP as used
    await payload.update({
      collection: 'otp',
      id: matching.id as any,
      data: { isUsed: true },
    })

    return { valid: true, user: user.docs[0] }
  } catch (error) {
    console.error('Error validating OTP:', error)
    return { valid: false, message: 'Error validating OTP' }
  }
}

// Clean up expired OTPs (run this periodically)
export const cleanupExpiredOTPs = async (): Promise<void> => {
  try {
    const payload = await getPayload({ config })

    const expiredOTPs = await payload.find({
      collection: 'otp',
      where: {
        or: [{ expiresAt: { less_than: new Date().toISOString() } }, { isUsed: { equals: true } }],
      },
    })

    for (const otp of expiredOTPs.docs) {
      await payload.delete({ collection: 'otp', id: otp.id })
    }
  } catch (error) {
    console.error('Error cleaning up expired OTPs:', error)
  }
}

export const requestOtp = async ({ email }: { email: string }) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/auth/request-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    const otpResponse = await response.json()
    if (!response.ok) {
      throw new Error(otpResponse?.error)
    }

    return { isError: false, otpResponse }
  } catch (error: any) {
    console.error('error in request otp api', error)
    return {
      isError: true,
      message: error.message || 'Failed to send OTP. Please try again.',
    }
  }
}

export const verifyOtp = async ({ email, otp }: { email: string; otp: string }) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp }),
    })
    const verficationResponse = await response.json()
    if (!response.ok) {
      throw new Error(verficationResponse?.error)
    }

    if (verficationResponse?.token && !verficationResponse?.error) {
      const cookies = await nextCookies()
      cookies.set({
        name: 'payload-token',
        value: verficationResponse?.token,
      })
    }

    return { isError: false, verficationResponse }
  } catch (error: any) {
    console.error('error in verify otp api', error)
    return {
      isError: true,
      message: error.message || 'Failed to verify OTP. Please try again.',
    }
  }
}
