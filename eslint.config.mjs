import next from 'eslint-config-next'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const asArray = (config) => (Array.isArray(config) ? config : [config])

const config = [
  ...asArray(next),
  ...asArray(nextCoreWebVitals),
  ...asArray(nextTypescript),
  {
    ignores: ['.next/**', 'node_modules/**', 'out/**'],
  },
]

export default config
