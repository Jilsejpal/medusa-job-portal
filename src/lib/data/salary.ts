'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listSalaryRange({ limit = 100000000 }: { limit?: number }) {
  const payload = await getPayload({ config })

  const { docs: salaryRange } = await payload.find({
    collection: 'salaryRange',
    limit,
  })
  return salaryRange
}
