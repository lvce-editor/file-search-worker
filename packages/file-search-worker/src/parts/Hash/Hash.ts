
export const hash = async (

  inputs: readonly any[],
): Promise<string> => {


  const hashInput = JSON.stringify(inputs)
  const hashBytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(hashInput))
  const hash = Array.from(new Uint8Array(hashBytes), (byte) => byte.toString(16).padStart(2, '0')).join('')
  return hash

}
