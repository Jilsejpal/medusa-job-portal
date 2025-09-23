import React from 'react'
import { DynamicSelect } from '../Select/DynamicSelect'

type Props = {
  name: string
  label: string
  control: any
  errors: any
  width: number
  rules?: any
  slug: string
  allowMultiple: boolean
  optionLabelField: string
  disabled: boolean
}

const ListEntries = ({
  name,
  label,
  slug,
  allowMultiple,
  control,
  errors,
  width,
  rules: rulesFromPayload,
  optionLabelField,
  disabled,
}: Props) => {
  return (
    <>
      <DynamicSelect
        slug={slug}
        name={name}
        label={label}
        control={control}
        errors={errors}
        rules={rulesFromPayload}
        localName={name}
        placeholder={label}
        allowMultiple={allowMultiple}
        optionLabelField={optionLabelField}
        width={width}
        disabled={disabled}
      />
    </>
  )
}

export default ListEntries
