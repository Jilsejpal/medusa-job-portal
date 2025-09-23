import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import type { Field, Block } from 'payload'

const relationTables = [
  { value: 'contact', label: 'Contact Table Relation' },
  { value: 'socialmedia', label: 'Social Media Table Relation' },
  { value: 'project', label: 'Projects Table Relation' },
  {
    value: 'experience',
    label: 'Job Experience | Experience Table Relation | Job Seeker Work Experience',
  },
  { value: 'skills', label: 'Skills Table Relation | Job Skills' },
  { value: 'industySpecialization', label: 'Industry Specialization Table Relation' },

  { value: 'companyInfo', label: 'companyInfo Table Relation' },
  { value: 'consultantInfo-freelancerInfo', label: 'ConsultantInfo/FreelancerInfo Table Relation' },
  { value: 'contractorInfo', label: 'contractorInfo Table Relation' },
  { value: 'jobSeekerInfo', label: 'jobSeekerInfo Table Relation' },
  { value: 'trainerInfo', label: 'trainerInfo Table Relation' },
  { value: 'campusPlacementInfo', label: 'Campus Placement Table Relation' },

  { value: 'category', label: 'Job Category Relation' },
  { value: 'jobsTitle', label: 'Job Title Relation' },
  { value: 'joblocation', label: 'Job Location Relation' },
  { value: 'jobQualifications', label: 'Job Qualification Relation | Education' },
  { value: 'programList', label: 'Program List Relation' },
  { value: 'profile', label: 'Profile Relation' },
  { value: 'entityType', label: 'Entity Type Relation' },
  {
    value: 'jobSalaryRange',
    label: 'Job Salary Range Relation | Job Seeker Preffered salary range',
  },

  { value: 'lastCurrentJobTitle', label: 'Job Seeker Last / Current Job Title' },
  { value: 'lastCurrentJobCategory', label: 'Job Seeker Last / Current Job Category' },
  { value: 'prefferedJobCategory', label: 'Job Seeker Preffered Job Category' },
]
const nameOptions = [
  //profile table fields

  { value: 'slug', label: 'Profile Slug' },
  { value: 'headline', label: 'Profile Headline' },
  {
    value: 'profileImage',
    label: 'Profile Image / Avatar',
  },
  {
    value: 'cvFile',
    label: 'Profile CV / Resume',
  },
  {
    value: 'coverImage',
    label: 'Profile Cover Image',
  },
  {
    value: 'workImages',
    label: 'Work Images',
  },

  { value: 'addressRegistered', label: 'Registered Address Object' },
  { value: 'registeredAddress', label: 'Registered Office Address' },
  { value: 'registeredCity', label: 'Registered Office City' },
  { value: 'registeredState', label: 'Registered Office State' },
  { value: 'registeredCountry', label: 'Registered Office Country' },

  { value: 'addressOperational', label: 'Operational Address Object' },
  { value: 'operationalAddress', label: 'Operational Address' },
  { value: 'operationalCity', label: 'Operational City' },
  { value: 'operationalState', label: 'Operational State' },
  { value: 'operationalCountry', label: 'Operational Country' },

  { value: 'primaryContactPerson', label: 'Primary Contact Person' },
  { value: 'primaryContactPersonEmail', label: 'Primary Contact Person Email' },
  { value: 'primaryContactPersonMobile', label: 'Primary Contact Person Mobile' },
  { value: 'primaryContactPersonName', label: 'Primary Contact Person Name' },
  { value: 'primaryContactPersonDesignation', label: 'Primary Contact Person Designation' },
  { value: 'secondaryContactPerson', label: 'Alternate Contact Person' },
  { value: 'secondaryContactPersonEmail', label: 'Alternate Contact Person Email' },
  { value: 'secondaryContactPersonMobile', label: 'Alternate Contact Person Mobile' },
  { value: 'secondaryContactPersonName', label: 'Alternate Contact Person Name' },
  { value: 'secondaryContactPersonDesignation', label: 'Alternate Contact Person Designation' },

  { value: 'areaOfExpertise', label: 'Area of Expertise / Skills' },
  { value: 'totalExperience', label: 'Total Experience in Years' },
  { value: 'experienceDetail', label: 'Brief Description of Experience' },
  { value: 'keyClients', label: 'Key Clients' },
  { value: 'industriesServed', label: 'Industries Served' },

  { value: 'nationality', label: 'Nationality' },
  { value: 'incorporationDate', label: 'Date of Incorporation' },
  { value: 'incorporationCertificate', label: 'Certificate of Incorporation' },
  { value: 'pan', label: 'PAN Number' },
  { value: 'gst', label: 'GST Number' },
  { value: 'governmentCertificates', label: 'Government Certifications / Registrations' },
  { value: 'msmeCertificates', label: 'MSME Certificate' },
  { value: 'tradeLicense', label: 'Trade License' },
  { value: 'shopAndEstablishmentCertificate', label: 'Shop & Establishment Certificate' },
  { value: 'selfAadharCard', label: 'Self Aadhar Card' },
  { value: 'udhyogAadharCard', label: 'Udhyog Aadhar' },
  { value: 'tdsExemptionCertificate', label: 'TDS Exemption Certificate' },
  { value: 'insuranceCertificate', label: 'Insurance Certificate' },

  { value: 'confirmation', label: 'Confirmation' },
  {
    value: 'agreement',
    label: 'Agreement',
  },

  //table relations
  ...relationTables,
  //contact table fields
  { value: 'contactEmail', label: 'Contact Email' },
  { value: 'phone', label: 'Contact Phone' },
  //social media table fields
  { value: 'network', label: 'Social Media Network' },
  { value: 'username', label: 'Social Media Username' },
  //project table fields
  { value: 'description', label: 'Project Description' },
  { value: 'keywords', label: 'Project Keywords' },
  //experience table fields
  { value: 'experienceType', label: 'Experience Type' },
  { value: 'currentCompany', label: 'is this your current Company?' },
  { value: 'company', label: 'Experience Company Name' },
  { value: 'jobProfile', label: 'Experience Job Profile' },
  { value: 'joinLeaveDate', label: 'Experience Joining Date & Leaving Date' },
  { value: 'skillsUsed', label: 'Skills Used' },
  { value: 'itSkillsKnowledge', label: 'IT Skills Knowledge' },

  //skills table fields
  { value: 'url', label: 'Skill URL' },
  {
    value: 'skillImage',
    label: 'Skill Logo',
  },
  //Newsletter table fields
  { value: 'newsletterEmail', label: 'Newsletter Email' },
  //Inquiry table fields
  { value: 'inquiryEmail', label: 'Inquiry Email' },
  { value: 'inquiryName', label: 'Inquiry Name' },
  { value: 'inquiryPhone', label: 'Inquiry Phone' },
  { value: 'inquiryMessage', label: 'Inquiry Message' },

  //companyInfo table fields
  { value: 'noOfEmployees', label: '(Company Info) No of Employee' },
  //consultantInfo table fields
  { value: 'expertise', label: '(Consultant Info) Area of Expertise' },
  //contractorInfo table fields
  { value: 'industryType', label: '(contractor Info) Industry Type' },
  { value: 'services', label: '(contractor Info) Services' },

  //jobSeekerInfo table fields

  { value: 'socialStatus', label: 'Job Seeker Info Social Status' },
  { value: 'maritalStatus', label: 'Job Seeker Info Marital Status' },
  { value: 'dob', label: 'Job Seeker Info Date of Birth' },
  { value: 'age', label: 'Job Seeker Info Age (in Years)' },
  { value: 'prefferedLocation', label: 'Job Seeker Info Preffered Location' },
  { value: 'readyToWork', label: '(Job Seeker Info) Ready to Start Immediately' },
  { value: 'comfortableShifts', label: '(Job Seeker Info) Comfortable Shifts' },
  { value: 'languages', label: '(Job Seeker Info) Languages' },

  //trainerInfo table fields
  { value: 'trainingTitle', label: 'Title / Topic of the Training Program' },
  { value: 'trainingObjectives', label: 'Objectives / Learning Outcomes' },
  { value: 'targetAudience', label: 'Target Audience' },
  { value: 'trainingMode', label: 'Training Mode' },
  { value: 'trainingDuration', label: 'Duration' },
  {
    value: 'trainerMaterialsProvided',
    label: 'Material to Be Provided by Trainer',
  },
  { value: 'trainingLanguages', label: 'Languages Spoken & Preferred Training Language' },
  { value: 'maxGroupSize', label: 'Maximum Group Size Handled' },
  { value: 'preferredTrainingTools', label: 'Preferred Training Tools (Zoom, MS Teams, etc.)' },
  {
    value: 'requiredTrainingSetup',
    label: 'Required Training Setup (e.g., projector, whiteboard, laptop etc.)',
  },
  { value: 'materialProvidedBy', label: 'Training Material Provided by Client / Company / Self' },
  {
    value: 'feedbackProvided',
    label: 'Feedback / Suggestions / Result of Training provided by Trainer',
  },
  //campusPlacementInfo table fields
  { value: 'collegeName', label: 'College Name' },
  { value: 'accreditation', label: 'Accreditation (NAAC Grade, NBA, UGC status, etc.)' },
  { value: 'affiliatingUniversity', label: 'Affiliating University' },
  { value: 'yearOfEstablishment', label: 'Year of Establishment' },
  { value: 'accreditationsAndRankings', label: 'Accreditations & Rankings' },
  { value: 'industryTieUps', label: 'Industry Tie-Ups or MoUs' },
  { value: 'infrastructure', label: 'Infrastructure (Labs, Hostels, Auditorium, etc.)' },
  { value: 'interviewHalls', label: 'Interview Halls & GD Rooms' },
  { value: 'auditorium', label: 'Auditorium for Pre-Placement Talks (PPT)' },
  { value: 'techSupport', label: 'Wi-Fi, Projectors, and Other Tech Support' },
  {
    value: 'recruiterSupport',
    label: 'Accommodation/Travel Assistance for Recruiters',
  },
  { value: 'totalEligibleStudents', label: 'Total No. of Students Eligible for Placement' },
  { value: 'branchWiseStudentCount', label: 'Branch-Wise Student Count' },
  { value: 'averageAcademicPerformance', label: 'Average Academic Performance (CGPA/Percentage)' },

  //jobPost table
  { value: 'shortDescription', label: 'Job Short Description' },
  { value: 'jobDescription', label: 'Job Description' },
  { value: 'quantity', label: 'Job Number of Positions' },
  { value: 'requiredAge', label: 'Job Required Age' },

  //jobCategory table
  { value: 'categoryImage', label: 'Job Category Image' },
  //jobTitle table
  { value: 'title', label: 'Job Title Field' },
  //jobLocation table
  { value: 'jobsLocation', label: 'Job Location Field' },
  //salaryRange table
  { value: 'salary', label: 'Salary Range Field' },
  //qualification table
  { value: 'qualification', label: 'Job Qualification Field' },
  //common fields

  { value: 'fullName', label: 'Profile Name | Job Employer' },
  { value: 'jobType', label: 'Job Type | (Job Seeker Info) Preferred Job Type' },
  { value: 'name', label: 'Project Name | Skill Name | Job Category Name' },
  { value: 'email', label: 'Profile Email | Job Employer Email' },
  {
    value: 'location',
    label: 'Contact Location | Project Location | Experience Location',
  },
  {
    value: 'website',
    label:
      'Official Website | Social Media Website | Project Website | Experience Website | Contact Website',
  },
  {
    value: 'companyName',
    label: 'Trade / Brand Name/ Company Name',
  },
  { value: 'summary', label: 'Profile Summary | Experience Summary | Project Summary' },
  { value: 'dateRange', label: 'Project Date Range' },
  { value: 'gender', label: 'Job Gender | (Job Seeker Info) Gender' },
  {
    value: 'epfEsicPtRegistrations',
    label: 'EPF, ESIC, PT Registrations (CompanyInfo & ContractorInfo)',
  },
  { value: 'labourLicense', label: 'Labour License (CompanyInfo & ContractorInfo)' },
  {
    value: 'safetyComplianceCertificates',
    label:
      'Safety Compliance Certificates (for high-risk industries) (CompanyInfo & ContractorInfo)',
  },
  {
    value: 'labourTaxComplianceDeclaration',
    label: 'Declaration of Compliance with Labour Laws and Tax Laws (CompanyInfo & ContractorInfo)',
  },
  {
    value: 'noChildLabourMinimumWageDeclaration',
    label: 'No Child Labour / Minimum Wages Compliance Declaration (CompanyInfo & ContractorInfo)',
  },
  {
    value: 'rate',
    label: '(Consultant Info | Contractor Info & Freelancer Info | Trainer Info) Rate',
  },
  {
    value: 'availability',
    label: '(Consultant Info | Contractor Info & Freelancer Info | Trainer Info) Availability',
  },
  {
    value: 'licenseImage',
    label: '(Consultant Info | Contractor Info) License / Certificates',
  },
  {
    value: 'additionalBenifits',
    label: 'Job Additional Benifits | Job Seeker Additional Benifits',
  },
  { value: 'noticePeriod', label: 'Job Notice Period | Job Seeker Notice Period' },
]
const relationSlugs = [
  { value: 'jobCategory', label: 'Job Category' },
  { value: 'jobTitle', label: 'Job Title' },
  { value: 'salaryRange', label: 'Salary Range' },
  { value: 'jobLocation', label: 'Job Location' },
  { value: 'jobQualifications', label: 'Job Qualifications' },
  { value: 'skills', label: 'Job Skills' },
  { value: 'industySpecialization', label: 'Industry Specializations' },
  { value: 'entityType', label: 'Entity Type' },
]

