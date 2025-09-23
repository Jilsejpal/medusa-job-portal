'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listJobLocations({ limit = 100000000 }: { limit?: number }) {
  const payload = await getPayload({ config })

  const { docs: jobLocations } = await payload.find({
    collection: 'jobLocation',
    limit,
  })
  return jobLocations
}
