import { RendererWorker } from '@lvce-editor/rpc-registry'

export const invoke = <T>(method: string, ...params: readonly unknown[]): Promise<T> => {
  return RendererWorker.invoke('SearchProcess.invoke', method, ...params)
}
