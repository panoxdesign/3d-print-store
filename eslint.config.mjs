import nextConfig from 'eslint-config-next/core-web-vitals'

const eslintConfig = [
  { ignores: ['.next/', 'node_modules/', 'next-env.d.ts', 'src/types/payload-types.ts', 'src/app/(payload)/importMap.ts'] },
  ...nextConfig,
]

export default eslintConfig
