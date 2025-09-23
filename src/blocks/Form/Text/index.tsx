import type { TextField } from '@payloadcms/plugin-form-builder/types'
import { type FieldErrorsImpl, type FieldValues, type UseFormRegister } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'

export const Text: React.FC<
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
  errors,
  label,
  register,
  rules,
  localName,
  width,
  placeholder,
  disabled,
}) => {
  const appliedRules = mapRules(rules)

  return (
    <Width width={width}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          <Label htmlFor={name}>
            {label}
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
          type="text"
          placeholder={placeholder}
          {...register(name, appliedRules)}
          disabled={disabled}
        />
      </div>
      {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
    </Width>
  )
}
