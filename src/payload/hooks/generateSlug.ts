import type { FieldHook } from 'payload'

export const slugify = (str: string): string =>
  str
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const generateSlug =
  (sourceField: string): FieldHook =>
  ({ data, value }) => {
    if (value) return slugify(value)
    const source = data?.[sourceField]
    if (!source) return value
    return slugify(source)
  }
