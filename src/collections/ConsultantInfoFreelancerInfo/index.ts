import type { CollectionConfig } from 'payload'

export const ConsultantInfoFreelancerInfo: CollectionConfig = {
  slug: 'consultantInfo-freelancerInfo',
  fields: [
    {
      name: 'expertise',
      type: 'array',
      label: 'Expertise',
      labels: {
        singular: 'Area of Expertise',
        plural: 'Areas of Expertise',
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          admin: {
            placeholder: 'e.g. Marketing, IT Strategy, Data Analysis',
          },
        },
      ],
    },
    {
      name: 'licenseImage',
      label: 'License / Certificates',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'rate',
      type: 'text',
      label: 'Rate',
      admin: {
        placeholder: 'Enter your rate. ($20/hour)',
      },
    },
    {
      name: 'availability',
      type: 'text',
      label: 'Availability',
      admin: {
        placeholder: 'Enter your availability. (Full-time, Part-time, etc.)',
      },
    },
  ],
}
