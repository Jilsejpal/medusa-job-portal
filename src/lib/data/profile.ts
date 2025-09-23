'use server'
import { CollectionSlug, getPayload } from 'payload'
import config from '@payload-config'
import { generateCustomSlug } from '@/utilities/generateSlug'
import { sendPayloadEmail } from './email'
import { ProfileRegisterEmailTemplate } from '../email-templates/ProfileRegisterEmailTemplate'
import { postMeiliSearch } from '../meili-search/meili-search'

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

type ProfileType =
  | 'company'
  | 'consultant-freelancer'
  | 'trainer'
  | 'contractor'
  | 'jobSeeker'
  | 'campus-placement'
type UploadResult = {
  image?: any
  isError: boolean
  message?: string
}
const RELATION_FIELDS = [
  'contact',
  'experience',
  'skills',
  'project',
  'socialmedia',
  'companyInfo',
  'contractorInfo',
  'consultantInfo-freelancerInfo',
  'jobSeekerInfo',
  'trainerInfo',
  'campusPlacementInfo',

  'profileImage',
  'cvFile',
  'coverImage',
  'workImages',
  // 'licenseImage',
  // 'skillImage',
]

// Helper: Upload multiple images and return their IDs
async function uploadImages(images: any[]): Promise<number[]> {
  const ids: number[] = []
  await Promise.all(
    images.map(async (img: any) => {
      const res = await uploadImageToPayload({ image: img.file })
      if (!res.isError && res.image) ids.push(res.image.id)
    }),
  )
  return ids
}

// Helper: Create related documents and return their IDs
async function createRelatedDocs(
  payload: any,
  collection: string,
  values: any[],
): Promise<number[]> {
  const ids: number[] = []
  for (const value of values) {
    const res = await payload.create({ collection: collection as CollectionSlug, data: value })
    if (typeof res.id === 'number') ids.push(res.id)
  }
  return ids
}

