import { format, parseISO } from 'date-fns'

export function formatDateRange(dateRange: any) {
  if (!dateRange || !dateRange.from) return ''
  const from = format(
    typeof dateRange.from === 'string' ? parseISO(dateRange.from) : dateRange.from,
    'd MMMM yyyy',
  )
  const to = dateRange.to
    ? format(
        typeof dateRange.to === 'string' ? parseISO(dateRange.to) : dateRange.to,
        'd MMMM yyyy',
      )
    : ''
  return to ? `${from} - ${to}` : from
}
