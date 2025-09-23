'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
export async function getCategoryById({ id }: { id: number }) {
  try {
    const payload = await getPayload({ config })

    const category = await payload.findByID({
      collection: 'jobCategory',
      id,
    })

    return { ...category, isError: false }
  } catch (error) {
    return { isError: true }
  }
}
