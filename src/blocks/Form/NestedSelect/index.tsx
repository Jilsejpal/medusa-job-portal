'use client'

import type React from 'react'
import { useCallback, useState } from 'react'
import { Controller } from 'react-hook-form'
import { Width } from '../Width'
import { Label } from '@/components/ui/label'
import { Error } from '../Error'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Badge } from '@/components/ui/badge'
import { mapRules } from '@/utilities/rules'
import { CustomButton } from '@/components/CustomButton'
import { XMark } from '@medusajs/icons'
// import { CustomButton } from '@/components/CustomButton'

interface SubChild {
  id: string
  type: string
}

interface Child {
  id: string
  type: string
  subChild: SubChild[]
}

interface Parent {
  id: string
  type: string
  child: Child[]
}

interface NestedSelectProps {
  name: string
  label: string
  parent: Parent[]
  allowMultiple?: boolean | null
  width?: number | string | null
  errors: any
  control: any
  rules: any
  localName: string
  placeholder?: string | null
  disabled?: boolean
}

const buildPath = (p: string, c?: string, s?: string) => {
  let path = p.trim()
  if (c) path += ` < ${c.trim()}`
  if (s) path += ` < ${s.trim()}`
  return path
}

const SelectionItem: React.FC<{
  label: string
  value: string
  level: number
  checked?: boolean
  onCheck?: (val: string, checked: boolean) => void
  radio?: boolean
  selected?: boolean
  onSelect?: (val: string) => void
  disabled?: boolean
  hasChildren?: boolean
}> = ({ label, value, level, checked, onCheck, radio, selected, onSelect, disabled }) => {
  const paddingLeft = level * 16 + 8

  return (
    <div
      className={`flex flex-1 items-center gap-3 py-2 px-2 rounded-md hover:bg-muted/50 transition-colors ${
        checked || selected ? 'bg-muted' : ''
      }`}
      style={{ paddingLeft }}
    >
      {radio ? (
        <RadioGroupItem value={value} id={value} disabled={disabled} className="shrink-0" />
      ) : (
        <Checkbox
          checked={checked}
          onCheckedChange={(checked) => onCheck && onCheck(value, !!checked)}
          id={value}
          disabled={disabled}
          className="shrink-0"
        />
      )}

      <Label
        htmlFor={value}
        className={`flex-1 cursor-pointer text-sm ${
          level === 0 ? 'font-medium' : level === 1 ? 'font-normal' : 'text-muted-foreground'
        }`}
        onClick={radio && onSelect ? () => onSelect(value) : undefined}
      >
        {label}
      </Label>
    </div>
  )
}

const SelectedItems: React.FC<{
  selected: string[]
  onRemove: (value: string) => void
  disabled?: boolean
}> = ({ selected, onRemove, disabled }) => {
  if (selected.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 p-3 rounded-xl border border-black">
      {selected.map((item) => (
        <Badge key={item} variant="outline" className="flex items-center gap-1">
          <span className="text-xs">{item}</span>
          {!disabled && (
            <CustomButton
              variant={'ghost'}
              size={'icon'}
              type="button"
              className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground rounded-md"
              onClick={() => onRemove(item)}
            >
              <XMark className="h-3 w-3" />
            </CustomButton>
          )}
        </Badge>
      ))}
    </div>
  )
}

