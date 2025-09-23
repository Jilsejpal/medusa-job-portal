import { Controller } from 'react-hook-form'
import { Control } from 'react-hook-form'
import { RulesFromPayload } from '../Component'
import { mapRules } from '@/utilities/rules'
import { Width } from '../Width'
import React from 'react'
import { Label } from '@/components/ui/label'
import { Error } from '../Error'
import DateRangeUi from './DateRangeUi'

type Props = {
  name: string
  label: string
  rules: RulesFromPayload
  control: Control<any>
  errors: any
  width: number | string
  localName: string
  placeholder: string
  disabled: boolean
}

export default function DateRange({
  name,
  label,
  control,
  rules,
  errors,
  width,
  localName,
  placeholder,
  disabled,
}: Props) {
  const appliedRules = mapRules(rules)
  return (
    <Width width={width}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          <Label htmlFor={name}>
            {label}{' '}
            {appliedRules?.required?.value === 'true' && (
              <span className="required text-red-500">
                * <span className="sr-only">(required)</span>
              </span>
            )}
          </Label>
        </div>
        <div>
          <Controller
            name={name}
            control={control}
            rules={appliedRules}
            render={({ field }) => (
              <DateRangeUi field={field} placeholder={placeholder} disabled={disabled} />
            )}
          />
          {(errors[name] || errors[localName]) && (
            <Error errors={errors} name={localName || name} />
          )}
        </div>
      </div>
    </Width>
  )
}
