import type { CollectionConfig } from 'payload'

export const JobTitle: CollectionConfig = {
  slug: 'jobTitle',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
  ],
}
