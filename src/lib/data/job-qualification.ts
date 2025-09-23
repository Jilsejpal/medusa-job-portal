'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listJobQualifications({ limit = 100000000 }: { limit?: number }) {
  const payload = await getPayload({ config })

  const { docs: jobQualifications } = await payload.find({
    collection: 'jobQualifications',
    limit,
  })
  return jobQualifications
}
