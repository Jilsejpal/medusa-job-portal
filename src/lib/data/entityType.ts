'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function listEntityTypes() {
  const payload = await getPayload({ config })

  const { docs: entityTypes } = await payload.find({
    collection: 'entityType',
    limit: 1000000,
  })

  return entityTypes
}