const NestedTree: React.FC<{
  data: Parent[]
  selected: string[]
  onCheck: (val: string, checked: boolean) => void
  radio?: boolean
  onSelect?: (val: string) => void
  disabled?: boolean
}> = ({ data, selected, onCheck, radio, onSelect, disabled }) => {
  const [openItems, setOpenItems] = useState<string[]>([])

  return (
    <div className="border border-black rounded-xl">
      <Accordion type="multiple" value={openItems} onValueChange={setOpenItems}>
        {data.map((parent) => {
          const parentValue = buildPath(parent.type)
          const parentChecked = selected.includes(parentValue)
          const hasChildren = parent.child && parent.child.length > 0

          if (!hasChildren) {
            return (
              <div key={parent.id} className="px-4 py-2 border-b last:border-b-0">
                <SelectionItem
                  label={parent.type}
                  value={parentValue}
                  level={0}
                  checked={parentChecked}
                  onCheck={onCheck}
                  radio={radio}
                  selected={selected[0] === parentValue}
                  onSelect={onSelect}
                  disabled={disabled}
                />
              </div>
            )
          }

          return (
            <AccordionItem key={parent.id} value={`parent-${parent.id}`} className="border-b-0">
              <div className="px-4 py-2">
                <div className="flex items-center justify-between">
                  <SelectionItem
                    label={parent.type}
                    value={parentValue}
                    level={0}
                    checked={parentChecked}
                    onCheck={onCheck}
                    radio={radio}
                    selected={selected[0] === parentValue}
                    onSelect={onSelect}
                    disabled={disabled}
                  />
                  <AccordionTrigger className="hover:no-underline p-2 flex-0"></AccordionTrigger>
                </div>
              </div>

              <AccordionContent className="pb-2">
                <div className="space-y-1">
                  {parent.child.map((child) => {
                    const childValue = buildPath(parent.type, child.type)
                    const childChecked = selected.includes(childValue)
                    const hasSubChildren = child.subChild && child.subChild.length > 0

                    if (!hasSubChildren) {
                      return (
                        <div key={child.id} className="px-4">
                          <SelectionItem
                            label={child.type}
                            value={childValue}
                            level={1}
                            checked={childChecked}
                            onCheck={onCheck}
                            radio={radio}
                            selected={selected[0] === childValue}
                            onSelect={onSelect}
                            disabled={disabled}
                          />
                        </div>
                      )
                    }

                    return (
                      <AccordionItem
                        key={child.id}
                        value={`child-${child.id}`}
                        className="border-b-0"
                      >
                        <div className="px-4">
                          <div className="flex items-center justify-between">
                            <SelectionItem
                              label={child.type}
                              value={childValue}
                              level={1}
                              checked={childChecked}
                              onCheck={onCheck}
                              radio={radio}
                              selected={selected[0] === childValue}
                              onSelect={onSelect}
                              disabled={disabled}
                            />
                            <AccordionTrigger className="hover:no-underline p-2 flex-0"></AccordionTrigger>
                          </div>
                        </div>

                        <AccordionContent className="pb-2">
                          <div className="space-y-1">
                            {child.subChild.map((subChild) => {
                              const subValue = buildPath(parent.type, child.type, subChild.type)
                              const subChecked = selected.includes(subValue)

                              return (
                                <div key={subChild.id} className="px-4">
                                  <SelectionItem
                                    label={subChild.type}
                                    value={subValue}
                                    level={2}
                                    checked={subChecked}
                                    onCheck={onCheck}
                                    radio={radio}
                                    selected={selected[0] === subValue}
                                    onSelect={onSelect}
                                    disabled={disabled}
                                  />
                                </div>
                              )
                            })}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}

const NestedSelect: React.FC<NestedSelectProps> = ({
  name,
  label,
  parent,
  allowMultiple,
  width,
  errors,
  control,
  rules,
  localName,
  placeholder,
  disabled,
}) => {
  const appliedRules = mapRules(rules)

  const handleCheck = useCallback(
    (selected: string[], onChange: (val: string) => void, val: string, checked: boolean) => {
      let newSelected: string[]
      if (checked) {
        newSelected = [...selected, val]
      } else {
        newSelected = selected.filter((v) => v !== val)
      }
      const formatted = newSelected.join(' || ')
      onChange(formatted)
    },
    [],
  )

  const handleRemove = useCallback(
    (selected: string[], onChange: (val: string) => void, valueToRemove: string) => {
      const newSelected = selected.filter((v) => v !== valueToRemove)
      const formatted = newSelected.join(' || ')
      onChange(formatted)
    },
    [],
  )

  return (
    <Width width={typeof width === 'number' || typeof width === 'string' ? width : undefined}>
      <div className="flex flex-col gap-3">
        <div className="flex gap-1">
          <Label htmlFor={name}>{label}</Label>
          {appliedRules?.required?.value === 'true' && (
            <span className="required text-red-500">
              * <span className="sr-only">(required)</span>
            </span>
          )}
        </div>

        <Controller
          control={control}
          name={name}
          defaultValue={allowMultiple ? '' : ''}
          rules={appliedRules}
          render={({ field: { onChange, value } }) => {
            const selected =
              allowMultiple && typeof value === 'string'
                ? value
                    .split('||')
                    .map((v) => v.trim())
                    .filter(Boolean)
                : value
                  ? [value.trim()]
                  : []

            return (
              <div className="space-y-3">
                {allowMultiple && selected.length > 0 && (
                  <SelectedItems
                    selected={selected}
                    onRemove={(val) => handleRemove(selected, onChange, val)}
                    disabled={disabled}
                  />
                )}

                {allowMultiple ? (
                  <NestedTree
                    data={parent}
                    selected={selected}
                    onCheck={(val, checked) => handleCheck(selected, onChange, val, checked)}
                    radio={false}
                    disabled={disabled}
                  />
                ) : (
                  <RadioGroup
                    value={selected[0] || ''}
                    onValueChange={onChange}
                    disabled={disabled}
                  >
                    <NestedTree
                      data={parent}
                      selected={selected}
                      onCheck={() => {}}
                      radio={true}
                      onSelect={onChange}
                      disabled={disabled}
                    />
                  </RadioGroup>
                )}

                {placeholder && selected.length === 0 && (
                  <p className="text-sm text-muted-foreground px-3 py-2">{placeholder}</p>
                )}
              </div>
            )
          }}
        />

        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}

export default NestedSelect