export async function submitProfile({
  type,
  formatedData,
}: {
  type: ProfileType
  formatedData: any[]
}) {
  try {
    console.log('====================================')
    console.log('type', type)
    console.log('====================================')
    console.log('====================================')
    console.dir(formatedData, { depth: null })
    console.log('====================================')
    const relatedItems = formatedData.filter((item) => RELATION_FIELDS.includes(item.field))
    console.log('====================================')
    console.log('relatedItems', relatedItems)
    console.log('====================================')
    const payload = await getPayload({ config })

    // Map to store all related IDs by field
    const allIds: Record<string, number[]> = {}

    for (const item of relatedItems) {
      console.log('====================================')
      console.dir(item.value, { depth: null })
      console.log('====================================')
      let ids: number[] = []
      // Handle file/image uploads
      if (['profileImage', 'cvFile', 'coverImage', 'workImages'].includes(item.field)) {
        if (Array.isArray(item.value)) {
          ids = await uploadImages(item.value)
        }
      } else if (Array.isArray(item.value)) {
        // Handle array of related objects (e.g., skills, experience)
        for (const value of item.value) {
          console.log('====================================')
          console.log('value', value)
          console.log('====================================')
          const data = { ...value }

          // Special case: skills with images
          if (item.field === 'skills' && value.skillImage?.length > 0) {
            const skillImageIds = await uploadImages(value.skillImage)
            data.skillImage = skillImageIds.length === 1 ? skillImageIds[0] : skillImageIds
          }
          if (item.field === 'skills' && value.skillImage?.length === 0) {
            data.skillImage = undefined
          }
          const [createdId] = await createRelatedDocs(payload, item.field, [data])
          if (typeof createdId === 'number') ids.push(createdId)
        }
      } else if (item.value && typeof item.value === 'object') {
        const data = { ...item.value }
        // Special case: consultant/contractor info with licenseImage
        if (
          (item.field === 'skills' && item.value.skillImage?.length > 0) ||
          ((item.field === 'consultantInfo-freelancerInfo' || item.field === 'contractorInfo') &&
            item.value.licenseImage?.length > 0)
        ) {
          const licenseImageIds = await uploadImages(item.value.licenseImage)
          data.licenseImage = licenseImageIds.length === 1 ? licenseImageIds[0] : licenseImageIds
        }
        const [createdId] = await createRelatedDocs(payload, item.field, [data])
        if (typeof createdId === 'number') ids.push(createdId)
      }
      allIds[item.field] = ids
    }
    console.log('====================================')
    console.log('allIds', allIds)
    console.log('====================================')

    // Helper to get value or null
    const getValue = (field: string) =>
      formatedData.find((item) => item.field === field)?.value || null

    const customSlug = generateCustomSlug(formatedData)

    const primaryContact = getValue('primaryContactPerson')
    const secondaryContact = getValue('secondaryContactPerson')
    const addressRegistered = getValue('addressRegistered')
    const addressOperational = getValue('addressOperational')

    // const password = generateStrongPassword() || 'P@$$wOrd123'
    const password = String(process.env.USER_PASSWORD)
    const user = await payload.create({
      collection: 'users',
      data: {
        name: getValue('companyName') || getValue('fullName'),
        role: 'user',
        email: getValue('email'),
        password,
        'confirm-password': password,
      } as any,
    })

    // Construct the profile data
    const profileData = {
      email: user.id,
      slug: customSlug,
      type,
      profileImage: allIds.profileImage?.[0] || null,
      fullName: getValue('fullName'),
      headline: getValue('headline'),
      contactDetails: allIds.contact || null,
      summary: getValue('summary'),
      socialProfiles: allIds.socialmedia || null,
      projects: allIds.project || null,
      experience: allIds.experience || null,
      skills: allIds.skills || null,
      companyInfo: allIds.companyInfo?.[0] || null,
      contractorInfo: allIds.contractorInfo?.[0] || null,
      'consultantInfo-freelancerInfo': allIds['consultantInfo-freelancerInfo']?.[0] || null,
      trainerInfo: allIds.trainerInfo?.[0] || null,
      jobSeekerInfo: allIds.jobSeekerInfo?.[0] || null,
      campusPlacementInfo: allIds.campusPlacementInfo?.[0] || null,
      cv: allIds.cvFile?.[0] || null,

      companyName: getValue('companyName'),
      website: getValue('website'),
      addressRegistered: {
        registeredAddress: addressRegistered?.registeredAddress || null,
        registeredCity: addressRegistered?.registeredCity || null,
        registeredState: addressRegistered?.registeredState || null,
        registeredCountry: addressRegistered?.registeredCountry || null,
      },
      addressOperational: {
        operationalAddress: addressOperational?.operationalAddress || null,
        operationalCity: addressOperational?.operationalCity || null,
        operationalState: addressOperational?.operationalState || null,
        operationalCountry: addressOperational?.operationalCountry || null,
      },
      primaryContactPerson: {
        primaryContactPersonEmail: primaryContact?.primaryContactPersonEmail || null,
        primaryContactPersonName: primaryContact?.primaryContactPersonName || null,
        primaryContactPersonMobile: primaryContact?.primaryContactPersonMobile || null,
        primaryContactPersonDesignation: primaryContact?.primaryContactPersonDesignation || null,
      },
      secondaryContactPerson: {
        secondaryContactPersonEmail: secondaryContact?.secondaryContactPersonEmail || null,
        secondaryContactPersonName: secondaryContact?.secondaryContactPersonName || null,
        secondaryContactPersonMobile: secondaryContact?.secondaryContactPersonMobile || null,
        secondaryContactPersonDesignation:
          secondaryContact?.secondaryContactPersonDesignation || null,
      },
      industySpecialization: getValue('industySpecialization'),
      areaOfExpertise: getValue('areaOfExpertise'),
      totalExperience: getValue('totalExperience'),
      experienceDetail: getValue('experienceDetail'),
      keyClients: getValue('keyClients'),
      industriesServed: getValue('industriesServed'),
      nationality: getValue('nationality'),
      entityType: getValue('entityType'),
      coverImage: allIds.coverImage?.[0] || null,
      workImages: allIds.workImages || null,
      certifications: {
        governmentCertificates: getValue('governmentCertificates'),
        incorporationCertificate: getValue('incorporationCertificate'),
        incorporationDate: getValue('incorporationDate'),
        pan: getValue('pan'),
        gst: getValue('gst'),
        msmeCertificates: getValue('msmeCertificates'),
        tradeLicense: getValue('tradeLicense'),
        shopAndEstablishmentCertificate: getValue('shopAndEstablishmentCertificate'),
        selfAadharCard: getValue('selfAadharCard'),
        udhyogAadharCard: getValue('udhyogAadharCard'),
        tdsExemptionCertificate: getValue('tdsExemptionCertificate'),
        insuranceCertificate: getValue('insuranceCertificate'),
      },
      confirmation: getValue('confirmation'),
      agreement: getValue('agreement'),
    }
    console.log('====================================')
    console.log('profileData', profileData)
    console.log('====================================')
    // Create the profile
    const profile = await payload.create({
      collection: 'profile',
      data: profileData,
    })

    if (user.email && profile) {
      console.log(`sending email to: ${user.email}`)
      const emailResponse = await sendPayloadEmail({
        email: user.email,
        subject: 'Profile Registered',
        html: ProfileRegisterEmailTemplate({
          data: profile,
        }),
      })
      console.log('Email sent successfully:', emailResponse)
    } else {
      console.warn('Email not sent. Missing data.')
    }
    if (profile) {
      await postMeiliSearch({ indexName: 'profile', document: profile })
    }
    console.log('====================================')
    console.log('created profile', profile)
    console.log('====================================')
    return { profile, isError: false }
  } catch (error: any) {
    console.error('Error creating profile:', error)
    if (error.message === 'The following field is invalid: email') {
      return {
        isError: true,
        message: 'This email is already registered with another profile.',
      }
    }
    return {
      isError: true,
      message: error.message,
    }
  }
}

