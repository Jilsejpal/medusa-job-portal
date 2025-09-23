'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listIndustrySpecialization({ limit = 1000000 }: { limit?: number }) {
  const payload = await getPayload({ config })

  const { docs: industySpecializations } = await payload.find({
    collection: 'industySpecialization',
    limit,
  })
  return industySpecializations
}
