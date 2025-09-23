'use client'
import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import { useParams, useRouter } from 'next/navigation'
import React, { Fragment, useCallback, useState, useEffect, useMemo } from 'react'
import { useForm, FormProvider, FieldValues } from 'react-hook-form'
import RichText from '@/components/RichText'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { getUiFields } from './fields'
import { EditProfile, submitProfile } from '@/lib/data/profile'
// import { CustomButton } from '@/components/CustomButton'
import { useToast } from '@/hooks/use-toast'
import { isEmptyValue } from '@/utilities/cleanData'
import Spinner from '@/components/Spinner'
import { editJobPost, submitJobPost } from '@/lib/data/job'

import { postInquiryData } from '@/lib/data/contact'
import { postNewsletter } from '@/lib/data/newsletter'

import DataNotFound from '@/components/DataNotFound'
import FormBlockSkeleton from '@/components/Skeletons/FormBlockSkeleton'
import PreviewButton from '@/components/PreviewButton'
import { cn } from '@/utilities/ui'
import { CustomButton } from '@/components/CustomButton'

const fieldMap: Record<string, string> = {
  socialmedia: 'socialProfiles',
  project: 'projects',
  contact: 'contactDetails',
  companyInfo: 'companyInfo',
  contractorInfo: 'contractorInfo',
  'consultantInfo-freelancerInfo': 'consultantInfo-freelancerInfo',
  trainerInfo: 'trainerInfo',
  skills: 'skills',
  profileImage: 'profileImage',
  summary: 'summary',
  fullName: 'fullName',
  experience: 'experience',
  cvFile: 'cv',
}

// ——————————————————————————————————————————————————————————————————————————————
// Shared helpers
// ——————————————————————————————————————————————————————————————————————————————

const getNested = (obj: any, path: string) =>
  path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj)

const extractValue = (val: any) => {
  if (val && typeof val === 'object' && 'id' in val) return val.id
  return val
}

type ApplyFieldValuesParams = {
  fields: any[]
  source: any
  setValue: (name: any, value: any) => void
  map?: Record<string, string>
  exclude?: string[]
  resolveKey?: (rawName: string, source: any, map: Record<string, string>) => string
}

const defaultResolveKey: NonNullable<ApplyFieldValuesParams['resolveKey']> = (
  rawName,
  _source,
  map,
) => map[rawName] || rawName

const applyFieldValues = ({
  fields,
  source,
  setValue,
  map = fieldMap,
  exclude = [],
  resolveKey = defaultResolveKey,
}: ApplyFieldValuesParams) => {
  if (!source) return

  const effectiveFields = (fields || []).filter((f: any) => !exclude.includes(f.name))

  effectiveFields.forEach((f: any) => {
    const rawName = f.name
    const key = resolveKey(rawName, source, map)
    const value = getNested(source, key)

    setValue(rawName, value)

    // listEntries
    if (f.blockType === 'listEntries') {
      if (f.allowMultiple) {
        if (Array.isArray(value)) {
          setValue(
            rawName,
            value.map((v) => extractValue(v)),
          )
        } else {
          setValue(rawName, value ? [extractValue(value)] : [])
        }
      } else {
        setValue(rawName, extractValue(value))
      }
      return
    }

    // fieldObject / fieldArray
    if (
      (f.blockType === 'fieldObject' || f.blockType === 'fieldArray') &&
      Array.isArray(f.blocks)
    ) {
      f.blocks.forEach((sub: any) => {
        if (Array.isArray(value)) {
          if (f.blockType === 'fieldObject') {
            const item = value[0] || {}
            setValue(`${rawName}.${sub.name}`, extractValue(item?.[sub.name]))
          } else {
            value.forEach((item: any, i: number) => {
              setValue(`${rawName}.${i}.${sub.name}`, extractValue(item?.[sub.name]))
            })
          }
        } else if (typeof value === 'object' && value !== null) {
          if (sub.blockType === 'listEntries') {
            const subValue = value?.[sub.name]
            if (sub.allowMultiple) {
              if (Array.isArray(subValue)) {
                setValue(
                  `${rawName}.${sub.name}`,
                  subValue.map((v) => extractValue(v)),
                )
              } else {
                setValue(`${rawName}.${sub.name}`, subValue ? [extractValue(subValue)] : [])
              }
            } else {
              setValue(`${rawName}.${sub.name}`, extractValue(subValue))
            }
          } else {
            setValue(`${rawName}.${sub.name}`, extractValue(value?.[sub.name]))
          }
        }
      })
    }
  })
}

