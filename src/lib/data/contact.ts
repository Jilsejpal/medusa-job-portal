'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function postInquiryData({ formData }: { formData: any }) {
  const payload = await getPayload({ config })

  const dataObject = formData.reduce((acc: any, item: any) => {
    acc[item.field] = item.value
    return acc
  }, {})

  const createdInquiry = await payload.create({
    collection: 'inquiry',
    data: dataObject,
  })

  return createdInquiry
}
