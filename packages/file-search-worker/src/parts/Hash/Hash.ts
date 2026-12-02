const bytesToString = (byte: number): string => byte.toString(16).padStart(2, '0')

export const hash = async (inputs: readonly unknown[]): Promise<string> => {
  const hashInput = JSON.stringify(inputs)
  const hashBytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(hashInput))
  const hash = Array.from(new Uint8Array(hashBytes), bytesToString).join('')
  return hash
}