// ✅ Function to get user
const getUser = async () => {
  const userRes = await fetch('/api/getUser')
  if (!userRes.ok) throw new Error('User not found')
  const { user } = await userRes.json()
  return user
}

// ✅ Function to get profile
const getProfile = async (email: string) => {
  const profileRes = await fetch('/api/collection/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      where: { and: [{ 'email.email': { equals: email } }] },
      limit: 1,
    }),
  })
  if (!profileRes.ok) throw new Error('Profile not found')
  const data = await profileRes.json()
  return data?.docs?.[0] || null
}

// ✅ Function to get jobPost
const getJobData = async (jobId: string) => {
  const jobDetailRes = await fetch(`/api/collection/jobPost`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      where: { and: [{ id: { equals: jobId } }] },
      limit: 1,
    }),
  })
  if (!jobDetailRes.ok) {
    throw new Error(`HTTP error! Status: ${jobDetailRes.status}`)
  }
  const jobDetail = await jobDetailRes.json()
  return jobDetail?.docs?.[0]
}

export type RulesFromPayload = {
  message?: string
  patternValue?: string
  requiredValue?: 'true' | 'false'
  type?: 'required' | 'minLength' | 'maxLength' | 'pattern'
  value?: string
}[]
export type FormBlockType = {
  blockName?: string
  blockType?: 'formBlock'
  enableIntro: boolean
  form: FormType
  introContent?: SerializedEditorState
}

export const FormBlock: React.FC<
  {
    id?: string
    className?: string
    variant?: 'default' | 'edit'
    profileData?: any
    userData?: any
    jobPostData?: any
  } & FormBlockType
