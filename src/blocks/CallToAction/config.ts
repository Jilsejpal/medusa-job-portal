import type { Block } from 'payload'

import {
  AlignFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '../../fields/linkGroup'
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from 'payload-lexical-typography'

export const CallToAction: Block = {
  slug: 'cta',
  interfaceName: 'CallToActionBlock',
  fields: [
    {
      name: 'select',
      type: 'select',
      options: [
        {
          label: 'Job types',
          value: 'job_types_section',
        },
        {
          label: 'How it works section',
          value: 'how_it_works_section',
        },
        {
          label: 'Latest Jobs',
          value: 'latest_jobs',
        },
        {
          label: 'Other section',
          value: 'other_section',
        },
      ],
    },
    {
      name: 'richText',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            AlignFeature(),
            TextSizeFeature(),
            TextColorFeature({
              colors: ['#FFFFFF', '#000000', '#FF0000', '#686868', '#333333'],
            }),
            HeadingFeature({
              enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
            }),
            TextFontFamilyFeature({
              fontFamilies: [
                {
                  value: 'Inter',
                  label: 'Inter',
                },
                {
                  value: 'Roboto_Mono',
                  label: 'Roboto_Mono',
                },
              ],
            }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: false,
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 2,
        name: 'buttonLink',
        admin: {
          condition: (_, { select }) => {
            return select === 'how_it_works_section' || select === 'job_types_section'
          },
        },
      },
    }),
    // job types
    {
      name: 'type',
      type: 'array',
      admin: {
        condition: (_, { select }) => {
          return select === 'job_types_section'
        },
      },
      required: true,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        linkGroup({
          overrides: {
            maxRows: 2,
            required: true,
          },
        }),
      ],
    },
    // how it works
    {
      name: 'steps',
      type: 'array',
      admin: {
        condition: (_, { select }) => {
          return select === 'how_it_works_section'
        },
      },
      fields: [
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'description',
          type: 'text',
        },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        condition: (_, { select }) => {
          return select === 'how_it_works_section'
        },
      },
    },
    // latest jobs
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'jobs',
      type: 'array',
      required: true,
      admin: {
        condition: (_, { select }) => {
          return select === 'latest_jobs'
        },
      },
      fields: [
        {
          name: 'companyLogo',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'jobTitle',
          type: 'text',
        },
        {
          name: 'employmentType',
          type: 'text',
        },
        linkGroup({
          appearances: ['default', 'outline'],
          overrides: {
            maxRows: 2,
            name: 'buttonLink',
          },
        }),
        {
          name: 'jobDescription',
          type: 'array',
          fields: [
            {
              name: 'title',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
  labels: {
    plural: 'Calls to Action',
    singular: 'Call to Action',
  },
}
