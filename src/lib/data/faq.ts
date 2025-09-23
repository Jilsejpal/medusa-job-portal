'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listFaqs() {
  const payload = await getPayload({ config })

  const { docs: faqs } = await payload.find({
    collection: 'faqs',
    limit: 1000000,
  })

  return faqs
}