export const name: Field = {
  name: 'name',
  type: 'select',
  label: 'Name',
  required: true,
  options: nameOptions,
}

export const label: Field = {
  name: 'label',
  type: 'text',
  label: 'Label',
  localized: true,
}

export const width: Field = {
  name: 'width',
  type: 'select',
  options: [
    {
      label: 'Full',
      value: '100',
    },
    {
      label: '1/2',
      value: '50',
    },
    {
      label: '1/3',
      value: '33',
    },
    {
      label: '1/4',
      value: '25',
    },
  ],
  label: 'Field Width',
}

export const placeholder: Field = {
  name: 'placeholder',
  type: 'text',
  label: 'Placeholder',
}

export const Text: Block = {
  slug: 'text',
  labels: {
    singular: 'Text',
    plural: 'Text Fields',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'defaultValue',
          label: 'Default Value',
          type: 'text',
          localized: true,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
            {
              label: 'Min Length',
              value: 'minLength',
            },
            {
              label: 'Max Length',
              value: 'maxLength',
            },
            {
              label: 'Pattern',
              value: 'pattern',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'required',
          },
          required: true,
        },
        {
          name: 'patternValue',
          type: 'text',
          label: 'Pattern Value',

          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'pattern',
          },
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          label: 'Value',
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'maxLength' || type === 'minLength',
          },
          required: true,
        },

        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

