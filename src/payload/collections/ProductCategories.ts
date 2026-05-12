import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access/isAdmin'
import { generateSlug } from '../hooks/generateSlug'

export const ProductCategories: CollectionConfig = {
  slug: 'product-categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'parent'],
  },
  access: {
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: { position: 'sidebar' },
      hooks: {
        beforeValidate: [generateSlug('name')],
      },
    },
    {
      name: 'description',
      type: 'text',
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'product-categories',
      admin: { position: 'sidebar' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
