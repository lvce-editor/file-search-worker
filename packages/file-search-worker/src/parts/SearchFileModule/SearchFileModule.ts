import type { SearchFileHandler } from '../SearchFileHandler/SearchFileHandler.ts'

const state: Record<string, SearchFileHandler> = Object.create(null)

export const register = (modules: Record<string, SearchFileHandler>): void => {
  Object.assign(state, modules)
}

export const clear = (): void => {
  for (const key of Object.keys(state)) {
    delete state[key]
  }
}

export const getFn = (protocol: string): SearchFileHandler | undefined => {
  return state[protocol]
}