export const Radio: Block = {
  slug: 'radio',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'defaultValue',
          type: 'text',
          admin: {
            width: '50%',
          },
          label: 'Default Value',
          localized: true,
        },
      ],
    },

    {
      name: 'draft',
      type: 'checkbox',
      label: 'Draft Field?',
    },

    {
      name: 'options',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',
              admin: {
                width: '50%',
              },
              label: 'Label',
              localized: true,
              required: true,
            },
            {
              name: 'value',
              type: 'text',
              admin: {
                width: '50%',
              },
              label: 'Value',
              required: true,
            },
          ],
        },
      ],
      label: 'Radio Attribute Options',
      labels: {
        plural: 'Options',
        singular: 'Option',
      },
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
  labels: {
    plural: 'Radio Fields',
    singular: 'Radio',
  },
}

export const Select: Block = {
  slug: 'select',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'defaultValue',
          type: 'text',
          admin: {
            width: '50%',
          },
          label: 'Default Value',
          localized: true,
        },
      ],
    },
    {
      ...placeholder,
      admin: {
        width: '50%',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'allowMultiple',
          type: 'checkbox',
          label: 'Allow Multiple?',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      name: 'options',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',
              admin: {
                width: '50%',
              },
              label: 'Label',
              localized: true,
              required: true,
            },
            {
              name: 'value',
              type: 'text',
              admin: {
                width: '50%',
              },
              label: 'Value',
              required: true,
            },
          ],
        },
      ],
      label: 'Select Attribute Options',
      labels: {
        plural: 'Options',
        singular: 'Option',
      },
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
  labels: {
    plural: 'Select Fields',
    singular: 'Select',
  },
}

