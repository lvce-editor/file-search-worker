import { beforeEach, expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as SearchFile from '../src/parts/SearchFile/SearchFile.ts'
import * as SearchFileModule from '../src/parts/SearchFileModule/SearchFileModule.ts'

beforeEach(() => {
  SearchFileModule.clear()
})

test('searchFile uses the registered handler for file paths', async () => {
  const expected = ['/test/file-1.ts', '/test/file-2.ts']
  SearchFileModule.register({
    '': async (path, value, prepare, assetDir) => {
      expect(path).toBe('/test')
      expect(value).toBe('file')
      expect(prepare).toBe(false)
      expect(assetDir).toBe('/assets')
      return expected
    },
  })

  const items = await SearchFile.searchFile('/test', 'file', false, '/assets')

  expect(items).toStrictEqual(expected)
})

test('searchFile uses the registered handler for protocol paths', async () => {
  const expected = ['memfs:///test/file-1.ts']
  SearchFileModule.register({
    memfs: async (path, value, prepare, assetDir) => {
      expect(path).toBe('memfs:///test')
      expect(value).toBe('file')
      expect(prepare).toBe(true)
      expect(assetDir).toBe('')
      return expected
    },
  })

  const items = await SearchFile.searchFile('memfs:///test', 'file', true, '')

  expect(items).toStrictEqual(expected)
})

test('searchFile supports conditional caching for array based handlers', async () => {
  const expected = ['html:///test/file-1.ts', 'html:///test/file-2.ts']
  SearchFileModule.register({
    html: async () => expected,
  })

  const initial = await SearchFile.searchFile('html:///test', '', true, '', null)

  expect(initial).toMatchObject({
    matchesCache: false,
    results: expected,
  })
  if (!('hash' in initial)) {
    throw new Error('Expected a cache response')
  }
  await expect(SearchFile.searchFile('html:///test', '', true, '', initial.hash)).resolves.toStrictEqual({
    hash: initial.hash,
    matchesCache: true,
    results: [],
  })
})

test('searchFile delegates unregistered protocols to the workspace extension', async () => {
  using renderer = RendererWorker.registerMockRpc({ 'ExtensionHost.searchFileWithProvider': () => ['file.txt'] })
  await expect(SearchFile.searchFile('remote-ssh://host/work', 'file', false, '')).resolves.toStrictEqual(['file.txt'])
  expect(renderer.invocations).toStrictEqual([['ExtensionHost.searchFileWithProvider', 'remote-ssh://host/work', 'file', false]])
})

test('searchFile propagates provider failures', async () => {
  using _renderer = RendererWorker.registerMockRpc({
    'ExtensionHost.searchFileWithProvider': () => {
      throw new Error('No workspace provider')
    },
  })
  await expect(SearchFile.searchFile('unknown:///work', '', false, '')).rejects.toThrow('No workspace provider')
})
