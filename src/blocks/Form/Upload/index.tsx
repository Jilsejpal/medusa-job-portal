import React, { useRef } from 'react'
import { FileUploadField, FileUploadFieldRef } from './upload'
import { Control, Controller, type FieldErrorsImpl } from 'react-hook-form'
import { RulesFromPayload } from '../Component'
import { Label } from '@/components/ui/label'
import { Error } from '../Error'
import { Width } from '../Width'
import { mapRules } from '@/utilities/rules'

const Upload = ({
  name,
  errors,
  label,
  rules,
  localName,
  width,
  multiple,
  allowedFileTypes,
  control,
  disabled,
  ...props
}: {
  name: string
  label: string
  errors: Partial<FieldErrorsImpl>
  rules: RulesFromPayload
  localName: string
  width: string
  multiple: boolean
  control: Control
  allowedFileTypes: string[]
  disabled: boolean
}) => {
  const appliedRules = mapRules(rules)
  const fileUploadFieldRef = useRef<FileUploadFieldRef>(null)
  const accept = allowedFileTypes.join(',')
  return (
    <Width width={width} className="flex flex-col gap-2">
      <Label className="text-black font-semibold" htmlFor={name}>
        {label}{' '}
        {appliedRules?.required?.value === 'true' && (
          <span className="required text-red-500">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Controller
        name={name}
        rules={{
          required: {
            value: Boolean(appliedRules?.required?.value),
            message: appliedRules?.required?.message,
          },
        }}
        control={control}
        render={({ field }) => (
          <FileUploadField
            label={label}
            multiple={multiple}
            ref={fileUploadFieldRef}
            value={field.value}
            onChange={field.onChange}
            accept={accept}
            disabled={disabled}
          />
        )}
      />
      <Error errors={errors} name={localName || name} />
    </Width>
  )
}

export default Upload