// Helper: Check if an item is an existing record (has numeric id and file.url property)
function isExistingRecord(item: any): boolean {
  return (
    item &&
    typeof item.id !== 'undefined' &&
    item.id !== null &&
    // item.file?.url && // Has a URL (existing uploaded file)
    (typeof item.id === 'number' ||
      (typeof item.id === 'string' && !isNaN(parseInt(item.id)) && !item.id.includes('-')))
  ) // Numeric ID or simple string ID
}

// Helper: Check if an item is a new upload (has file property but no existing id)
function isNewUpload(item: any): boolean {
  return (
    item &&
    item.file &&
    item.file instanceof File && // Is a File object (new upload)
    (!item.id ||
      (typeof item.id === 'string' && (item.id.includes('-') || isNaN(parseInt(item.id)))))
  ) // Has complex string ID or no valid numeric ID
}

// Helper: Process image uploads smartly - preserve existing and upload new
// This function handles mixed arrays where some images are existing (with numeric IDs)
// and some are new uploads (with File objects and complex string IDs)
// Example: [existing1, existing2, new1, new2] -> [id1, id2, newId1, newId2]
async function processImageUploads(images: any[]): Promise<number[]> {
  const ids: number[] = []

  for (const img of images) {
    // Check if this is an existing image (has numeric ID and file.url property)
    if (isExistingRecord(img) && img.file?.url && !isNewUpload(img)) {
      // Existing image - preserve the ID
      console.log('Preserving existing image with ID:', img.id)
      ids.push(typeof img.id === 'string' ? parseInt(img.id) : img.id)
    } else if (isNewUpload(img)) {
      // New image - upload it
      console.log('Uploading new image:', img.file?.name)
      const res = await uploadImageToPayload({ image: img.file })
      if (!res.isError && res.image) {
        console.log('New image uploaded with ID:', res.image.id)
        ids.push(res.image.id)
      }
    } else {
      // Fallback: if we can't determine, preserve the ID if it exists
      console.log('Fallback case for image:', img)
      if (img.id && typeof img.id === 'number') {
        ids.push(img.id)
      } else if (img.id && typeof img.id === 'string' && !isNaN(parseInt(img.id))) {
        ids.push(parseInt(img.id))
      }
    }
  }

  console.log('Final processed image IDs:', ids)
  return ids
}

