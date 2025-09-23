import type { CollectionConfig } from 'payload'

export const Qualifications: CollectionConfig = {
  slug: 'jobQualifications',
  admin: {
    useAsTitle: 'qualification',
  },
  fields: [
    {
      name: 'qualification',
      type: 'text',
      label: 'qualification',
      required: true,
    },
  ],
}
