import type { CollectionConfig } from 'payload'

export const JobCategory: CollectionConfig = {
  slug: 'jobCategory',
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Category Name',
    },
    {
      name: 'categoryImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Category Logo',
      hasMany: false,
    },
  ],

  timestamps: true,
}
