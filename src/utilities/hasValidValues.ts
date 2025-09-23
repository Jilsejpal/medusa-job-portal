export function hasValidNestedValues(obj: Record<string, any> | undefined): boolean {
  if (!obj || typeof obj !== 'object') return false

  const isValid = (val: any): boolean => val !== null && val !== undefined && val !== ''

  return Object.values(obj).some((val) => {
    if (isValid(val)) return true

    if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
      return Object.values(val).some(isValid)
    }

    return false
  })
}
