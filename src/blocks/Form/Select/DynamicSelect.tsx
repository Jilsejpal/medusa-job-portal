import React, { useEffect, useState, useRef, useMemo } from 'react'
import { Controller, Control, FieldErrorsImpl } from 'react-hook-form'
import { Width } from '../Width'
import { Error } from '../Error'
import { Label } from '@/components/ui/label'
import { mapRules } from '@/utilities/rules'
import { RulesFromPayload } from '../Component'
import MultiSelect, { Option } from '@/components/ui/multiselect'
import { Command, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { getSalarySortKey } from '@/utilities/getSalarySortKey'
import { cn } from '@/utilities/ui'
import { XMark } from '@medusajs/icons'

interface DynamicSelectProps {
  slug: string
  name: string
  label: string
  control: Control<any>
  errors: Partial<FieldErrorsImpl>
  rules: RulesFromPayload
  localName: string
  placeholder: string
  width?: number
  allowMultiple?: boolean
  optionLabelField?: string
  disabled: boolean
}

export const DynamicSelect: React.FC<DynamicSelectProps> = ({
  slug,
  name,
  label,
  control,
  errors,
  rules,
  localName,
  placeholder,
  width,
  allowMultiple = false,
  optionLabelField = 'title',
  disabled,
}) => {
  const [options, setOptions] = useState<Option[]>([])
  const [loading, setLoading] = useState(false)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [searchValue, setSearchValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState<Option | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const appliedRules = mapRules(rules)

  useEffect(() => {
    setLoading(true)
    setFetchError(null)
    const fetchOptions = async () => {
      try {
        const res = await fetch(`/api/collection/${slug}`)
        const resJson = await res.json()
        if (!res.ok || resJson.error) {
          throw { message: resJson.error || `Failed to fetch: ${res.status}` }
        }
        const opts = (resJson?.docs || resJson || []).map((entry: any) => ({
          label: entry[optionLabelField] || entry.title || entry.name || entry.id,
          value: entry.id,
        }))

        const sortedData = () => {
          const items = opts ? [...opts] : []
          if (slug === 'salaryRange') {
            return items.sort((a, b) => {
              const aKey = getSalarySortKey(a.label)
              const bKey = getSalarySortKey(b.label)
              if (aKey === bKey) {
                return String(a.label).localeCompare(String(b.label), undefined, {
                  sensitivity: 'base',
                })
              }
              return aKey - bKey
            })
          }
          return items.sort((a, b) =>
            String(a.label).localeCompare(String(b.label), undefined, {
              sensitivity: 'base',
            }),
          )
        }

        setOptions(sortedData())
      } catch (err: any) {
        setFetchError(err.message || 'Failed to fetch options')
        setOptions([])
      } finally {
        setLoading(false)
      }
    }
    fetchOptions()
  }, [slug, optionLabelField])

  // Filter options based on search value
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchValue.toLowerCase()),
  )

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  if (allowMultiple) {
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
          {fetchError && <div className="text-red-500 text-sm mb-2">{fetchError}</div>}
          {!loading && !fetchError && options.length === 0 ? (
            <div className="p-2 text-center text-sm bg-white rounded-lg border border-black">
              No options
            </div>
          ) : (
            <Controller
              control={control}
              name={name}
              defaultValue={[]}
              render={({ field: { onChange, value } }) => (
                <MultiSelect
                  options={options}
                  value={options.filter((opt) => value?.includes?.(opt.value))}
                  onChange={(selected) => onChange(selected.map((opt) => opt.value))}
                  placeholder={placeholder}
                  loadingIndicator={
                    <div className="p-2 text-center text-sm text-gray-500">Loading...</div>
                  }
                  emptyIndicator={
                    <div className="p-2 text-center text-sm text-gray-500">No options</div>
                  }
                  disabled={loading || disabled}
                  className="w-full px-3 py-2"
                  inputProps={{
                    className: 'outline-none',
                  }}
                />
              )}
              rules={appliedRules}
            />
          )}
          {(errors[name] || errors[localName]) && (
            <Error errors={errors} name={localName || name} />
          )}
        </div>
      </Width>
    )
  }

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
        {fetchError && <div className="text-red-500 text-sm mb-2">{fetchError}</div>}
        {!loading && !fetchError && options.length === 0 ? (
          <div className="p-2 text-center text-sm bg-white rounded-lg border border-black">
            No options
          </div>
        ) : (
          <Controller
            control={control}
            defaultValue={''}
            name={name}
            render={({ field: { onChange, value } }) => {
              // Find the selected option for display
              const currentSelected = options.find((opt) => opt.value === value)

              return (
                <div className="relative" ref={dropdownRef}>
                  <Command className="w-full rounded-full">
                    <div
                      className={cn(
                        'border-black focus-within:border-primary focus-within:ring-primary/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive relative min-h-[38px] rounded-full border text-sm transition-[color,box-shadow] outline-none focus-within:ring-[1px] has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50',
                        'px-3 py-2 cursor-text',
                        disabled && 'opacity-50 cursor-not-allowed',
                      )}
                      onClick={() => {
                        if (!disabled) {
                          setIsOpen(!isOpen)
                        }
                      }}
                    >
                      {currentSelected ? (
                        <div className="flex items-center justify-between">
                          <span>{currentSelected.label}</span>
                          {!disabled && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedOption(null)
                                onChange('')
                                setSearchValue('')
                              }}
                              className="text-muted-foreground/80 hover:text-foreground p-1 rounded"
                            >
                              <XMark />
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">{placeholder}</span>
                      )}
                    </div>

                    {isOpen && (
                      <div className="absolute top-full left-0 right-0 z-10 mt-1">
                        <div className="border border-input bg-popover shadow-lg rounded-lg">
                          <CommandInput
                            placeholder="Search options..."
                            value={searchValue}
                            onValueChange={setSearchValue}
                            className="border-0 focus:ring-0"
                          />
                          <CommandList className="max-h-60 overflow-auto p-2">
                            {loading ? (
                              <div className="p-2 text-center text-sm text-gray-500">
                                Loading...
                              </div>
                            ) : filteredOptions.length === 0 ? (
                              <div className="p-2 text-center text-sm text-gray-500">
                                No options found
                              </div>
                            ) : (
                              filteredOptions.map((option) => (
                                <CommandItem
                                  key={option.value}
                                  value={option.value}
                                  onSelect={() => {
                                    setSelectedOption(option)
                                    onChange(Number(option.value))
                                    setIsOpen(false)
                                    setSearchValue('')
                                  }}
                                  className="cursor-pointer"
                                >
                                  {option.label}
                                </CommandItem>
                              ))
                            )}
                          </CommandList>
                        </div>
                      </div>
                    )}
                  </Command>
                </div>
              )
            }}
            rules={appliedRules}
          />
        )}
        {(errors[name] || errors[localName]) && <Error errors={errors} name={localName || name} />}
      </div>
    </Width>
  )
}
