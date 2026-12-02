import { join } from 'node:path'
import { root } from './root.js'

export const threshold = 510_000

export const instantiations = 8_000

export const instantiationsPath = join(root, 'packages', 'file-search-worker')

export const workerPath = join(root, '.tmp/dist/dist/fileSearchWorkerMain.js')

export const playwrightPath = import.meta.resolve('playwright')