// Helper: Process related records smartly - update existing, create new
async function processRelatedRecords(
  payload: any,
  collection: string,
  values: any[],
  _existingRecords: any[] = [],
): Promise<number[]> {
  const ids: number[] = []

  for (const value of values) {
    if (isExistingRecord(value)) {
      console.log('====================================')
      console.log('exixting value', value)
      console.log('====================================')
      // This is an existing record - update it
      const data = { ...value }
      delete data.id // Remove id from data for update
      delete data.createdAt
      delete data.updatedAt

      // Handle images in existing records
      if (collection === 'skills' && value.skillImage !== undefined) {
        if (value.skillImage === null) {
          data.skillImage = null
        } else if (Array.isArray(value.skillImage)) {
          console.log('====================================')
          console.log('skillImage arry che bhai')
          console.log('====================================')
          const skillImageIds = await processImageUploads(value.skillImage)
          data.skillImage = skillImageIds.length === 1 ? skillImageIds[0] : skillImageIds
        }
      }

      const updatedRecord = await payload.update({
        collection: collection as CollectionSlug,
        id: value.id,
        data,
      })

      console.log('====================================')
      console.log('updatedRecord', updatedRecord)
      console.log('====================================')
      if (typeof updatedRecord.id === 'number') ids.push(updatedRecord.id)
    } else {
      console.log('====================================')
      console.log('new value', value)
      console.log('====================================')
      // This is a new record - create it
      const data = { ...value }

      // Handle images in new records
      if (collection === 'skills' && value.skillImage?.length > 0) {
        const skillImageIds = await processImageUploads(value.skillImage)
        data.skillImage = skillImageIds.length === 1 ? skillImageIds[0] : skillImageIds
      }
      if (collection === 'skills' && value.skillImage?.length === 0) {
        data.skillImage = undefined
      }

      const createdRecord = await payload.create({
        collection: collection as CollectionSlug,
        data,
      })
      if (typeof createdRecord.id === 'number') ids.push(createdRecord.id)
    }
  }

  return ids
}

