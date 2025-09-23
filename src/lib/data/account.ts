'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { cookies as nextCookies } from 'next/headers'
import { headers as nextHeaders } from 'next/headers'
import { redirect } from 'next/navigation'
import { sendPayloadEmail } from './email'
import { ResetPasswordEmailTemplate } from '../email-templates/resetPasswordEmailTemplate'

export const login = async ({ email, password }: { email: string; password: string }) => {
  try {
    const payload = await getPayload({ config })
    const loginResult = await payload.login({
      collection: 'users',
      data: {
        email,
        password,
      },
    })

    if (loginResult) {
      const token = loginResult?.token
      const cookies = await nextCookies()
      if (token) {
        cookies.set({
          name: 'payload-token',
          value: token,
        })
      }
    }

    return { loginResult, isError: false }
  } catch (error: any) {
    console.error('Error in Login:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export const getToken = async () => {
  const cookies = await nextCookies()
  const token = cookies.get('payload-token')?.value

  return token || null
}

export const logout = async () => {
  const cookies = await nextCookies()
  cookies.delete('payload-token')
  redirect('/')
}

export const forgotPassword = async ({ email }: { email: string }) => {
  try {
    const payload = await getPayload({ config })
    const token = await payload.forgotPassword({
      collection: 'users',
      data: {
        email,
      },
    })

    if (email && token) {
      console.log(`sending reset password token to: ${email}`)
      const emailResponse = await sendPayloadEmail({
        email,
        subject: 'Reset Password',
        html: ResetPasswordEmailTemplate({
          email,
          token,
        }),
      })
      console.log('Email sent successfully:', emailResponse)
    } else {
      console.warn('Email not sent. Missing data.')
    }
    return { token, isError: false }
  } catch (error: any) {
    console.error('Error generating reset password token:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export const resetPassword = async ({ password, token }: { password: string; token: string }) => {
  try {
    const payload = await getPayload({ config })

    const resetPasswordResult = await payload.resetPassword({
      collection: 'users',
      overrideAccess: true,
      data: {
        password,
        token,
      },
    })

    return {
      resetPasswordResult,
      isError: false,
      message: 'Password reset successful',
    }
  } catch (error: any) {
    console.error('Error in Change Password:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export const getUserFromToken = async () => {
  try {
    const payload = await getPayload({ config })
    const token = await getToken()
    if (!token) {
      return { isError: true, message: 'Token not Found' }
    }
    const headers = await nextHeaders()
    const { user } = await payload.auth({
      headers,
    })
    return { user, isError: false }
  } catch (error: any) {
    console.error('Error fetching user from token:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export const changeUserPassword = async ({ password }: { password: string }) => {
  try {
    const payload = await getPayload({ config })

    const { user } = await getUserFromToken()

    const { docs: updatedUser } = await payload.update({
      collection: 'users',
      data: {
        ...user,
        password,
      },
      where: {
        id: {
          equals: user?.id,
        },
      },
    })
    return { updatedUser, isError: false }
  } catch (error: any) {
    console.error('Error changing user password:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}
