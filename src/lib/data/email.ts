'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
export const sendPayloadEmail = async ({
  email,
  subject,
  html,
}: {
  email: string
  subject: string
  html: string
}) => {
  const payload = await getPayload({ config })
  return await payload.sendEmail({
    to: email,
    subject,
    html,
  })
}