export async function EditProfile({
  type,
  formatedData,
  profileId,
  email,
  existingProfile,
}: {
  type: ProfileType
  formatedData: any[]
  profileId: string
  email: number
  existingProfile?: any
}) {
  try {
    console.log('====================================')
    console.log('type', type)
    console.log('====================================')
    console.log('====================================')
    console.dir(formatedData, { depth: null })
    console.log('====================================')

    const payload = await getPayload({ config })

    // Get existing profile to compare changes
    // const existingProfile = await payload.findByID({
    //   collection: 'profile',
    //   id: profileId,
    // })

    const relatedItems = formatedData.filter((item) => RELATION_FIELDS.includes(item.field))
    console.log('====================================')
    console.log('relatedItems', relatedItems)
    console.log('====================================')

    // Map to store all related IDs by field
    const allIds: Record<string, number[]> = {}

    for (const item of relatedItems) {
      console.log('====================================')
      console.dir(item.value, { depth: null })
      console.log('====================================')
      let ids: number[] = []

      // Handle file/image uploads
      if (['profileImage', 'cvFile', 'coverImage', 'workImages'].includes(item.field)) {
        if (Array.isArray(item.value)) {
          // If array is empty, return empty array (user deleted all images)
          if (item.value.length === 0) {
            console.log('====================================')
            console.log('Empty image array detected - clearing field:', item.field)
            console.log('====================================')
            ids = []
          } else {
            ids = await processImageUploads(item.value)
          }
        }
      } else if (Array.isArray(item.value)) {
        console.log('====================================')
        console.log('relatedItems ma ayu')
        console.log('====================================')

        // Handle array of related objects (e.g., skills, experience, socialProfiles)
        const mappedField = fieldMap[item.field] || item.field
        const existingRecords = existingProfile?.[mappedField] || []

        // If array is empty, return empty array (user deleted all items)
        if (item.value.length === 0) {
          console.log('====================================')
          console.log('Empty array detected - clearing field:', item.field)
          console.log('====================================')
          ids = []
        } else {
          ids = await processRelatedRecords(payload, item.field, item.value, existingRecords)
        }
      } else if (item.value && typeof item.value === 'object') {
        console.log('====================================')
        console.log('relatedObjects ma ayu')
        console.log('====================================')
        // Handle single related objects (e.g., companyInfo, contractorInfo)
        const data = { ...item.value }

        // Special case: consultant/contractor info with licenseImage
        if (
          (item.field === 'skills' && item.value.skillImage?.length > 0) ||
          ((item.field === 'consultantInfo-freelancerInfo' || item.field === 'contractorInfo') &&
            item.value.licenseImage?.length > 0)
        ) {
          const licenseImageIds = await processImageUploads(item.value.licenseImage)
          data.licenseImage = licenseImageIds.length === 1 ? licenseImageIds[0] : licenseImageIds
        }

        // Check if this is an update to existing record or new creation
        const mappedField = fieldMap[item.field] || item.field
        const existingRecord = (existingProfile as any)?.[mappedField]
        const existingRecordId =
          existingRecord && typeof existingRecord === 'object' && existingRecord.id
            ? existingRecord.id
            : null
        if (existingRecordId && data.id) {
          // Update existing record
          delete data.id
          delete data.createdAt
          delete data.updatedAt
          const updatedRecord = await payload.update({
            collection: item.field as CollectionSlug,
            id: existingRecordId,
            data,
          })
          if (typeof updatedRecord.id === 'number') ids.push(updatedRecord.id)
        } else {
          // Create new record
          delete data.id
          delete data.createdAt
          delete data.updatedAt
          const createdRecord = await payload.create({
            collection: item.field as CollectionSlug,
            data,
          })
          if (typeof createdRecord.id === 'number') ids.push(createdRecord.id)
        }
      }
      allIds[item.field] = ids
    }
    console.log('====================================')
    console.log('allIds', allIds)
    console.log('====================================')

    // Helper to get value or preserve existing
    const getValue = (field: string) => {
      const formValue = formatedData.find((item) => item.field === field)?.value
      return formValue !== undefined
        ? formValue
        : existingProfile?.[field as keyof typeof existingProfile]
    }

    const customSlug = generateCustomSlug(formatedData)

    const primaryContact = getValue('primaryContactPerson')
    const secondaryContact = getValue('secondaryContactPerson')
    const addressRegistered = getValue('addressRegistered')
    const addressOperational = getValue('addressOperational')

    // Construct update data - only include changed fields
    const profileUpdateData: any = {
      email,
      slug: customSlug,
      type,
    }

    // Add fields only if they have values or have changed
    const fieldsToUpdate = [
      'fullName',
      'headline',
      'summary',
      'companyName',
      'website',
      'totalExperience',
      'experienceDetail',
      'keyClients',
      'industriesServed',
      'nationality',
      'areaOfExpertise',
    ]

    fieldsToUpdate.forEach((field) => {
      const value = getValue(field)
      if (value !== undefined && value !== null) {
        profileUpdateData[field] = value
      }
    })

    // Handle images - include empty arrays to clear fields
    if (allIds.profileImage !== undefined) {
      profileUpdateData.profileImage =
        allIds.profileImage.length > 0 ? allIds.profileImage[0] : null
    }
    if (allIds.coverImage !== undefined) {
      profileUpdateData.coverImage = allIds.coverImage.length > 0 ? allIds.coverImage[0] : null
    }
    if (allIds.workImages !== undefined) {
      profileUpdateData.workImages = allIds.workImages
    }
    if (allIds.cvFile !== undefined) {
      profileUpdateData.cv = allIds.cvFile.length > 0 ? allIds.cvFile[0] : null
    }

    // Handle related records - include empty arrays to clear fields
    if (allIds.contact !== undefined) {
      profileUpdateData.contactDetails = allIds.contact
    }
    if (allIds.socialmedia !== undefined) {
      profileUpdateData.socialProfiles = allIds.socialmedia
    }
    if (allIds.project !== undefined) {
      profileUpdateData.projects = allIds.project
    }
    if (allIds.experience !== undefined) {
      profileUpdateData.experience = allIds.experience
    }
    if (allIds.skills !== undefined) {
      profileUpdateData.skills = allIds.skills
    }

    // Handle single related objects - include empty arrays to clear fields
    if (allIds.companyInfo !== undefined) {
      profileUpdateData.companyInfo = allIds.companyInfo.length > 0 ? allIds.companyInfo[0] : null
    }
    if (allIds.contractorInfo !== undefined) {
      profileUpdateData.contractorInfo =
        allIds.contractorInfo.length > 0 ? allIds.contractorInfo[0] : null
    }
    if (allIds['consultantInfo-freelancerInfo'] !== undefined) {
      profileUpdateData['consultantInfo-freelancerInfo'] =
        allIds['consultantInfo-freelancerInfo'].length > 0
          ? allIds['consultantInfo-freelancerInfo'][0]
          : null
    }
    if (allIds.trainerInfo !== undefined) {
      profileUpdateData.trainerInfo = allIds.trainerInfo.length > 0 ? allIds.trainerInfo[0] : null
    }
    if (allIds.jobSeekerInfo !== undefined) {
      profileUpdateData.jobSeekerInfo =
        allIds.jobSeekerInfo.length > 0 ? allIds.jobSeekerInfo[0] : null
    }
    if (allIds.campusPlacementInfo !== undefined) {
      profileUpdateData.campusPlacementInfo =
        allIds.campusPlacementInfo.length > 0 ? allIds.campusPlacementInfo[0] : null
    }

    // Handle address objects
    if (addressRegistered) {
      profileUpdateData.addressRegistered = {
        registeredAddress: addressRegistered?.registeredAddress || null,
        registeredCity: addressRegistered?.registeredCity || null,
        registeredState: addressRegistered?.registeredState || null,
        registeredCountry: addressRegistered?.registeredCountry || null,
      }
    }

    if (addressOperational) {
      profileUpdateData.addressOperational = {
        operationalAddress: addressOperational?.operationalAddress || null,
        operationalCity: addressOperational?.operationalCity || null,
        operationalState: addressOperational?.operationalState || null,
        operationalCountry: addressOperational?.operationalCountry || null,
      }
    }

    // Handle contact persons
    if (primaryContact) {
      profileUpdateData.primaryContactPerson = {
        primaryContactPersonEmail: primaryContact?.primaryContactPersonEmail || null,
        primaryContactPersonName: primaryContact?.primaryContactPersonName || null,
        primaryContactPersonMobile: primaryContact?.primaryContactPersonMobile || null,
        primaryContactPersonDesignation: primaryContact?.primaryContactPersonDesignation || null,
      }
    }

    if (secondaryContact) {
      profileUpdateData.secondaryContactPerson = {
        secondaryContactPersonEmail: secondaryContact?.secondaryContactPersonEmail || null,
        secondaryContactPersonName: secondaryContact?.secondaryContactPersonName || null,
        secondaryContactPersonMobile: secondaryContact?.secondaryContactPersonMobile || null,
        secondaryContactPersonDesignation:
          secondaryContact?.secondaryContactPersonDesignation || null,
      }
    }

    // Handle special fields
    const industySpecialization = getValue('industySpecialization')
    if (industySpecialization) {
      profileUpdateData.industySpecialization = industySpecialization
    }

    const entityType = getValue('entityType')
    if (entityType) {
      profileUpdateData.entityType = entityType
    }

    // Handle certifications
    const certificationFields = [
      'governmentCertificates',
      'incorporationCertificate',
      'incorporationDate',
      'pan',
      'gst',
      'msmeCertificates',
      'tradeLicense',
      'shopAndEstablishmentCertificate',
      'selfAadharCard',
      'udhyogAadharCard',
      'tdsExemptionCertificate',
      'insuranceCertificate',
    ]

    const hasCertificationUpdates = certificationFields.some((field) =>
      formatedData.find((item) => item.field === field),
    )

    if (hasCertificationUpdates) {
      profileUpdateData.certifications = {
        ...existingProfile?.certifications,
        ...Object.fromEntries(
          certificationFields
            .map((field) => [field, getValue(field)])
            .filter(([_, value]) => value !== undefined),
        ),
      }
    }

    // Handle confirmation and agreement
    const confirmation = getValue('confirmation')
    if (confirmation !== undefined) {
      profileUpdateData.confirmation = confirmation
    }

    const agreement = getValue('agreement')
    if (agreement !== undefined) {
      profileUpdateData.agreement = agreement
    }

    console.log('====================================')
    console.log('profileUpdateData', profileUpdateData)
    console.log('====================================')

    // Update the profile
    const profile = await payload.update({
      collection: 'profile',
      id: profileId,
      data: profileUpdateData,
    })

    if (profile) {
      await postMeiliSearch({ indexName: 'profile', document: profile })
    }
    console.log('====================================')
    console.log('edited profile', profile)
    console.log('====================================')
    return { profile, isError: false }
  } catch (error: any) {
    console.error('Error editing profile:', error)
    if (error.message === 'The following field is invalid: slug') {
      return {
        isError: true,
        message: 'This slug is already used try another slug.',
      }
    }
    return {
      isError: true,
      message: error.message,
    }
  }
}

