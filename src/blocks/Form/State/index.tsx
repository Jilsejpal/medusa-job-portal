import type { StateField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import React from 'react'
import { Controller } from 'react-hook-form'

import { Error } from '../Error'
import { Width } from '../Width'
import { stateOptions } from './options'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'

export const State: React.FC<
  StateField & {
    control: Control
    errors: Partial<FieldErrorsImpl>
    rules: RulesFromPayload
    localName: string
    placeholder: string
    disabled: boolean
  }
> = ({
  name,
  control,
  label,
  width,
  defaultValue,
  rules,
  errors,
  localName,
  placeholder,
  disabled,
  // ...field
}) => {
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

        <Controller
          control={control}
          defaultValue={defaultValue}
          name={name}
          render={({ field: { onChange, value } }) => {
            const controlledValue = stateOptions.find((t) => t.value === value)

            return (
              <Select
                onValueChange={(val) => onChange(val)}
                value={controlledValue?.value}
                disabled={disabled}
              >
                <SelectTrigger className="w-full" id={name}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {stateOptions.map(({ label, value }) => {
                    return (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            )
          }}
          // {...field}
          rules={appliedRules}
        />
        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
