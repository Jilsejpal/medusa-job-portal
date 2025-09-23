import type { TextField } from '@payloadcms/plugin-form-builder/types'
import React from 'react'
import { Width } from '../Width'
import { Textarea as TextAreaComponent } from '@/components/ui/textarea'
import { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'
import { Error } from '../Error'
import { Label } from '@/components/ui/label'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'

export const Textarea: React.FC<
  TextField & {
    rows?: number
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
    rules: RulesFromPayload
    localName: string
    placeholder: string
    disabled: boolean
  }
> = ({
  name,
  defaultValue,
  rows = 6,
  width,
  register,
  rules,
  errors,
  label,
  localName,
  placeholder,
  disabled,
  // ...field
}) => {
  const applyRules = mapRules(rules)
  return (
    <Width width={width}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          <Label htmlFor={name}>
            {label}{' '}
            {applyRules?.required?.value === 'true' && (
              <span className="required text-red-500">
                * <span className="sr-only">(required)</span>
              </span>
            )}
          </Label>
        </div>
        <TextAreaComponent
          defaultValue={defaultValue}
          id={name}
          rows={rows}
          placeholder={placeholder}
          // {...field}
          {...register(name, applyRules)}
          disabled={disabled}
        />
      </div>
      {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
    </Width>
  )
}
