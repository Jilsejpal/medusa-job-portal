import type { SelectField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl } from 'react-hook-form'
import React, { useEffect, useState } from 'react'
import { Controller, useWatch } from 'react-hook-form'
import { Width } from '../Width'
import {
  Select as SelectComponent,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Error } from '../Error'
import { Label } from '@/components/ui/label'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'
import MultiSelect, { Option } from '@/components/ui/multiselect'

export const Select: React.FC<
  SelectField & {
    control: Control
    errors: Partial<FieldErrorsImpl>
    rules: RulesFromPayload
    localName: string
    placeholder: string
    disabled: boolean
    allowMultiple: boolean
  }
> = ({
  name,
  control,
  label,
  options,
  width,
  defaultValue,
  errors,
  rules,
  localName,
  placeholder,
  disabled,
  allowMultiple,
  // ...field
}) => {
  const appliedRules = mapRules(rules)

  // Use useWatch to make the component reactive to form value changes
  const watchedValue = useWatch({
    control,
    name,
    defaultValue,
  })
  // Force re-render when value changes
  const [renderKey, setRenderKey] = useState(0)

  useEffect(() => {
    setRenderKey((prev) => prev + 1)
  }, [watchedValue])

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
            if (allowMultiple) {
              // Handle multiple selection with MultipleSelector component
              const selectedValues = Array.isArray(value)
                ? value
                : value
                  ? value.split(',').filter(Boolean)
                  : []
              const selectedOptions = options.filter((option) =>
                selectedValues.includes(option.value),
              )

              // Convert SelectField options to Option type
              const convertedOptions: Option[] = options.map((option) => ({
                value: option.value,
                label: option.label,
              }))

              const convertedSelectedOptions: Option[] = selectedOptions.map((option) => ({
                value: option.value,
                label: option.label,
              }))

              return (
                <MultiSelect
                  key={renderKey}
                  options={convertedOptions}
                  value={convertedSelectedOptions}
                  onChange={(selected: Option[]) =>
                    onChange(selected.map((opt: Option) => opt.value))
                  }
                  placeholder={placeholder}
                  disabled={disabled}
                  loadingIndicator={
                    <div className="p-2 text-center text-sm text-gray-500">Loading...</div>
                  }
                  emptyIndicator={
                    <div className="p-2 text-center text-sm text-gray-500">No options</div>
                  }
                  className="w-full px-3 py-2"
                  inputProps={{
                    className: 'outline-none',
                  }}
                />
              )
            } else {
              // Handle type mismatches by converting both values to strings for comparison
              const controlledValue = options.find((option) => {
                // Convert both values to strings for comparison to handle type mismatches
                const optionValueStr = String(option.value)
                const fieldValueStr = String(value)
                return optionValueStr === fieldValueStr
              })

              // Use the actual field value for the select, not the found option value
              // This ensures the select shows the correct value even if types don't match exactly
              const selectValue = controlledValue ? controlledValue.value : value

              return (
                <SelectComponent
                  key={renderKey}
                  onValueChange={(val) => onChange(val)}
                  value={selectValue}
                  disabled={disabled}
                >
                  <SelectTrigger className="w-full" id={name}>
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map(({ label, value }) => {
                      return (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </SelectComponent>
              )
            }
          }}
          rules={appliedRules}
          // {...field}
        />
        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