export const TextArea: Block = {
  slug: 'textarea',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'defaultValue',
          type: 'text',
          admin: {
            width: '50%',
          },
          label: 'Default Value',
          localized: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
            {
              label: 'Min Length',
              value: 'minLength',
            },
            {
              label: 'Max Length',
              value: 'maxLength',
            },
            {
              label: 'Pattern',
              value: 'pattern',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'required',
          },
          required: true,
        },
        {
          name: 'patternValue',
          type: 'text',
          label: 'Pattern Value',

          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'pattern',
          },
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          label: 'Value',
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'maxLength' || type === 'minLength',
          },
          required: true,
        },

        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
  labels: {
    plural: 'Text Area Fields',
    singular: 'Text Area',
  },
}

export const Number: Block = {
  slug: 'number',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'defaultValue',
          type: 'number',
          admin: {
            width: '50%',
          },
          label: 'Default Value',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
            {
              label: 'Min Length',
              value: 'minLength',
            },
            {
              label: 'Max Length',
              value: 'maxLength',
            },
            {
              label: 'Pattern',
              value: 'pattern',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'required',
          },
          required: true,
        },
        {
          name: 'patternValue',
          type: 'text',
          label: 'Pattern Value',

          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'pattern',
          },
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          label: 'Value',
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'maxLength' || type === 'minLength',
          },
          required: true,
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
  labels: {
    plural: 'Number Fields',
    singular: 'Number',
  },
}

