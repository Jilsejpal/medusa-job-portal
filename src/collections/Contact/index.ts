import type { CollectionConfig } from 'payload'

export const Contact: CollectionConfig = {
  slug: 'contact',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'contactEmail', type: 'email', label: 'Contact Email' },
        { name: 'website', type: 'text', label: 'Website' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'number', label: 'Phone' },
        { name: 'location', type: 'text', label: 'Location' },
      ],
    },
  ],
  timestamps: true,
}
