import { deleteMeiliSearch } from '@/lib/meili-search/meili-search'
import {
  AlignFeature,
  BlockquoteFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineCodeFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  StrikethroughFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

export const JobPost: CollectionConfig = {
  slug: 'jobPost',
  admin: {
    defaultColumns: ['id', 'profile', 'jobsTitle', 'gender', 'experience'],
  },
  fields: [
    {
      name: 'email',
      type: 'text',
      label: 'Your Email',
      admin: {
        placeholder: 'Enter email of Company,Consultant,Contractor,Trainer,Consultant',
      },
      required: true,
    },
    {
      name: 'profile',
      label: 'Profile',
      type: 'relationship',
      relationTo: 'profile',
      required: true,
      hasMany: false,
    },
    {
      name: 'jobsTitle',
      type: 'relationship',
      relationTo: 'jobTitle',
      label: 'Job Title',
      required: true,
      hasMany: false,
    },
    {
      name: 'category',
      label: 'Category',
      type: 'relationship',
      relationTo: 'jobCategory',
      hasMany: false,
      required: true,
    },
    {
      name: 'joblocation',
      type: 'relationship',
      relationTo: 'jobLocation',
      label: 'Job Location',
      hasMany: true,
    },
    {
      name: 'jobQualifications',
      label: 'Qualifications',
      type: 'relationship',
      relationTo: 'jobQualifications',
      hasMany: true,
    },
    {
      name: 'shortDescription',
      type: 'text',
      label: 'Short Description',
      required: true,
    },
    {
      name: 'jobDescription',
      label: 'Job Description',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            FixedToolbarFeature(),
            OrderedListFeature(),
            UnorderedListFeature(),
            StrikethroughFeature(),
            InlineCodeFeature(),
            ParagraphFeature(),
            AlignFeature(),
            LinkFeature(),
            BlockquoteFeature(),
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
          ]
        },
      }),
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
      required: true,
    },
    {
      name: 'jobSalaryRange',
      type: 'relationship',
      label: 'Enter Job salary range (if available)',
      relationTo: 'salaryRange',
      hasMany: false,
    },
    {
      name: 'quantity',
      type: 'number',
      label: 'Number of Positions',
    },
    {
      name: 'jobType',
      type: 'select',
      label: 'Job type',
      required: true,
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
      name: 'requiredAge',
      label: 'Required Age',
      type: 'text',
    },
    {
      name: 'gender',
      type: 'select',
      label: 'Preferred Candidate',
      options: [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
        { label: 'Other', value: 'other' },
      ],
      hasMany: true,
    },
    {
      name: 'additionalBenifits',
      label: 'Additional Benifits',
      type: 'text',
    },
    {
      name: 'noticePeriod',
      label: 'Notice Period',
      type: 'text',
    },
    {
      name: 'entityType',
      label: 'Entity Type',
      type: 'relationship',
      relationTo: 'entityType',
      hasMany: false,
    },
    {
      name: 'confirmation',
      type: 'checkbox',
      label: 'Confirmation',
      admin: {
        description: 'I confirm that the above information is true and correct',
      },
      required: true,
    },
    {
      name: 'agreement',
      type: 'checkbox',
      label: 'Agreement',
      admin: {
        description: 'I agree to abide by the Privacy & Legal Policy of the Bharatrojgar.info',
      },
      required: true,
    },
  ],
  hooks: {
    afterDelete: [
      async ({ doc }) => {
        await deleteMeiliSearch({ indexName: 'job', documentId: doc.id })
      },
    ],
  },
}
