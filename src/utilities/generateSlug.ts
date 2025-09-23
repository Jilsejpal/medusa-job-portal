export function generateCustomSlug(formatedData: { field: string; value: any }[]) {
  const getValue = (field: string) => formatedData.find((item) => item.field === field)?.value || ''

  let customSlug = getValue('slug')
  if (!customSlug) {
    const companyName = getValue('fullName')?.toString().trim() || ''
    const email = getValue('email')?.toString().trim() || ''
    // Get email prefix (before @)
    const emailPrefix = email.split('@')[0] || ''
    // Combine name and email prefix
    const base = `${companyName}-${emailPrefix}`.replace(/^-+|-+$/g, '')
    const kebab = base
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // replace non-alphanum with dash
      .replace(/^-+|-+$/g, '') // trim dashes

    const randomDigits = Math.floor(1000 + Math.random() * 9000)
    customSlug = `${kebab}-${randomDigits}`
  }
  return customSlug
}
