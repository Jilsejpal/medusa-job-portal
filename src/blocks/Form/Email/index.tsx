import type { EmailField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'
import { Error } from '../Error'
import { Width } from '../Width'
import { RulesFromPayload } from '../Component'
import { mapRules } from '@/utilities/rules'

export const Email: React.FC<
  EmailField & {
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
  register,
  errors,
  rules,
  label,
  localName,
  placeholder,
  disabled,
}) => {
  const appliedRules = mapRules(rules)
  return (
    <Width width={width}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-1 h-4">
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
          <Input
            defaultValue={defaultValue}
            id={name}
            type="email"
            placeholder={placeholder}
            {...register(name, appliedRules)}
            disabled={disabled}
          />
          {(errors[name] || errors[localName]) && (
            <Error errors={errors} name={localName || name} />
          )}
        </div>
      </div>
    </Width>
  )
}
