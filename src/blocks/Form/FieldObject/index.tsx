import React from 'react'
import { Width } from '../Width'
import { getUiFields } from '../fields'
import { useFormContext } from 'react-hook-form'
// import { CustomButton } from '@/components/CustomButton'
import { mapRules } from '@/utilities/rules'

import { CustomButton } from '@/components/CustomButton'
import { Trash } from '@medusajs/icons'

const FieldsBlock: React.FC<{
  name: string
  blocks: any[]
  control: any
  register: any
  errors: any
  isRequired: boolean
  onDelete: () => void
  disabled: boolean
  showFields: boolean
}> = ({ name, blocks, control, register, errors, isRequired, onDelete, disabled, showFields }) => (
  <div className="flex flex-wrap sm:p-5 p-2 py-8 border rounded-xl relative">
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
          name={`${name}.${block.name}`}
          localName={block.name}
          control={control}
          register={register}
          rules={block.rules}
          errors={errors?.[name]?.[block.name] ? { [block.name]: errors[name]?.[block.name] } : {}}
          disabled={block.disabled}
        />
      )
    })}

    {isRequired === false && showFields === false && (
      <CustomButton
        variant="ghost"
        type="button"
        onClick={onDelete}
        className="absolute top-3 right-3 rounded-full p-2 hover:bg-white"
        disabled={disabled}
      >
        <Trash className="w-5 aspect-square text-destructive" />
      </CustomButton>
    )}
  </div>
)

type Props = {
  name: string
  label: string
  register: any
  control: any
  blocks: any[]
  errors: any
  width: number | string
  rules?: any
  disabled: boolean
}

const FieldObject = ({
  name,
  label,
  control,
  register,
  blocks,
  errors,
  width,
  rules: rulesFromPayload,
  disabled,
}: Props) => {
  const { setValue } = useFormContext()

  const rules = React.useMemo(() => mapRules(rulesFromPayload), [rulesFromPayload])
  const isRequired = !!rules?.required

  const [isManuallyAdded, setIsManuallyAdded] = React.useState(false)
  // const showFields = isRequired || isManuallyAdded
  const showFields = true

  const handleDelete = React.useCallback(() => {
    setValue(name, undefined)
    setIsManuallyAdded(false)
  }, [setValue, name])

  const handleAdd = React.useCallback(() => {
    setIsManuallyAdded(true)
  }, [])

  const objectError = errors?.[name]?.message || errors?.[name]?.root?.message

  return (
    <Width width={width}>
      <div className="flex flex-col gap-4">
        <div className="font-semibold text-lg">{label}</div>

        {!isRequired && !showFields && (
          <CustomButton type="button" className="w-full" onClick={handleAdd}>
            Add {label}
          </CustomButton>
        )}

        {showFields && (
          <FieldsBlock
            name={name}
            blocks={blocks}
            control={control}
            register={register}
            errors={errors}
            isRequired={isRequired}
            onDelete={handleDelete}
            disabled={disabled}
            showFields={showFields}
          />
        )}

        {objectError && <div className="mt-2 text-red-500 text-sm">{objectError}</div>}
      </div>
    </Width>
  )
}

export default FieldObject
