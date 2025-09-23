'use server'
import { CollectionSlug, getPayload } from 'payload'
import config from '@payload-config'

export const getTableData = async ({
  slug,
  where,
  limit = 10,
}: {
  slug: string
  where?: any
  limit?: number
}) => {
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: slug as CollectionSlug,
    where,
    limit,
  })

  return docs
}
