'use client'
import { Button } from '@/components/ui/button'
import React, { useEffect } from 'react'
import { Control, FieldValues, useFieldArray, UseFormRegister } from 'react-hook-form'
import { getUiFields } from '../fields'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'

// import { CustomButton } from '@/components/CustomButton'
import { Width } from '../Width'
import { CustomButton } from '@/components/CustomButton'
import { Plus, Trash } from '@medusajs/icons'
type Props = {
  name: string
  label: string
  register: UseFormRegister<FieldValues>
  rules: RulesFromPayload
  control: Control<any>
  blocks: any[]
  errors: any
  width: number | string
  disabled: boolean
}

const FieldArray = ({
  name,
  label,
  control,
  register,
  rules: rulesFromPayload,
  blocks,
  errors,
  width,
  disabled,
}: Props) => {
  const rules = mapRules(rulesFromPayload)
  const { fields, append, remove } = useFieldArray({
    control,
    name,
    rules,
  })
  const arrayError = errors?.[name]?.root
  const isRequired = !!rules?.required

  // Append a default item if required and fields are empty
  useEffect(() => {
    if (isRequired && fields.length === 0) {
      append(Object.fromEntries(blocks.map((block) => [block.name, block.defaultValue ?? ''])))
    }
  }, [isRequired, fields.length, append, blocks])

  return (
    <Width width={width}>
      <div className="flex flex-col gap-4">
        <div className="font-semibold text-lg">{label}</div>

        {fields.map((item, index) => (
          <div key={item.id} className="flex flex-wrap sm:p-5 p-2 py-8 border rounded-xl relative">
            {/* <div className="grid md:grid-cols-2 gap-4 flex-1"> */}
            <>
              {blocks.map((block) => {
                if ('draft' in block && block.draft) {
                  return null
                }
                const Field = getUiFields[block.blockType as keyof typeof getUiFields]
                if (!Field) return null
                return (
                  <Field
                    key={block.id}
                    {...block}
                    name={`${name}[${index}].${block.name}`}
                    localName={block.name}
                    control={control}
                    register={register}
                    errors={
                      errors?.[name]?.[index]?.[block.name]
                        ? { [block.name]: errors[name]?.[index]?.[block.name] }
                        : {}
                    }
                    disabled={block.disabled}
                  />
                )
              })}
            </>
            {(!isRequired || index !== 0) && (
              <Button
                variant="ghost"
                type="button"
                onClick={() => remove(index)}
                className="absolute top-3 right-3 rounded-full p-2"
                disabled={disabled}
              >
                <Trash className="w-5 aspect-square text-destructive" />
              </Button>
            )}
          </div>
        ))}

        <CustomButton
          type="button"
          className="w-full rounded-2xl"
          onClick={() =>
            append(
              Object.fromEntries(blocks.map((block) => [block.name, block.defaultValue || ''])),
            )
          }
          disabled={disabled}
        >
          Add New <Plus />
        </CustomButton>
        {arrayError?.message && (
          <div className="mt-2 text-red-500 text-sm">
            {arrayError?.message || 'This field is required'}
          </div>
        )}
      </div>
    </Width>
  )
}

export default FieldArray
