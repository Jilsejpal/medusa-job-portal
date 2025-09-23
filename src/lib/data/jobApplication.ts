'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { sendPayloadEmail } from './email'
import { JobApplicationEmailTemplate } from '../email-templates/JobApplicationEmailTemplate'
import { JobPostType } from '../type'
import { revalidatePath } from 'next/cache'

export async function hasEmailAppliedJob({
  applicantEmail,
  appliedJob,
}: {
  applicantEmail: string
  appliedJob: number | string
}) {
  try {
    const payload = await getPayload({ config })
    const { docs: appliedJobs } = await payload.find({
      collection: 'jobApplication',
      where: {
        applicantEmail: { equals: applicantEmail },
        appliedJob: { equals: appliedJob },
      },
      limit: 1,
    })
    return { appliedJobs, isError: false }
  } catch (error: any) {
    console.error('Failed to find jobs application:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

export const postJobApplication = async ({ data }: { data: any }) => {
  try {
    const payload = await getPayload({ config })
    const { appliedJobs, isError, message } = await hasEmailAppliedJob({
      applicantEmail: data.applicantEmail,
      appliedJob: data.appliedJob,
    })

    if (isError || (appliedJobs && appliedJobs?.length > 0)) {
      throw new Error(isError ? message : 'You have already applied to this job with this email')
    }
    const jobApplication = await payload.create({
      collection: 'jobApplication',
      data,
    })

    if (jobApplication?.applicantEmail) {
      await sendJobEmail({
        recipient: jobApplication?.applicantEmail,
        subject: 'Job Application',
        jobApplication,
        recipientType: 'applicant',
      })
    }
    if ((jobApplication?.appliedJob as JobPostType)?.email) {
      await sendJobEmail({
        recipient: (jobApplication?.appliedJob as JobPostType)?.email,
        subject: 'New Job Application',
        jobApplication,
        recipientType: 'recruiter',
      })
    }
    revalidatePath(`/jobs/${data.appliedJob}`)
    return { jobApplication, isError: false }
  } catch (error: any) {
    console.error('Failed to post job application:', error)
    return {
      isError: true,
      message: error.message,
    }
  }
}

async function sendJobEmail({
  recipient,
  subject,
  jobApplication,
  recipientType,
}: {
  recipient?: string
  subject: string
  jobApplication: any
  recipientType: 'applicant' | 'recruiter'
}) {
  if (!recipient) {
    console.warn(`Email not sent. Missing recipient for ${recipientType}.`)
    return
  }

  console.log(`Sending email to ${recipientType}: ${recipient}`)

  try {
    const emailResponse = await sendPayloadEmail({
      email: recipient,
      subject,
      html: JobApplicationEmailTemplate({
        data: jobApplication,
        recipientType,
      }),
    })
    console.log(`Email sent successfully to ${recipientType}:`, emailResponse)
  } catch (error) {
    console.error(`Failed to send email to ${recipientType}:`, error)
  }
}

export async function getAppliedJob({
  where,
  limit = 10000000000,
}: {
  where?: any
  limit?: number
}) {
  try {
    const payload = await getPayload({ config })

    const { docs: jobApplied } = await payload.find({
      collection: 'jobApplication',
      where,
      limit,
    })
    return { isError: false, jobApplied }
  } catch (error: any) {
    return {
      isError: true,
      jobApplied: [],
      message: 'Failed to get Applied Jobs',
    }
  }
}
