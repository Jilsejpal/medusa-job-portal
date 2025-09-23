import type { CollectionConfig } from 'payload'

export const Newsletter: CollectionConfig = {
  slug: 'newsletter',
  fields: [
    {
      name: 'newsletterEmail',
      type: 'email',
      label: 'Email',
      required: true,
      unique: true,
    },
  ],
}
