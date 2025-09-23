import { slugField } from '@/fields/slug'
import type { CollectionConfig } from 'payload'

export const EntityType: CollectionConfig = {
  admin: {
    useAsTitle: 'type',
  },
  slug: 'entityType',
  fields: [
    {
      name: 'type',
      type: 'text',
      label: 'Type',
    },
    ...slugField('type'),
  ],
}
