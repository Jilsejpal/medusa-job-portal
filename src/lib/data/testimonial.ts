'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listTestimonials() {
  const payload = await getPayload({ config })

  const { docs: testimonials } = await payload.find({
    collection: 'testimonials',
    limit: 1000000,
  })

  return testimonials
}
