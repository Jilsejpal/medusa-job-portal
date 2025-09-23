import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar as CalenderIcon } from '@medusajs/icons'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { formatDateRange } from '@/utilities/formatDateRange'
import { cn } from '@/utilities/ui'

type Props = {
  field: any
  placeholder: string
  disabled: boolean
}
const DateRangeUi = ({ field, placeholder, disabled }: Props) => {
  const [internalRange, setInternalRange] = useState<{ from?: Date; to?: Date }>({
    from: undefined,
    to: undefined,
  })

  useEffect(() => {
    // Convert internal range to formatted string and send it to form

    if (internalRange?.from && internalRange?.to) {
      const formatted = formatDateRange(internalRange)
      field.onChange(formatted) // only the formatted string goes to react-hook-form
    }
  }, [internalRange, field])

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-start text-left font-normal rounded-full',
            !field.value && 'text-muted-foreground',
          )}
          disabled={disabled}
        >
          <CalenderIcon className="mr-2 h-4 w-4" />
          {field.value ? <>{field.value}</> : <span>{placeholder || 'Pick a date range'}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto bg-transparent p-0">
        <Calendar
          mode="range"
          // defaultMonth={field.value?.from}
          selected={internalRange as any}
          onSelect={(range) => setInternalRange(range || { from: undefined, to: undefined })}
          // selected={field.value}
          // onSelect={field.onChange}
          className="rounded-xl"
          captionLayout="dropdown"
          numberOfMonths={2}
          disabled={disabled}
        />
      </PopoverContent>
    </Popover>
  )
}

export default DateRangeUi
