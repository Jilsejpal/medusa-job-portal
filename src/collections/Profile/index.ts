import { isAdminAccess, isAdminOrSelf } from '@/access'
import { deleteMeiliSearch } from '@/lib/meili-search/meili-search'
import {
  OrderedListFeature,
  UnorderedListFeature,
  AlignFeature,
  lexicalEditor,
  FixedToolbarFeature,
  StrikethroughFeature,
  InlineCodeFeature,
  ParagraphFeature,
  LinkFeature,
  BlockquoteFeature,
  HeadingFeature,
} from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

export const Profile: CollectionConfig = {
  access: {
    create: isAdminAccess,
    update: isAdminOrSelf,
    delete: isAdminAccess,
  },
  slug: 'profile',
  fields: [
    {
      name: 'email',
      type: 'relationship',
      relationTo: 'users',
      label: 'Email',
      required: true,
      unique: true,
    },
    {
      name: 'type',
      label: 'Type',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Company',
          value: 'company',
        },
        {
          label: 'Consultant / Freelancer',
          value: 'consultant-freelancer',
        },
        {
          label: 'Trainer',
          value: 'trainer',
        },
        {
          label: 'Contractor',
          value: 'contractor',
        },
        {
          label: 'Job Seeker',
          value: 'jobSeeker',
        },
        {
          label: 'Campus Placement',
          value: 'campus-placement',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'fullName',
          type: 'text',
          label: 'Full Name',
          required: true,
        },
        {
          name: 'slug',
          type: 'text',
          label: 'Slug',
          required: true,
          unique: true,
        },
      ],
    },
    {
      name: 'verified',
      label: 'Verified',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'companyName',
          type: 'text',
          label: 'Company Name',
        },
        {
          name: 'website',
          type: 'text',
          label: 'Website',
        },
      ],
    },
    {
      type: 'group',
      name: 'addressRegistered',
      label: 'Address Registered',
      fields: [
        {
          name: 'registeredAddress',
          type: 'text',
          label: 'Address',
        },
        {
          name: 'registeredCity',
          type: 'text',
          label: 'City',
        },
        {
          name: 'registeredState',
          type: 'text',
          label: 'State',
        },
        {
          name: 'registeredCountry',
          type: 'text',
          label: 'Country',
        },
      ],
    },
    {
      type: 'group',
      name: 'addressOperational',
      label: 'Address Operational',
      fields: [
        {
          name: 'operationalAddress',
          type: 'text',
          label: 'Address',
        },
        {
          name: 'operationalCity',
          type: 'text',
          label: 'City',
        },
        {
          name: 'operationalState',
          type: 'text',
          label: 'State',
        },
        {
          name: 'operationalCountry',
          type: 'text',
          label: 'Country',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          type: 'group',
          name: 'primaryContactPerson',
          label: 'Primary Contact Person',
          fields: [
            {
              name: 'primaryContactPersonEmail',
              type: 'email',
              label: 'Email',
            },
            {
              name: 'primaryContactPersonName',
              type: 'text',
              label: 'Name',
            },
            {
              name: 'primaryContactPersonMobile',
              type: 'number',
              label: 'Mobile Number',
            },
            {
              name: 'primaryContactPersonDesignation',
              type: 'text',
              label: 'Designation',
            },
          ],
        },
        {
          type: 'group',
          name: 'secondaryContactPerson',
          label: 'Secondary Contact Person',
          fields: [
            {
              name: 'secondaryContactPersonEmail',
              type: 'email',
              label: 'Email',
            },
            {
              name: 'secondaryContactPersonName',
              type: 'text',
              label: 'Name',
            },
            {
              name: 'secondaryContactPersonMobile',
              type: 'number',
              label: 'Mobile Number',
            },
            {
              name: 'secondaryContactPersonDesignation',
              type: 'text',
              label: 'Designation',
            },
          ],
        },
      ],
    },
    {
      name: 'industySpecialization',
      type: 'relationship',
      relationTo: 'industySpecialization',
      hasMany: true,
      label: 'Industry Specializations',
    },
    {
      name: 'areaOfExpertise',
      type: 'text',
      label: 'Area of Expertise',
    },
    {
      name: 'totalExperience',
      type: 'text',
      label: 'Total Experience',
    },
    {
      name: 'experienceDetail',
      type: 'textarea',
      label: 'Experience Details',
    },
    {
      name: 'keyClients',
      type: 'array',
      label: 'Key Clients',
      fields: [
        {
          name: 'value',
          type: 'text',
        },
      ],
    },
    {
      name: 'industriesServed',
      type: 'array',
      label: 'Industries Served',
      fields: [
        {
          name: 'value',
          type: 'text',
          label: 'Industry',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'nationality',
          type: 'text',
          label: 'Nationality',
        },
        {
          name: 'entityType',
          type: 'relationship',
          label: 'Entity Type',
          relationTo: 'entityType',
          hasMany: false,
        },
      ],
    },

    {
      name: 'profileImage',
      label: 'Avatar / Profile Image',
      type: 'upload',
      relationTo: 'media',
      hasMany: false,
    },
    {
      name: 'coverImage',
      label: 'Cover Image',
      type: 'upload',
      relationTo: 'media',
      hasMany: false,
    },
    {
      name: 'workImages',
      label: 'Work Images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'headline',
      type: 'textarea',
      label: 'Headline',
    },
    {
      name: 'contactDetails',
      type: 'relationship',
      relationTo: 'contact',
      hasMany: true,
      label: 'Contact Details',
    },
    {
      name: 'summary',
      label: 'Summary',
      type: 'richText',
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
      name: 'cv',
      type: 'upload',
      relationTo: 'media',
      label: 'CV / Resume',
      hasMany: false,
    },
    {
      name: 'socialProfiles',
      type: 'relationship',
      relationTo: 'socialmedia',
      hasMany: true,
      label: 'Social Media Profiles',
    },
    {
      name: 'projects',
      type: 'relationship',
      relationTo: 'project',
      hasMany: true,
      label: 'Projects',
    },
    {
      name: 'experience',
      type: 'relationship',
      relationTo: 'experience',
      hasMany: true,
      label: 'Experience',
    },
    {
      name: 'skills',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
      label: 'Skills',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'companyInfo',
          type: 'relationship',
          relationTo: 'companyInfo',
          hasMany: false,
          label: 'Company Info',
        },
        {
          name: 'consultantInfo-freelancerInfo',
          type: 'relationship',
          relationTo: 'consultantInfo-freelancerInfo',
          hasMany: false,
          label: 'Consultant Info / Freelancer Info',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'contractorInfo',
          type: 'relationship',
          relationTo: 'contractorInfo',
          hasMany: false,
          label: 'Contractor Info',
        },
        {
          name: 'trainerInfo',
          type: 'relationship',
          relationTo: 'trainerInfo',
          hasMany: false,
          label: 'Trainer Info',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'jobSeekerInfo',
          type: 'relationship',
          relationTo: 'jobSeekerInfo',
          hasMany: false,
          label: 'JobSeeker Info',
        },
        {
          name: 'campusPlacementInfo',
          type: 'relationship',
          relationTo: 'campusPlacementInfo',
          hasMany: false,
          label: 'Campus Placement',
        },
      ],
    },
    {
      type: 'group',
      name: 'certifications',
      label: 'Certifications',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'governmentCertificates',
              type: 'checkbox',
              label: 'Government Certificates',
            },
            {
              name: 'incorporationCertificate',
              type: 'checkbox',
              label: 'Incorporation Certificate',
            },
          ],
        },
        {
          name: 'incorporationDate',
          type: 'text',
          label: 'Incorporation Date',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'pan',
              type: 'checkbox',
              label: 'PAN',
            },
            {
              name: 'gst',
              type: 'checkbox',
              label: 'GST',
            },

            {
              name: 'msmeCertificates',
              type: 'checkbox',
              label: 'MSME Certificates',
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'tradeLicense',
              type: 'checkbox',
              label: 'Trade License',
            },
            {
              name: 'shopAndEstablishmentCertificate',
              type: 'checkbox',
              label: 'Shop and Establishment Certificate',
            },
            {
              name: 'selfAadharCard',
              type: 'checkbox',
              label: 'Self Aadhar Card',
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'udhyogAadharCard',
              type: 'checkbox',
              label: 'Udyog Aadhar Card',
            },
            {
              name: 'tdsExemptionCertificate',
              type: 'checkbox',
              label: 'TDS Exemption Certificate',
            },
            {
              name: 'insuranceCertificate',
              type: 'checkbox',
              label: 'Insurance Certificate',
            },
          ],
        },
      ],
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
        await deleteMeiliSearch({ indexName: 'profile', documentId: doc.id })
      },
      ({ doc, req }) => {
        req.payload.delete({
          collection: 'users',
          id: doc.email.id,
        })
      },
    ],
  },
  timestamps: true,
}
