import React from 'react'
import { Control, Controller, FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'
import { Width } from '../Width'
import RichTextEditor from '@/blocks/Form/RichText/lexical-editor/rich-text-editor'
import { Label } from '@/components/ui/label'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'
type Props = {
  name: string
  errors: FieldErrorsImpl
  label: string
  register: UseFormRegister<FieldValues>
  localName: string
  width: string
  placeholder: string
  disabled: boolean
  control: Control<FieldValues>
  rules: RulesFromPayload
}

const RichText = ({ name, control, errors, label, width, placeholder, disabled, rules }: Props) => {
  const nullValue = {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,

      children: [
        {
          type: 'paragraph',
          format: '',
          indent: 0,
          version: 1,

          children: [],
          direction: null,
          textStyle: '',
          textFormat: 0,
        },
      ],
      direction: null,
    },
  }
  const appliedRules = mapRules(rules)
  return (
    <Width width={width}>
      <div className="flex flex-col gap-2">
        <Label htmlFor={name}>
          {label}{' '}
          {appliedRules?.required?.value === 'true' && (
            <span className="required text-red-500">
              * <span className="sr-only">(required)</span>
            </span>
          )}
        </Label>
        <Controller
          name={name}
          control={control}
          rules={appliedRules}
          render={({ field }) => (
            <RichTextEditor
              value={
                field.value
                  ? typeof field.value === 'string'
                    ? field.value
                    : JSON.stringify(field.value)
                  : JSON.stringify(nullValue)
              }
              onChange={field.onChange}
              placeholder={placeholder}
              disabled={disabled}
            />
          )}
        />
        {errors[name] && <span className="text-red-500">{errors[name]?.message as string}</span>}
      </div>
    </Width>
  )
}

export default RichText
