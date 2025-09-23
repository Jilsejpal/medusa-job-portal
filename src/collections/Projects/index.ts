import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'project',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', label: 'Name' },
        { name: 'description', type: 'text', label: 'Description' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'dateRange', type: 'text', label: 'Date or Date range' },
        {
          name: 'location',
          type: 'text',
          label: 'Location',
        },
      ],
    },
    {
      name: 'website',
      type: 'text',
      label: 'Website',
    },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Summary',
    },
    {
      name: 'keywords',
      type: 'array',
      labels: {
        singular: 'keyword',
        plural: 'Keywords',
      },
      fields: [{ name: 'value', type: 'text', label: 'Keyword' }],
    },
  ],
  timestamps: true,
}
