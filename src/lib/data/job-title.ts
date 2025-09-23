'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listJobTitles({ limit = 100000000 }: { limit?: number }) {
  const payload = await getPayload({ config })

  const { docs: jobTitles } = await payload.find({
    collection: 'jobTitle',
    limit,
  })
  return jobTitles
}