> = (props) => {
  const {
    enableIntro,
    form: formFromProps,
    form: {
      id: formID,
      confirmationMessage,
      confirmationType,
      redirect,
      submitButtonLabel,
      title: type,
    } = {},
    introContent,
    className,
    variant = 'default',
    profileData,
    userData: user,
    jobPostData,
  } = props

  const { toast } = useToast()
  const formMethods = useForm<Record<string, any>>({
    defaultValues: formFromProps.fields,
  })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    setValue,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [currentProfileData, setCurrentProfileData] = useState<any>(null)

  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: string } | undefined>()
  const router = useRouter()
  const { id: JobId } = useParams()
  const slugField = useMemo(() => {
    return {
      name: 'slug',
      label: 'Slug',
      blockName: 'Profile Slug',
      rules: [
        {
          type: 'required',
          requiredValue: 'true',
          patternValue: null,
          value: null,
          message: 'Slug is Required.',
        },
        {
          type: 'pattern',
          patternValue: '^(?!.*--)(?!-)(?!\\d+$)[a-z0-9-]{3,40}(?<!-)$',
          requiredValue: null,
          message:
            'Must be 3–30 characters, only lowercase letters, numbers, or hyphens. Cannot start or end with a hyphen, no consecutive hyphens, and cannot be only numbers.',
          value: null,
        },
      ],
      blockType: 'text',
    } as const
  }, [])

  useEffect(() => {
    if (profileData && variant === 'edit') {
      const fields = [...formFromProps?.fields, slugField]
      applyFieldValues({
        fields,
        source: profileData,
        setValue,
        exclude: ['email'],
        resolveKey: (rawName, source, map) =>
          map[rawName] ||
          (source?.certifications && rawName in (source as any).certifications
            ? `certifications.${rawName}`
            : rawName),
      })
    }
  }, [profileData, variant, formFromProps?.fields, setValue, slugField])

  useEffect(() => {
    if (jobPostData && variant === 'edit') {
      const fields = formFromProps?.fields || []
      applyFieldValues({
        fields,
        source: jobPostData,
        setValue,
        exclude: ['email', 'profile'],
      })
    }
  }, [jobPostData, variant, formFromProps?.fields, setValue])

  useEffect(() => {
    const fetchUserAndProfile = async () => {
      if (type === 'job' && !currentUser?.email) {
        setIsLoading(true)
        try {
          const userData = await getUser()
          if (userData?.email) {
            setCurrentUser(userData)
            setValue('email', userData.email)

            // Fetch profile data
            const profileData = await getProfile(userData.email)
            if (profileData) {
              setCurrentProfileData(profileData)
              setValue('profile', profileData.type)
            }
          }
        } catch (error) {
          console.error('Error fetching user or profile data:', error)
          toast({
            title: 'Error',
            description: 'Failed to load user data',
            variant: 'destructive',
          })
        } finally {
          setIsLoading(false)
        }
      }
    }

    fetchUserAndProfile()
  }, [type, currentUser?.email, setValue, toast])

  const finalFields = useMemo(() => {
    const originalFields = formFromProps.fields || []
    const baseFields = [...originalFields]

    if (variant === 'edit' && type !== 'job') {
      const hasSlug = originalFields.some((f: any) => 'name' in f && f.name === 'slug')
      if (!hasSlug) {
        const emailIndex = originalFields.findIndex((f: any) => 'name' in f && f.name === 'email')

        if (emailIndex >= 0) {
          baseFields.splice(emailIndex + 1, 0, slugField)
        } else {
          baseFields.push(slugField)
        }
      }
    }

    return baseFields.map((f) => {
      if ('name' in f) {
        // Disable profile if type === "job"
        if (type === 'job' && f.name === 'profile') {
          setValue('profile', jobPostData?.profile?.type)
          return { ...f, disabled: true }
        }

        // Disable email if type === "job" OR variant === "edit"
        if ((type === 'job' || variant === 'edit') && f.name === 'email') {
          const emailValue = type === 'job' ? currentUser?.email : user?.email
          setValue('email', emailValue)
          return { ...f, disabled: true }
        }
      }

      return f
    })
  }, [formFromProps.fields, type, variant, user, currentUser, jobPostData, setValue, slugField])

  const onSubmit = useCallback(
    (data: FieldValues) => {
      setIsLoading(true)
      let loadingTimerID: ReturnType<typeof setTimeout>
      const submitForm = async () => {
        setError(undefined)

        // delay loading indicator by 1s
        loadingTimerID = setTimeout(() => {
          setIsLoading(true)
        }, 1000)

        try {
          let res: any = {}

          if (variant === 'edit') {
            const dataWithEmptyValues = Object.entries(data).map(([name, value]) => ({
              field: name,
              value,
            }))

            console.log('====================================')
            console.log('dataWithEmptyValues', dataWithEmptyValues)
            console.log('====================================')
            if (type === 'job') {
              const dataObject = (dataWithEmptyValues as any).reduce((acc: any, item: any) => {
                acc[item.field] = item.value
                return acc
              }, {})

              res = await editJobPost({
                formatedData: dataObject,
                profileId: currentProfileData?.id || profileData?.id,
                JobId: Number(JobId),
              })
            } else {
              res = await EditProfile({
                existingProfile: profileData,
                profileId: profileData?.id,
                type: type as any,
                formatedData: dataWithEmptyValues,
                email: profileData?.email?.id || profileData?.email,
              })
            }
          } else {
            const dataToSend = Object.entries(data)
              .map(([field, value]) => {
                // If value is an array of objects, filter out empty objects
                if (Array.isArray(value) && value.every((v) => typeof v === 'object')) {
                  const filtered = value.filter((v) => !isEmptyValue(v))
                  return [field, filtered]
                }
                return [field, value]
              })
              .filter(([_field, value]) => !isEmptyValue(value))
              .map(([name, value]) => ({
                field: name,
                value,
              }))

            console.log('====================================')
            console.log('dataToSend', dataToSend)
            console.log('====================================')

            if (type === 'job') {
              const dataObject = (dataToSend as any).reduce((acc: any, item: any) => {
                acc[item.field] = item.value
                return acc
              }, {})

              res = await submitJobPost({
                formatedData: dataObject,
                profileId: currentProfileData?.id || profileData?.id,
              })
            } else if (type === 'inquiry') {
              res = await postInquiryData({
                formData: dataToSend,
              })
            } else if (type === 'newsletter') {
              res = await postNewsletter({
                formData: dataToSend,
              })
            } else {
              res = await submitProfile({
                type: type as any,
                formatedData: dataToSend,
              })
            }
          }

          console.log('====================================')
          console.log('res in form block', res)
          console.log('====================================')
          clearTimeout(loadingTimerID)

          if (res.isError) {
            setIsLoading(false)

            throw new Error(res.message || 'Internal Server Error')

            return
          }

          setIsLoading(false)
          setHasSubmitted(true)

          if (confirmationType === 'redirect' && redirect) {
            const { url } = redirect

            const redirectUrl = url

            if (redirectUrl) router.push(redirectUrl)
          }
        } catch (err: any) {
          setIsLoading(false)
          toast({
            title: 'Submission Error',
            description: err.message,
            variant: 'destructive',
          })
        }
      }

      void submitForm()
    },
    [
      profileData,
      currentProfileData,
      router,
      redirect,
      confirmationType,
      toast,
      type,
      JobId,
      variant,
    ],
  )

  if (
    type !== 'company' &&
    type !== 'consultant-freelancer' &&
    type !== 'trainer' &&
    type !== 'contractor' &&
    type !== 'jobSeeker' &&
    type !== 'job' &&
    type !== 'inquiry' &&
    type !== 'campus-placement' &&
    type !== 'newsletter'
  ) {
    return null
  }

  console.log('type', type)

  if (type === 'job') {
    if (profileData && profileData?.type === 'jobSeeker') {
      return (
        <div>
          <DataNotFound
            title="Not Allowed"
            description="Job Seeker is not allowed to Post a Job"
            buttonLabel="Home"
            buttonLink="/"
          />
        </div>
      )
    }
  }

  if (type === 'newsletter') {
    return (
      <div className="bg-gray3 p-6 sm:p-12 rounded-xl sm:rounded-3xl">
        {/* <h3 className="text-heading5">Want to stay up to date?</h3> */}
        <FormProvider {...formMethods}>
          {!isLoading && hasSubmitted && confirmationType === 'message' && (
            <RichText data={confirmationMessage} />
          )}
          {isLoading && !hasSubmitted && <p>Loading, please wait...</p>}
          {error && <div>{`${error.status || '500'}: ${error.message || ''}`}</div>}
          {!hasSubmitted && !isLoading && (
            <form
              id={formID}
              onSubmit={handleSubmit(onSubmit)}
              className="flex md:flex-row flex-col gap-2 md:items-end"
            >
              <div className="flex flex-col flex-1">
                {finalFields?.map((field, index) => {
                  if ('draft' in field && field.draft) return null
                  const Field: React.FC<any> =
                    getUiFields?.[field.blockType as keyof typeof getUiFields]
                  if (Field) {
                    return (
                      <Fragment key={index}>
                        <Field
                          form={formFromProps}
                          {...field}
                          {...formMethods}
                          control={control}
                          errors={errors}
                          register={register}
                        />
                      </Fragment>
                    )
                  }
                  return null
                })}
              </div>
              <CustomButton
                form={formID}
                disabled={isLoading}
                type="submit"
                variant={'secondary'}
                className="bg-primary hover:bg-backgroundTheme text-black hover:text-white hover:ring-2 hover:ring-primary m-2"
              >
                {isLoading ? <Spinner /> : submitButtonLabel}
              </CustomButton>
            </form>
          )}
        </FormProvider>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'sm:container sm-container lg:max-w-6xl bg-gray3 py-8 sm:px-8 px-2 rounded-3xl',
        className,
      )}
    >
      {enableIntro && introContent && !hasSubmitted && (
        <RichText className="text-2xl font-bold" data={introContent} enableGutter={false} />
      )}
      <div className="">
        <FormProvider {...formMethods}>
          {!isLoading && hasSubmitted && confirmationType === 'message' && (
            <RichText data={confirmationMessage} />
          )}
          {isLoading && !hasSubmitted && <FormBlockSkeleton />}
          {error && <div>{`${error.status || '500'}: ${error.message || ''}`}</div>}
          {!hasSubmitted && !isLoading && (
            <>
              <form
                id={formID}
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4 justify-center"
              >
                <div className="flex flex-wrap">
                  {finalFields?.map((field, index) => {
                    if ('draft' in field && field.draft) return null
                    const Field: React.FC<any> =
                      getUiFields?.[field.blockType as keyof typeof getUiFields]
                    if (Field) {
                      return (
                        <Fragment key={index}>
                          <Field
                            form={formFromProps}
                            {...field}
                            {...formMethods}
                            control={control}
                            errors={errors}
                            register={register}
                          />
                        </Fragment>
                      )
                    }
                    return null
                  })}
                </div>
                <PreviewButton type={type} formMethods={formMethods} user={user} />
                <CustomButton
                  form={formID}
                  type="submit"
                  variant="default"
                  disabled={isLoading}
                  className="bg-black text-white border border-black hover:bg-white hover:text-black w-full"
                >
                  {isLoading ? <Spinner /> : submitButtonLabel}
                </CustomButton>
              </form>
            </>
          )}
        </FormProvider>
      </div>
    </div>
  )
}
