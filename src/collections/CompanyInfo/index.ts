import type { CollectionConfig } from 'payload'

export const CompanyInfo: CollectionConfig = {
  slug: 'companyInfo',
  fields: [
    {
      name: 'noOfEmployees',
      type: 'number',
      label: 'No of Employees',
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
