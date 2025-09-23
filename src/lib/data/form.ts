'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export const getForm = async ({ title }: { title: string }) => {
  const payload = await getPayload({ config })
  const { docs: form } = await payload.find({
    collection: 'forms',
    where: {
      title: {
        equals: title,
      },
    },
  })
  return form[0]
}
