import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

import { conventions } from './eslint/conventions.mjs'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['{app,components,hooks,lib}/**/*.{ts,tsx}'],
    plugins: { conventions },
    rules: {
      'conventions/file-names': 'error',
      'conventions/default-exports': 'error',
      'conventions/relative-imports': 'error',
      'conventions/module-shape': 'error',
      'conventions/hook-shape': 'error',
      'conventions/component-shape': 'error',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

export default eslintConfig
