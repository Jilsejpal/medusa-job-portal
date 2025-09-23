import type { CollectionConfig } from 'payload'

export const JobSeekerInfo: CollectionConfig = {
  slug: 'jobSeekerInfo',
  fields: [
    {
      name: 'lastCurrentJobTitle',
      type: 'relationship',
      relationTo: 'jobTitle',
      label: 'Last / Current Job Title',
      hasMany: false,
    },
    {
      name: 'lastCurrentJobCategory',
      label: 'Last / Current Job Category',
      type: 'relationship',
      relationTo: 'jobCategory',
      hasMany: false,
    },
    {
      name: 'experience',
      type: 'select',
      label: 'Experience',
      options: [
        {
          label: 'Fresher',
          value: 'fresher',
        },
        {
          label: '0-1 Years',
          value: '0-1',
        },
        {
          label: '0-2 Years',
          value: '0-2',
        },
        {
          label: '2-5 Years',
          value: '2-5',
        },
        {
          label: '5-7 Years',
          value: '5-7',
        },
        {
          label: '7-10 Years',
          value: '7-10',
        },
        {
          label: '10-12 Years',
          value: '10-12',
        },
        {
          label: '12-14 Years',
          value: '12-14',
        },
        {
          label: '14-18 Years',
          value: '14-18',
        },
        {
          label: '18 Years & Above',
          value: '18+',
        },
      ],
    },
    {
      name: 'jobQualifications',
      label: 'Qualifications',
      type: 'relationship',
      relationTo: 'jobQualifications',
      hasMany: true,
    },
    {
      name: 'additionalBenifits',
      label: 'Additional Benifits',
      type: 'text',
    },
    {
      name: 'gender',
      type: 'text',
      label: 'Gender',
      admin: {
        placeholder: 'Enter your gender (Male, Female, Other, Prefer not to say)',
      },
    },
    {
      name: 'socialStatus',
      label: 'Social Status',
      type: 'text',
    },
    {
      name: 'maritalStatus',
      label: 'Marital Status',
      type: 'text',
    },
    {
      name: 'dob',
      label: 'Date of Birth',
      type: 'text',
    },
    {
      name: 'age',
      label: 'Age (in Years)',
      type: 'number',
    },
    {
      name: 'noticePeriod',
      label: 'Notice Period',
      type: 'text',
    },
    {
      name: 'languages',
      type: 'array',
      label: 'Languages',
      labels: {
        singular: 'Language',
        plural: 'Languages',
      },
      fields: [
        {
          name: 'value',
          type: 'text',
        },
      ],
    },
    {
      name: 'jobType',
      type: 'select',
      label: 'Employment Looking For',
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
      name: 'prefferedLocation',
      label: 'Preffered Location',
      type: 'text',
    },
    {
      name: 'jobSalaryRange',
      type: 'relationship',
      label: 'Enter Preffered salary range',
      relationTo: 'salaryRange',
      hasMany: false,
    },
    {
      name: 'prefferedJobCategory',
      label: 'Preffered Job Category',
      type: 'relationship',
      relationTo: 'jobCategory',
      hasMany: false,
    },
    {
      name: 'comfortableShifts',
      type: 'text',
      label: 'Preffered Shifts',
      admin: {
        placeholder: 'Enter preferred shifts (Day, Night, Rotating)',
      },
    },
    {
      name: 'readyToWork',
      type: 'checkbox',
      label: 'Ready to Start Immediately',
      admin: {
        description: 'Check if you can start working immediately',
      },
    },
  ],
}
