import React from 'react'
import Link from 'next/link'
import { ProfileType } from '@/lib/type'
import FollowLinks from '@/components/FollowLinks'
import { ConsultantInfoFreelancerInfo, ContractorInfo } from '@/payload-types'

function getValueByPath(obj: any, path: string): any {
  return path.split('.').reduce((acc, part) => (acc != null ? acc[part] : undefined), obj)
}

export type OverviewCardProps = {
  profileData: ProfileType
}

const OverviewCard: React.FC<OverviewCardProps> = ({ profileData }) => {
  // Consolidated rate keys logic
  const rateKeyPairs: [string, any][] = [
    [
      'consultantInfo-freelancerInfo.rate',
      (profileData['consultantInfo-freelancerInfo'] as ConsultantInfoFreelancerInfo)?.rate,
    ],
    ['contractorInfo.rate', (profileData.contractorInfo as ContractorInfo)?.rate],
  ]
  const rateKeys = rateKeyPairs.filter(([, v]) => v != null).map(([k]) => k)

  const derivedVisibleKeys: string[] = [
    'email.email',
    'fullName',
    ...(profileData.jobSeekerInfo ? ['jobSeekerInfo.gender'] : []),
    ...(profileData.jobSeekerInfo ? ['jobSeekerInfo.dob'] : []),
    ...(profileData.jobSeekerInfo ? ['jobSeekerInfo.age'] : []),
    ...(profileData.jobSeekerInfo ? ['jobSeekerInfo.socialStatus'] : []),
    ...(profileData.jobSeekerInfo ? ['jobSeekerInfo.maritalStatus'] : []),
    'type',
    'campusPlacementInfo.yearOfEstablishment',
    'campusPlacementInfo.collegeName',
    'campusPlacementInfo.affiliatingUniversity',
    'campusPlacementInfo.accreditation',
    ...(profileData.companyInfo &&
    typeof profileData.companyInfo !== 'number' &&
    profileData.companyInfo.noOfEmployees
      ? ['companyInfo.noOfEmployees']
      : []),
    'website',
    ...((profileData['consultantInfo-freelancerInfo'] as ConsultantInfoFreelancerInfo)?.availability
      ? ['consultantInfo-freelancerInfo.availability']
      : []),
    'totalExperience',
    ...((profileData.contractorInfo as ContractorInfo)?.industryType
      ? ['contractorInfo.industryType']
      : []),
    // 'nationality',
    'entityType.type',
    'addressRegistered.registeredCity',
    'certifications.incorporationDate',
    'campusPlacementInfo.accreditationsAndRankings',
    'trainerInfo.',
    ...(profileData.socialProfiles?.length ? ['socialProfiles'] : []),
    ...((profileData.contractorInfo as ContractorInfo)?.availability
      ? ['contractorInfo.availability']
      : []),
    ...rateKeys,
  ]

  const labels: Record<string, any> = { 'entityType.type': 'Entity Type', type: 'Profile Type' }
  const wrap = (keyPath: string, children: React.ReactNode) => {
    const parts = keyPath.split('.')
    const lastPart = parts[parts.length - 1]
    const defaultLabel = lastPart?.replace(/([A-Z])/g, ' $1').trim()
    const label = labels[keyPath] || defaultLabel

    return (
      <div key={keyPath} className="flex justify-between gap-2">
        <span className="text-xl capitalize">{label}</span>
        {children}
      </div>
    )
  }

  const renderValue = (keyPath: string) => {
    const value = getValueByPath(profileData, keyPath)
    if (value == null) return null

    // Highlight rate fields
    if (rateKeys.includes(keyPath)) {
      return wrap(
        keyPath,
        <div className="text-right text-primary break-words text-xl">{String(value)}</div>,
      )
    }

    if (keyPath === 'socialProfiles' && Array.isArray(value)) {
      return wrap(keyPath, <FollowLinks profiles={value} />)
    }

    if (Array.isArray(value)) {
      return wrap(
        keyPath,
        <div className="flex flex-wrap gap-2 justify-end">
          {value.map((v, i) => (
            <span key={i} className="bg-gray3 text-black px-2 py-1 rounded text-xl">
              {typeof v === 'object' ? JSON.stringify(v) : String(v)}
            </span>
          ))}
        </div>,
      )
    }

    const stringVal = String(value)
    const lowerKey = keyPath.toLowerCase()

    const isWebsite =
      lowerKey.includes('website') || stringVal.startsWith('http') || stringVal.startsWith('https')
    if (isWebsite) {
      return wrap(
        keyPath,
        <Link
          href={stringVal}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-white text-xl"
        >
          {stringVal}
        </Link>,
      )
    }

    if (lowerKey.includes('email') || stringVal.includes('@')) {
      return wrap(
        keyPath,
        <Link
          href={`mailto:${stringVal}`}
          className="text-xl text-primary hover:text-white break-words [word-break:break-word]"
        >
          {stringVal}
        </Link>,
      )
    }

    // if (lowerKey.includes('phone') || /^[+\d\s-()]+$/.test(stringVal)) {
    //   return wrap(
    //     keyPath,
    //     <Link href={`tel:${stringVal}`} className="text-base text-primary hover:text-white">
    //       {stringVal}
    //     </Link>,
    //   )
    // }

    if (typeof value === 'boolean') {
      return wrap(
        keyPath,
        <div className="text-right text-xl capitalize">{value ? 'Yes' : 'No'}</div>,
      )
    }

    // Default text
    return wrap(
      keyPath,
      <div className="text-right break-words [word-break:break-word] text-xl capitalize">
        {stringVal}
      </div>,
    )
  }

  return (
    <aside className="bg-backgroundTheme text-white rounded-3xl p-8 lg:sticky lg:top-12 space-y-12 h-max">
      <h2 className="text-3xl font-bold">Overview</h2>
      <div className="flex flex-col gap-6">
        {derivedVisibleKeys.map((keyPath) => renderValue(keyPath))}
        <div className="flex justify-between gap-2">
          <span className="text-xl capitalize">Nationality</span>
          <div className="text-right break-words [word-break:break-word] text-xl capitalize">
            Indian
          </div>
        </div>
      </div>
    </aside>
  )
}

export default OverviewCard
