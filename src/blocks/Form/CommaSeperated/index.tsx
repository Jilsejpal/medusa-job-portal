'use client'

import { Tag, TagInput } from 'emblor'
import { Label } from '@/components/ui/label'
import { Width } from '../Width'
import { mapRules } from '@/utilities/rules'
import { Error } from '../Error'
import { Control, FieldErrorsImpl, FieldValues, Controller } from 'react-hook-form'
import { RulesFromPayload } from '../Component'
import { Dispatch, SetStateAction } from 'react'

export const CommaSeperated: React.FC<{
  errors: Partial<FieldErrorsImpl>
  rules: RulesFromPayload
  localName: string
  blockName?: string
  label?: string
  name: string
  width?: number
  disabled: boolean
  placeholder?: string
  control: Control<FieldValues>
}> = ({ name, width, errors, rules, label, localName, disabled, placeholder, control }) => {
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

        <Controller
          control={control}
          name={name}
          rules={appliedRules}
          render={({ field }) => {
            // normalize form value -> tags for TagInput
            const tags: Tag[] = Array.isArray(field.value)
              ? field.value.map((x: { value?: string; id?: string }) => ({
                  id: x.id ?? x.value ?? '',
                  text: x.value ?? '',
                }))
              : []
            const setTags = (newTags: Tag[]) => {
              // transform UI tags -> form value
              const transformed = newTags?.map((tag) => ({
                value: tag.text,
              }))
              field.onChange(transformed)
            }

            return (
              <TagInput
                id={name}
                tags={tags}
                setTags={setTags as Dispatch<SetStateAction<Tag[]>>}
                placeholder={placeholder || `Add ${label}`}
                styleClasses={{
                  inlineTagsContainer:
                    'min-h-8 py-2 border-input rounded-2xl border border-foreground bg-white shadow-xs transition-[color,box-shadow] focus-within:border-primary outline-none focus-within:ring-[0.5px] focus-within:ring-primary/50 gap-1',
                  input: 'shadow-none',
                  tag: {
                    body: 'h-7 relative bg-background border border-input hover:bg-background rounded-xl font-medium text-xs ps-2 pe-7',
                    closeButton:
                      'absolute -inset-y-px -end-px p-0 rounded-e-md flex size-7 transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] text-muted-foreground/80 hover:text-foreground',
                  },
                }}
                activeTagIndex={null}
                setActiveTagIndex={() => {}}
                disabled={disabled}
              />
            )
          }}
        />

        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
