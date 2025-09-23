'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listJobCategories({
  limit = 100000000000000,
  page = 1,
}: {
  limit?: number
  page?: number
}) {
  try {
    const payload = await getPayload({ config })

    const { docs: jobCategories, totalPages } = await payload.find({
      collection: 'jobCategory',
      limit,
      page,
    })
    return { isError: false, jobCategories, totalPages }
  } catch (error: any) {
    return {
      isError: true,
      jobCategories: [],
      totalPages: 0,
    }
  }
}
