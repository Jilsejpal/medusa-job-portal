import type { CollectionConfig } from 'payload'

export const Experience: CollectionConfig = {
  slug: 'experience',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'experienceType',
          type: 'select',
          label: 'Experience Type',
          options: [
            { label: 'Full time', value: 'fullTime' },
            { label: 'Part time', value: 'partTime' },
            { label: 'Internship', value: 'internship' },
            { label: 'Remote', value: 'remote' },
            { label: 'Hybrid', value: 'hybrid' },
            { label: 'Work From Home', value: 'workFromHome' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'currentCompany',
          type: 'radio',
          label: 'is This Your Current Company',
          options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'company', type: 'text', label: 'Company' },
        {
          name: 'website',
          type: 'text',
          label: 'Website',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'jobsTitle',
          type: 'relationship',
          relationTo: 'jobTitle',
          label: 'Job Title',
          hasMany: false,
        },
        {
          name: 'location',
          type: 'text',
          label: 'Location',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'jobProfile',
          type: 'text',
          label: 'Job Profile',
        },
        { name: 'joinLeaveDate', type: 'text', label: 'Joining Date - Leaving Date' },
      ],
    },

    {
      name: 'skillsUsed',
      type: 'array',
      label: 'Skills Used',
      fields: [{ name: 'value', type: 'text', label: 'Skill' }],
    },
    {
      name: 'itSkillsKnowledge',
      type: 'array',
      label: 'IT Skills Knowledge',
      fields: [{ name: 'value', type: 'text', label: 'Skill' }],
    },

    {
      name: 'jobSalaryRange',
      type: 'relationship',
      label: 'Current / Last Salary Per Year (in Inr)',
      relationTo: 'salaryRange',
      hasMany: false,
    },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Summary',
    },
  ],

  timestamps: true,
}
