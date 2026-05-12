import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { BlogCategories } from './src/payload/collections/BlogCategories'
import { Media } from './src/payload/collections/Media'
import { ProductCategories } from './src/payload/collections/ProductCategories'
import { Tags } from './src/payload/collections/Tags'
import { Users } from './src/payload/collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '— Panox Design Admin',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, ProductCategories, BlogCategories, Tags],
  globals: [
    // Globals werden in WP-05 hinzugefügt
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-secret-change-in-production',
  typescript: {
    outputFile: path.resolve(dirname, 'src/types/payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || 'postgresql://postgres:password@localhost:5432/panox_design',
    },
  }),
  upload: {
    limits: {
      fileSize: 10_000_000, // 10 MB
    },
  },
})
