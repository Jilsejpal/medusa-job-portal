export const getSalarySortKey = (raw: unknown): number => {
  const text = String(raw || '')
    .toLowerCase()
    .trim()
  if (text.includes('per month')) {
    const num = parseFloat(text.replace(/[^0-9.]/g, ''))
    if (!Number.isNaN(num)) return (num * 12) / 100000
  }
  if (text.includes('cr')) {
    const nums = text.match(/\d+(?:\.\d+)?/g)
    if (nums && nums.length) {
      const base = parseFloat(nums[0])
      if (!Number.isNaN(base)) return base * 100
    }
  }
  if (text.includes('lakh')) {
    const nums = text.match(/\d+(?:\.\d+)?/g)
    if (nums && nums.length) {
      const base = parseFloat(nums[0])
      if (!Number.isNaN(base)) return base
    }
  }
  const fallback = parseFloat(text.replace(/[^0-9.]/g, ''))
  return Number.isNaN(fallback) ? Number.MAX_SAFE_INTEGER : fallback
}
