import type { CollectionConfig } from 'payload'

export const jobLocation: CollectionConfig = {
  slug: 'jobLocation',
  admin: {
    useAsTitle: 'jobsLocation',
  },
  fields: [
    {
      name: 'jobsLocation',
      type: 'text',
      label: 'Location',
    },
  ],
}
