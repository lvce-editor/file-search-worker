import { cp } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { root } from './root.js'

const require = createRequire(import.meta.url)
const { exportStatic } = require('@lvce-editor/shared-process')

const pathPrefix = '/file-search-worker'
process.env.PATH_PREFIX = pathPrefix
const { commitHash } = await exportStatic({ root, extensionPath: '' })
const workerDist = join(root, 'dist', commitHash, 'packages', 'file-search-worker', 'dist')
await cp(join(root, '.tmp', 'dist', 'dist'), workerDist, { recursive: true })

await cp(join(root, 'dist'), join(root, '.tmp', 'static'), { recursive: true })
