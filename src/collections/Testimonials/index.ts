import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
        },
        {
          name: 'designation',
          type: 'text',
          label: 'Designation',
          required: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'rating',
          type: 'number',
          label: 'Rating',
          required: true,
          max: 5,
          defaultValue: 3,
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Image',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'review',
      type: 'textarea',
      label: 'Review',
      required: true,
    },
  ],
}
