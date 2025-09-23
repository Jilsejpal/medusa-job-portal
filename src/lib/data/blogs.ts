'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listBlogs() {
  const payload = await getPayload({ config })

  const { docs: blogs } = await payload.find({
    collection: 'blogs',
    limit: 1000000,
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  return blogs
}
