import type { CollectionConfig } from 'payload'

export const SocilaMedia: CollectionConfig = {
  slug: 'socialmedia',

  fields: [
    {
      type: 'row',
      fields: [
        { name: 'network', type: 'text', label: 'Network', admin: { placeholder: 'GitHub' } },
        {
          name: 'username',
          type: 'text',
          label: 'Username',
          admin: { placeholder: 'john.doe' },
        },
      ],
    },
    {
      name: 'website',
      type: 'text',
      label: 'Website',
      admin: {
        placeholder: 'https://github.com/johndoe',
      },
    },
  ],

  timestamps: true,
}
