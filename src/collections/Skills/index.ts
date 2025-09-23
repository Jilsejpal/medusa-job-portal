import type { CollectionConfig } from 'payload'

export const Skills: CollectionConfig = {
  slug: 'skills',

  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', label: 'Name' },
        { name: 'url', type: 'text', label: 'Url' },
      ],
    },
    { name: 'skillImage', type: 'upload', relationTo: 'media', label: 'Logo', hasMany: false },
  ],

  timestamps: true,
}
