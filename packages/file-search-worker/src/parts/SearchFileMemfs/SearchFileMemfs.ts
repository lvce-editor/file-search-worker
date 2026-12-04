import { RendererWorker } from '@lvce-editor/rpc-registry'

export const searchFile = async (uri: string): Promise<readonly string[]> => {
  // The renderer returns the paths in its in-memory file system.
  return (await RendererWorker.searchFileMemory(uri)) as unknown as readonly string[]
}