export const Email: Block = {
  slug: 'email',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'draft',
      type: 'checkbox',
      label: 'Draft Field?',
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
            {
              label: 'Min Length',
              value: 'minLength',
            },
            {
              label: 'Max Length',
              value: 'maxLength',
            },
            {
              label: 'Pattern',
              value: 'pattern',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'required',
          },
          required: true,
        },
        {
          name: 'patternValue',
          type: 'text',
          label: 'Pattern Value',

          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'pattern',
          },
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          label: 'Value',
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'maxLength' || type === 'minLength',
          },
          required: true,
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
  labels: {
    plural: 'Email Fields',
    singular: 'Email',
  },
}

export const Checkbox: Block = {
  slug: 'checkbox',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'defaultValue',
          type: 'checkbox',
          label: 'Default Value',
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
          },
          required: true,
        },

        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
      maxRows: 1,
    },
  ],
  labels: {
    plural: 'Checkbox Fields',
    singular: 'Checkbox',
  },
}

export const State: Block = {
  slug: 'state',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
          },
          required: true,
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
      maxRows: 1,
    },
    width,
  ],
  labels: {
    plural: 'State Fields',
    singular: 'State',
  },
}

export const Country: Block = {
  slug: 'country',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
          },
          required: true,
        },

        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
      maxRows: 1,
    },
    width,
  ],
  labels: {
    plural: 'Country Fields',
    singular: 'Country',
  },
}

export const Message: Block = {
  slug: 'message',
  fields: [
    {
      name: 'messageName',
      type: 'text',
    },
    {
      name: 'message',
      type: 'richText',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
          ]
        },
      }),
    },
    {
      type: 'row',
      fields: [
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    // {
    //   type: 'array',
    //   name: 'rules',
    //   labels: {
    //     singular: 'Rule',
    //     plural: 'Rules',
    //   },
    //   fields: [
    //     {
    //       name: 'type',
    //       type: 'select',
    //       label: 'Type',
    //       options: [
    //         {
    //           label: 'Required',
    //           value: 'required',
    //         },
    //       ],
    //       required: true,
    //     },
    //     {
    //       name: 'value',
    //       type: 'select',
    //       label: 'Value',
    //       options: [
    //         {
    //           label: 'True',
    //           value: 'true',
    //         },
    //         {
    //           label: 'False',
    //           value: 'false',
    //         },
    //       ],
    //       admin: {
    //         width: '50%',
    //       },
    //       required: true,
    //     },
    //     {
    //       name: 'message',
    //       type: 'text',
    //       label: 'Message',
    //       admin: {
    //         width: '50%',
    //       },
    //     },
    //   ],
    //   maxRows: 1,
    // },
  ],
  labels: {
    plural: 'Message Blocks',
    singular: 'Message',
  },
}

export const Date: Block = {
  slug: 'date',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'defaultValue',
          type: 'date',
          label: 'Default Value',
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
          },
          required: true,
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
      maxRows: 1,
    },
  ],
  labels: {
    plural: 'Date Fields',
    singular: 'Date',
  },
}

export const DateRange: Block = {
  slug: 'dateRange',
  labels: {
    singular: 'Date Range',
    plural: 'Date Range',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'draft',
      type: 'checkbox',
      label: 'Draft Field?',
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
          },
          required: true,
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
      maxRows: 1,
    },
  ],
}

