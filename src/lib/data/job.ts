'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { postMeiliSearch } from '../meili-search/meili-search'
export async function submitJobPost({
  formatedData,
  profileId: profileIdFromProps,
}: {
  formatedData: any
  profileId?: number
}) {
  const payload = await getPayload({ config })
  try {
    console.log('====================================')
    console.log('formatedData', formatedData)
    console.log('====================================')

    const jobPostData = {
      ...formatedData,
      profile: profileIdFromProps,
    }
    console.log('====================================')
    console.log('jobPostData', jobPostData)
    console.log('====================================')
    const jobPost = await payload.create({
      collection: 'jobPost',
      data: jobPostData,
    })

    if (jobPost) {
      await postMeiliSearch({ indexName: 'job', document: jobPost })
    }
    return { jobPost, isError: false }
  } catch (error: any) {
    console.error('Error creating job post:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export async function editJobPost({
  formatedData,
  profileId: profileIdFromProps,
  JobId,
}: {
  formatedData: any
  profileId?: number
  JobId: number
}) {
  const payload = await getPayload({ config })
  try {
    console.log('====================================')
    console.log('formatedData', formatedData)
    console.log('====================================')

    const jobEditData = {
      ...formatedData,
      profile: profileIdFromProps,
    }
    console.log('====================================')
    console.log('jobEditData', jobEditData)
    console.log('====================================')
    const jobEdit = await payload.update({
      collection: 'jobPost',
      id: JobId,
      data: jobEditData,
    })

    if (jobEdit) {
      await postMeiliSearch({ indexName: 'job', document: jobEdit })
    }

    return { jobEdit, isError: false }
  } catch (error: any) {
    console.error('Error editing job post:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export async function listJobPosts({
  where,
  limit = 10,
  page = 1,
}: {
  where?: any
  limit?: number
  page?: number
}) {
  try {
    const payload = await getPayload({ config })

    const { docs: jobPosts, totalPages } = await payload.find({
      collection: 'jobPost',
      limit,
      where,
      page,
    })

    return { isError: false, jobPosts, totalPages }
  } catch (error: any) {
    return {
      isError: true,
      jobPosts: [],
      totalPages: 0,
    }
  }
}

export async function getJobPostById({ id }: { id: string }) {
  try {
    const payload = await getPayload({ config })
    const job = await payload.findByID({
      collection: 'jobPost',
      id,
    })

    return { isError: false, job }
  } catch (error: any) {
    return {
      isError: true,
      job: null,
      message: error.message,
    }
  }
}
