import { CollectionConfig } from 'payload'

export const JobApplication: CollectionConfig = {
  slug: 'jobApplication',
  fields: [
    {
      name: 'applicantEmail',
      type: 'email',
      label: 'Applicant Email',
      required: true,
    },
    {
      name: 'applicantProfile',
      type: 'relationship',
      relationTo: 'profile',
      required: true,
    },
    {
      name: 'appliedJob',
      type: 'relationship',
      relationTo: 'jobPost',
      required: true,
      label: 'Applied Job',
    },
  ],
}
