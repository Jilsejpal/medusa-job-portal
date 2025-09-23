import type { CheckboxField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Controller } from 'react-hook-form'

import { Checkbox as CheckboxUi } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'
import { mapRules } from '@/utilities/rules'

export const Checkbox: React.FC<
  CheckboxField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
    rules: any
    localName: string
    control: Control
    disabled: boolean
  }
> = ({ name, control, defaultValue, errors, label, rules, width, localName, disabled }) => {
  const appliedRules = mapRules(rules)
  // const props = register(name, appliedRules)
  // const { setValue } = useFormContext()

  return (
    <Width width={width}>
      <div className="flex items-center gap-2">
        <Controller
          control={control}
          defaultValue={defaultValue}
          name={name}
          rules={appliedRules}
          render={({ field: { onChange, value, name, ref } }) => {
            return (
              <CheckboxUi
                defaultChecked={defaultValue}
                id={name}
                checked={!!value}
                // {...props}
                onCheckedChange={(checked) => {
                  onChange(checked)
                }}
                disabled={disabled}
                ref={ref}
              />
            )
          }}
        />
        <div className="flex gap-1 items-end">
          <Label htmlFor={name}>
            {label}{' '}
            {appliedRules?.required?.value === 'true' && (
              <span className="required text-red-500">
                * <span className="sr-only">(required)</span>
              </span>
            )}
          </Label>
        </div>
      </div>
      {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
    </Width>
  )
}