export const Upload: Block = {
  slug: 'upload',
  labels: {
    singular: 'Upload',
    plural: 'Upload Fields',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'multiple',
          type: 'checkbox',
          label: 'Allow Multiple Files',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      ...width,
      admin: {
        width: '50%',
      },
    },

    {
      name: 'allowedFileTypes',
      type: 'select',
      label: 'Allowed File Types',
      options: [
        { label: 'PNG Image (.png)', value: 'image/png' },
        { label: 'JPEG Image (.jpeg/.jpg)', value: 'image/jpeg' },
        { label: 'GIF Image (.gif)', value: 'image/gif' },
        { label: 'SVG Image (.svg)', value: 'image/svg+xml' },
        { label: 'WEBP Image (.webp)', value: 'image/webp' },
        { label: 'AVIF Image (.avif)', value: 'image/avif' },
        { label: 'Bitmap Image (.bmp)', value: 'image/bmp' },
        { label: 'TIFF Image (.tiff)', value: 'image/tiff' },
        { label: 'HEIC Image (.heic)', value: 'image/heic' },
        { label: 'PDF Document (.pdf)', value: 'application/pdf' },
      ],
      hasMany: true,
      admin: {
        width: '100%',
      },
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

export const CommaSeperated: Block = {
  slug: 'commaseperated',
  labels: {
    singular: 'Comma Seperated',
    plural: 'Comma Seperateds',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'defaultValue',
          label: 'Default Value',
          type: 'text',
          localized: true,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
            {
              label: 'Min Length',
              value: 'minLength',
            },
            {
              label: 'Max Length',
              value: 'maxLength',
            },
            {
              label: 'Pattern',
              value: 'pattern',
            },
          ],
          required: true,
        },
        {
          name: 'requiredValue',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'required',
          },
          required: true,
        },
        {
          name: 'patternValue',
          type: 'text',
          label: 'Pattern Value',

          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'pattern',
          },
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          label: 'Value',
          admin: {
            width: '50%',
            condition: (_, { type }) => type === 'maxLength' || type === 'minLength',
          },
          required: true,
        },

        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

export const NestedSelect: Block = {
  slug: 'nestedSelect',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
        {
          name: 'allowMultiple',
          type: 'checkbox',
          label: 'Allow Multiple?',
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'parent',
      type: 'array',
      label: 'Parent',
      fields: [
        {
          name: 'type',
          type: 'text',
          label: 'Type',
          required: true,
        },
        {
          name: 'child',
          type: 'array',
          label: 'Child',
          fields: [
            {
              name: 'type',
              type: 'text',
              label: 'Type',
              required: true,
            },
            {
              name: 'subChild',
              type: 'array',
              label: 'Sub Child',
              fields: [
                {
                  name: 'type',
                  type: 'text',
                  label: 'Type',
                  required: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const RichText: Block = {
  slug: 'richText',
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...placeholder,
          admin: {
            width: '50%',
          },
        },
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'draft',
      type: 'checkbox',
      label: 'Draft Field?',
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

export const ListEntries: Block = {
  slug: 'listEntries',
  labels: {
    singular: 'List Entry',
    plural: 'List Entries',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'select',
          label: 'Name',
          required: true,
          options: relationTables,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'slug',
          type: 'select',
          label: 'Slug',
          required: true,
          options: relationSlugs,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'optionLabelField',
          type: 'text',
          label: 'Option Label Field',
          admin: {
            width: '50%',
          },
        },
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
        {
          name: 'allowMultiple',
          type: 'checkbox',
          label: 'Allow Multiple?',
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

export const FieldObject: Block = {
  slug: 'fieldObject',
  labels: {
    singular: 'Field Object',
    plural: 'Field Objects',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },
    {
      name: 'blocks',
      type: 'blocks',
      label: 'Fields',
      blocks: [
        Text,
        Radio,
        Select,
        TextArea,
        Number,
        Email,
        Checkbox,
        State,
        Country,
        Message,
        Date,
        Upload,
        CommaSeperated,
        DateRange,
        NestedSelect,
        ListEntries,
        RichText,
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

export const FieldArray: Block = {
  slug: 'fieldArray',
  labels: {
    singular: 'Field Array',
    plural: 'Field Arrays',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          ...name,
          admin: {
            width: '50%',
          },
        },
        {
          ...label,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          ...width,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'draft',
          type: 'checkbox',
          label: 'Draft Field?',
        },
      ],
    },

    {
      name: 'blocks',
      type: 'blocks',
      label: 'Fields',
      blocks: [
        Text,
        Radio,
        Select,
        TextArea,
        Number,
        Email,
        Checkbox,
        State,
        Country,
        Message,
        Date,
        Upload,
        CommaSeperated,
        DateRange,
        NestedSelect,
        RichText,
        ListEntries,
      ],
    },
    {
      type: 'array',
      name: 'rules',
      labels: {
        singular: 'Rule',
        plural: 'Rules',
      },
      maxRows: 1,
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            {
              label: 'Required',
              value: 'required',
            },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'select',
          label: 'Value',
          options: [
            {
              label: 'True',
              value: 'true',
            },
            {
              label: 'False',
              value: 'false',
            },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'message',
          type: 'text',
          label: 'Message',
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}
