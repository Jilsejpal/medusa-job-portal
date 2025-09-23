import type { CollectionConfig } from 'payload'

export const Inquiry: CollectionConfig = {
  slug: 'inquiry',
  fields: [
    {
      name: 'inquiryEmail',
      type: 'email',
      label: 'Inquiry Email',
      required: true,
    },
    {
      name: 'inquiryName',
      type: 'text',
      label: 'Inquiry Name',
      required: true,
    },
    {
      name: 'inquiryPhone',
      type: 'number',
      label: 'Inquiry Phone',
    },
    {
      name: 'inquiryMessage',
      type: 'textarea',
      label: 'Inquiry Message',
      required: true,
    },
  ],
}