export async function uploadImageToPayload({ image }: { image: any }): Promise<UploadResult> {
  try {
    console.log('====================================')
    console.log('image in function', image)
    console.log('====================================')
    const formData = new FormData()
    formData.append('file', image)
    formData.append('_payload', JSON.stringify({ alt: image.name }))

    const imageResponse = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/media`, {
      method: 'POST',
      headers: {},
      body: formData,
    })
    const imageResponseJson = await imageResponse.json()

    console.log('====================================')
    console.log('imageResponseJson', imageResponseJson)
    console.log('====================================')
    if (imageResponseJson?.errors?.length > 0) {
      throw new Error(imageResponseJson.errors[0].message)
    }

    return {
      image: imageResponseJson.doc,
      isError: false,
    }
  } catch (error: any) {
    return {
      image: undefined,
      isError: true,
      message: error.message,
    }
  }
}

export async function listProfiles({
  filters,
  limit = 1000000000000,
  page = 1,
}: {
  filters?: any
  limit?: number
  page?: number
}) {
  const payload = await getPayload({ config })

  const { docs: profiles, totalPages } = await payload.find({
    collection: 'profile',
    limit,
    page,
    where: filters ?? {},
  })

  return { profiles, totalPages }
}

export async function getProfileBySlug({ slug }: { slug: string }) {
  try {
    const payload = await getPayload({ config })
    const { docs: profile } = await payload.find({
      collection: 'profile',
      limit: 1,
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    return { isError: false, profile: profile[0] }
  } catch (error: any) {
    return {
      isError: true,
      profile: null,
      message: error.message,
    }
  }
}
