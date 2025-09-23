'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function postNewsletter({ formData }: { formData: any }) {
  const payload = await getPayload({ config })

  const dataObject = formData.reduce((acc: any, item: any) => {
    acc[item.field] = item.value
    return acc
  }, {})

  try {
    const createdNewsletter = await payload.create({
      collection: 'newsletter',
      data: dataObject,
    })

    return { createdNewsletter, isError: false }
  } catch (error: any) {
    if (error.message === 'The following field is invalid: newsletterEmail')
      return {
        isError: true,
        message: 'This email is already subscribed. Thanks for staying connected!',
      }
    return {
      isError: true,
      message: error.message,
    }
  }
}
