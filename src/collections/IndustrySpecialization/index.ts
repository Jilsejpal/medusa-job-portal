import type { CollectionConfig } from 'payload'

export const IndustrySpecialization: CollectionConfig = {
  slug: 'industySpecialization',
  fields: [
    {
      name: 'specialization',
      type: 'text',
      label: 'Specialization',
    },
  ],
  timestamps: true,
}
