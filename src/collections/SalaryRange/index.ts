import type { CollectionConfig } from 'payload'

export const SalaryRange: CollectionConfig = {
  slug: 'salaryRange',
  admin: {
    useAsTitle: 'salary',
  },
  fields: [
    {
      name: 'salary',
      type: 'text',
      label: 'Salary',
    },
  ],
}
