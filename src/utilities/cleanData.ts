// Optimized: Deeply cleans an object by removing empty values (null, undefined, '', NaN, empty arrays/objects)
function cleanObject(obj: Record<string, any>): Record<string, any> {
  if (typeof obj !== 'object' || obj === null) return obj
  const cleaned: Record<string, any> = {}
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue
    const value = obj[key]
    if (Array.isArray(value)) {
      // Recursively clean array items
      const arr = value.map(cleanObject).filter((item) => !isEmptyValue(item))
      if (arr.length > 0) cleaned[key] = arr
    } else if (typeof value === 'object' && value !== null) {
      // Recursively clean nested objects
      const nested = cleanObject(value)
      if (!isEmptyValue(nested)) cleaned[key] = nested
    } else if (!isEmptyValue(value)) {
      cleaned[key] = value
    }
  }
  return cleaned
}

// Optimized: Checks if a value is empty (null, undefined, '', NaN, empty array/object)
export function isEmptyValue(val: any): boolean {
  if (val == null || val === '' || (typeof val === 'number' && Number.isNaN(val))) return true
  if (Array.isArray(val)) return val.length === 0 || val.every(isEmptyValue)
  if (typeof val === 'object')
    return Object.keys(val).length === 0 || Object.values(val).every(isEmptyValue)
  return false
}

// Optimized: Cleans an array of { field, value } objects, removing those with empty values
function cleanData(data: { field: string; value: any }[]): { field: string; value: any }[] {
  return data
    .map(({ field, value }) => {
      let cleanedValue = value
      if (Array.isArray(value)) {
        cleanedValue = value.map(cleanObject).filter((item) => !isEmptyValue(item))
      } else if (typeof value === 'object' && value !== null) {
        cleanedValue = cleanObject(value)
      }
      return !isEmptyValue(cleanedValue) ? { field, value: cleanedValue } : null
    })
    .filter(Boolean) as { field: string; value: any }[]
}
