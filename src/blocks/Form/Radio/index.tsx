import type { SelectField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl } from 'react-hook-form'
import React from 'react'
import { Controller } from 'react-hook-form'
import { Width } from '../Width'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Error } from '../Error'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'

export const Radio: React.FC<
  SelectField & {
    control: Control
    errors: Partial<FieldErrorsImpl>
    rules: RulesFromPayload
    localName: string
  }
> = ({
  name,
  control,
  label,
  options,
  rules,
  errors,
  width,
  defaultValue,
  localName,
  // ...field
}) => {
  const appliedRules = mapRules(rules)

  return (
    <Width width={width}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          <Label htmlFor={name}>{label}</Label>
          {appliedRules?.required?.value === 'true' && (
            <span className="required text-red-500">
              * <span className="sr-only">(required)</span>
            </span>
          )}
        </div>
        <Controller
          control={control}
          defaultValue={defaultValue}
          name={name}
          render={({ field: { onChange, value } }) => {
            return (
              <RadioGroup onValueChange={onChange} value={value} className="flex  gap-4">
                {options?.map(({ label: optionLabel, value: optionValue }) => (
                  <div key={optionValue} className="flex items-center space-x-2">
                    <RadioGroupItem value={optionValue} id={`${name}-${optionValue}`} />
                    <Label htmlFor={`${name}-${optionValue}`}>{optionLabel}</Label>
                  </div>
                ))}
              </RadioGroup>
            )
          }}
          rules={appliedRules}
          // {...field}
        />
        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
