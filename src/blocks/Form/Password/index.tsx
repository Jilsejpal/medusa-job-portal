import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'
import React, { useState } from 'react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Error } from '../Error'
import { Width } from '../Width'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'
import { Eye, EyeSlash } from '@medusajs/icons'

export const Password: React.FC<{
  name: string
  defaultValue?: string
  width: number
  register: UseFormRegister<FieldValues>
  errors: Partial<FieldErrorsImpl>
  rules: RulesFromPayload
  label: string
  localName: string
  placeholder: string
  disabled: boolean
}> = ({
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
  const [showPassword, setShowPassword] = useState(false)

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
        <div className="relative">
          <Input
            defaultValue={defaultValue}
            id={name}
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            {...register(name, appliedRules)}
            disabled={disabled}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
            tabIndex={-1} // prevents button from being in form tab cycle
          >
            {showPassword ? <EyeSlash /> : <Eye />}
          </button>
        </div>
        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
