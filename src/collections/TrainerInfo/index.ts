import type { CollectionConfig } from 'payload'

export const TrainerInfo: CollectionConfig = {
  slug: 'trainerInfo',
  fields: [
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
      name: 'trainingTitle',
      label: 'Title / Topic of the Training Program',
      type: 'text',
    },
    {
      name: 'trainingObjectives',
      label: 'Objectives / Learning Outcomes',
      type: 'textarea',
    },

    {
      type: 'row',
      fields: [
        {
          name: 'targetAudience',
          label: 'Target Audience',
          type: 'text',
          admin: {
            placeholder: 'Enter your target audience. (e.g., Sales Team, Managers, Freshers)',
          },
        },
        {
          name: 'trainingMode',
          label: 'Training Mode',
          type: 'text',
          admin: {
            placeholder: 'Enter your training mode. (In-person, Virtual, Hybrid)',
          },
        },
        {
          name: 'trainingDuration',
          label: 'Duration',
          type: 'text',
          admin: {
            placeholder:
              'Enter your training duration. (Half-day, Full-day, Multiple Sessions, Ongoing Program)',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'trainerMaterialsProvided',
          label: 'Material to Be Provided by Trainer',
          type: 'text',
          admin: {
            placeholder: 'Enter your trainer materials provided. (PPT, workbook, etc.)',
          },
        },
        {
          name: 'maxGroupSize',
          label: 'Maximum Group Size Handled',
          type: 'number',
          admin: {
            placeholder: 'Enter your maximum group size handled.',
          },
        },
        {
          name: 'preferredTrainingTools',
          label: 'Preferred Training Tools (Zoom, MS Teams, etc.)',
          type: 'text',
          admin: {
            placeholder: 'Enter your preferred training tools. (Zoom, MS Teams, etc.)',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'requiredTrainingSetup',
          label: 'Required Training Setup',
          type: 'text',
          admin: {
            placeholder:
              'Enter your required training setup. (e.g., projector, whiteboard, laptop etc.)',
          },
        },
        {
          name: 'materialProvidedBy',
          label: 'Training Material Provided by Client / Company / Self',
          type: 'text',
          admin: {
            placeholder:
              'Enter your material provided by. (Client, Company, Self, Shared Responsibility)',
          },
        },
        {
          name: 'feedbackProvided',
          label: 'Feedback / Suggestions / Result of Training provided by Trainer',
          type: 'checkbox',
        },
      ],
    },
    {
      name: 'trainingLanguages',
      type: 'array',
      label: 'Languages Spoken & Preferred Training Language',
      fields: [
        {
          name: 'value',
          type: 'text',
        },
      ],
    },
  ],
}
