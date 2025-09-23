import type { TextField } from '@payloadcms/plugin-form-builder/types'
import { Input } from '@/components/ui/input'
import React from 'react'
import { Width } from '../Width'
import { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Error } from '../Error'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'

export const Date: React.FC<
  TextField & {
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
  width,
  rules,
  errors,
  register,
  label,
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
        <Input
          defaultValue={defaultValue}
          id={name}
          type="date"
          placeholder={placeholder}
          // {...field}
          {...register(name, appliedRules)}
          disabled={disabled}
        />

        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
