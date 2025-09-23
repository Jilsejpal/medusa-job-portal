import type { CollectionConfig } from 'payload'

export const ContractorInfo: CollectionConfig = {
  slug: 'contractorInfo',
  fields: [
    {
      name: 'industryType',
      type: 'text',
      label: 'Industry Type',
      admin: {
        placeholder: 'Enter industry. (Construction, IT, Logistics, Healthcare, etc.)',
      },
    },
    {
      name: 'services',
      type: 'text',
      label: 'Services',
      admin: {
        placeholder: 'Enter your services. (Web Development, Mobile Development, etc.)',
      },
    },
    {
      name: 'licenseImage',
      type: 'upload',
      label: 'License / Certificates',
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

    {
      type: 'row',
      fields: [
        {
          name: 'epfEsicPtRegistrations',
          type: 'checkbox',
          label: 'EPF, ESIC, PT Registrations',
        },
        {
          name: 'labourLicense',
          type: 'checkbox',
          label: 'Labour License',
        },
        {
          name: 'safetyComplianceCertificates',
          type: 'checkbox',
          label: 'Safety Compliance Certificates (for high-risk industries)',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'labourTaxComplianceDeclaration',
          type: 'checkbox',
          label: 'Declaration of Compliance with Labour Laws and Tax Laws',
        },
        {
          name: 'noChildLabourMinimumWageDeclaration',
          type: 'checkbox',
          label: 'No Child Labour / Minimum Wages Compliance Declaration',
        },
      ],
    },
  ],
}
