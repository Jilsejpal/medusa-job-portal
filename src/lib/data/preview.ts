import { getTableData } from '../getTableData'

function nowISO() {
  return new Date().toISOString()
}

function toMedia(item: any, fallbackUrl = '') {
  if (!item) return null
  const file = Array.isArray(item) ? item[0]?.file : item?.file
  let url = null
  if (typeof File !== 'undefined' && file instanceof File) {
    url = URL.createObjectURL(file)
  } else {
    url = file?.url || fallbackUrl
  }

  if (!url) return null
  return {
    id: item?.id ?? 0,
    alt: item?.alt ?? '',
    caption: null,
    updatedAt: nowISO(),
    createdAt: nowISO(),
    url,
    thumbnailURL: null,
    filename: item?.filename ?? '',
    mimeType: item?.mimeType ?? '',
    filesize: item?.filesize ?? 0,
    width: item?.width ?? 0,
    height: item?.height ?? 0,
    focalX: null,
    focalY: null,
  }
}

function toMediaArray(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return arr.map((item) => toMedia(item)).filter(Boolean)
}

function ensureArrayOfValueObjects(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return arr.filter(Boolean).map((x: any, i: number) => ({
    id: x?.id ?? `${Date.now()}-${i}`,
    value: x?.value ?? String(x?.name ?? x ?? ''),
  }))
}

function toContactDetails(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return arr.map((c: any, i: number) => ({
    id: c?.id ?? i + 1,
    contactEmail: c?.contactEmail ?? '',
    website: c?.website ?? '',
    phone: c?.phone ?? null,
    location: c?.location ?? '',
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }))
}

function toProjects(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return arr.map((p: any, i: number) => ({
    id: p?.id ?? i + 1,
    name: p?.name ?? '',
    description: p?.description ?? '',
    dateRange: p?.dateRange ?? '',
    location: p?.location ?? '',
    website: p?.website ?? '',
    summary: p?.summary ?? '',
    keywords: ensureArrayOfValueObjects(p?.keywords ?? []),
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }))
}

async function toExperiences(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return Promise.all(
    arr.map(async (e: any, i: number) => ({
      id: e?.id ?? i + 1,
      experienceType: e?.experienceType ?? '',
      currentCompany: e?.currentCompany ?? '',
      company: e?.company ?? '',
      website: e?.website ?? '',
      jobsTitle: await toJobTitle(e?.jobsTitle),
      location: e?.location ?? '',
      jobProfile: e?.jobProfile ?? '',
      joinLeaveDate: e?.joinLeaveDate ?? '',
      skillsUsed: ensureArrayOfValueObjects(e?.skillsUsed ?? []),
      itSkillsKnowledge: ensureArrayOfValueObjects(e?.itSkillsKnowledge ?? []),
      jobSalaryRange: await toSalaryRange(e?.jobSalaryRange),
      summary: e?.summary ?? '',
      updatedAt: nowISO(),
      createdAt: nowISO(),
    })),
  )
}

function toSkills(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return arr.map((s: any, i: number) => ({
    id: s?.id ?? i + 1,
    name: s?.name ?? String(s ?? ''),
    url: s?.url ?? '',
    skillImage: null,
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }))
}

function toSocialMedia(arr: any[]) {
  if (!Array.isArray(arr)) return []
  return arr?.map((s: any, i: number) => ({
    id: s?.id ?? i + 1,
    network: s?.network ?? '',
    username: s?.username ?? '',
    website: s?.website ?? '',
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }))
}

async function toQualifications(arr: any[]) {
  if (!Array.isArray(arr)) return []

  const results = await Promise.all(
    arr.map(async (q: number | any) => {
      const qualification = await getTableData({
        slug: 'jobQualifications',
        limit: 1,
        where: {
          id: {
            equals: q,
          },
        },
      })

      return qualification[0] || null
    }),
  )
  return results.filter(Boolean)
}
async function toSpecializations(arr: any[]) {
  if (!Array.isArray(arr)) return []

  const results = await Promise.all(
    arr.map(async (sp: number | any) => {
      const specialization = await getTableData({
        slug: 'industySpecialization',
        limit: 1,
        where: {
          id: {
            equals: sp,
          },
        },
      })

      return specialization[0] || null
    }),
  )
  return results.filter(Boolean)
}

async function toEntityType(entityType: any) {
  if (!entityType) return null

  const results = await getTableData({
    slug: 'entityType',
    limit: 1,
    where: {
      id: {
        equals: entityType,
      },
    },
  })

  return results?.[0] || null
}
async function toJobTitle(id: any) {
  if (!id) return null
  const results = await getTableData({
    slug: 'jobTitle',
    limit: 1,
    where: {
      id: {
        equals: id,
      },
    },
  })
  return results?.[0] || null
}
async function toJobCategory(id: any) {
  if (!id) return null
  const results = await getTableData({
    slug: 'jobCategory',
    limit: 1,
    where: {
      id: {
        equals: id,
      },
    },
  })
  return results?.[0] || null
}
async function toSalaryRange(id: any) {
  if (!id) return null
  const results = await getTableData({
    slug: 'salaryRange',
    limit: 1,
    where: {
      id: {
        equals: id,
      },
    },
  })
  return results?.[0] || null
}

function toTrainerInfo(info: any) {
  if (!info) return null
  return {
    id: info?.id ?? 0,
    rate: info?.rate ?? null,
    availability: info?.availability ?? '',
    trainingTitle: info?.trainingTitle ?? '',
    trainingObjectives: info?.trainingObjectives ?? '',
    targetAudience: info?.targetAudience ?? '',
    trainingMode: info?.trainingMode ?? '',
    trainingDuration: info?.trainingDuration ?? '',
    trainerMaterialsProvided: info?.trainerMaterialsProvided ?? '',
    maxGroupSize: info?.maxGroupSize ?? 0,
    preferredTrainingTools: info?.preferredTrainingTools ?? '',
    requiredTrainingSetup: info?.requiredTrainingSetup ?? '',
    materialProvidedBy: info?.materialProvidedBy ?? '',
    feedbackProvided: Boolean(info?.feedbackProvided ?? false),
    trainingLanguages: ensureArrayOfValueObjects(info?.trainingLanguages ?? []),
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}

function toCompanyInfo(info: any) {
  if (!info) return null
  return {
    id: info?.id ?? 0,
    noOfEmployees: info?.noOfEmployees ?? null,
    epfEsicPtRegistrations: info?.epfEsicPtRegistrations ?? null,
    labourLicense: info?.labourLicense ?? null,
    safetyComplianceCertificates: info?.safetyComplianceCertificates ?? null,
    labourTaxComplianceDeclaration: info?.labourTaxComplianceDeclaration ?? null,
    noChildLabourMinimumWageDeclaration: info?.noChildLabourMinimumWageDeclaration ?? null,
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}

async function toJobSeekerInfo(info: any) {
  if (!info) return null
  return {
    id: info?.id ?? 0,
    lastCurrentJobTitle: await toJobTitle(info?.lastCurrentJobTitle),
    lastCurrentJobCategory: await toJobCategory(info?.lastCurrentJobCategory),
    experience: info?.experience ?? '',
    jobQualifications: await toQualifications(info?.jobQualifications),
    additionalBenifits: info?.additionalBenifits ?? '',
    gender: info?.gender ?? '',
    socialStatus: info?.socialStatus ?? '',
    maritalStatus: info?.maritalStatus ?? '',
    dob: info?.dob ?? '',
    age: info?.age ?? null,
    noticePeriod: info?.noticePeriod ?? '',
    languages: ensureArrayOfValueObjects(info?.languages ?? []),
    jobType: info?.jobType ?? '',
    prefferedLocation: info?.prefferedLocation ?? '',
    jobSalaryRange: await toSalaryRange(info?.jobSalaryRange),
    prefferedJobCategory: await toJobCategory(info?.prefferedJobCategory),
    comfortableShifts: info?.comfortableShifts ?? '',
    readyToWork: Boolean(info?.readyToWork ?? false),
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}

function toConsultantFreelancerInfo(info: any) {
  if (!info) return null
  return {
    id: info?.id ?? 0,
    expertise: ensureArrayOfValueObjects(info?.expertise ?? []),
    licenseImage: toMediaArray(info?.licenseImage ?? []),
    rate: info?.rate ?? null,
    availability: info?.availability ?? '',
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}

function toContractorInfo(info: any) {
  if (!info) return null
  return {
    id: info?.id ?? 0,
    industryType: info?.industryType ?? '',
    services: info?.services ?? '',
    licenseImage: toMediaArray(info?.licenseImage ?? []),
    rate: info?.rate ?? null,
    availability: info?.availability ?? '',
    epfEsicPtRegistrations: Boolean(info?.epfEsicPtRegistrations ?? false),
    labourLicense: Boolean(info?.labourLicense ?? false),
    safetyComplianceCertificates: Boolean(info?.safetyComplianceCertificates ?? false),
    labourTaxComplianceDeclaration: Boolean(info?.labourTaxComplianceDeclaration ?? false),
    noChildLabourMinimumWageDeclaration: Boolean(
      info?.noChildLabourMinimumWageDeclaration ?? false,
    ),
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}

async function toCampusPlacementInfo(info: any) {
  if (!info) return null
  return {
    id: info?.id ?? 0,
    collegeName: info?.collegeName ?? '',
    accreditation: info?.accreditation ?? '',
    affiliatingUniversity: info?.affiliatingUniversity ?? '',
    programList: await toQualifications(info?.programList),
    yearOfEstablishment: info?.yearOfEstablishment ?? null,
    accreditationsAndRankings: info?.accreditationsAndRankings ?? '',
    industryTieUps: info?.industryTieUps ?? '',
    infrastructure: info?.infrastructure ?? '',
    interviewHalls: Boolean(info?.interviewHalls ?? false),
    auditorium: Boolean(info?.auditorium ?? false),
    techSupport: Boolean(info?.techSupport ?? false),
    recruiterSupport: Boolean(info?.recruiterSupport ?? false),
    totalEligibleStudents: info?.totalEligibleStudents ?? 0,
    averageAcademicPerformance: info?.averageAcademicPerformance ?? '',
    branchWiseStudentCount: info?.branchWiseStudentCount ?? '',
    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}

// Build the preview JSON from form values
export async function buildProfileLike(values: any, userEmail: string) {
  const emailObj = {
    id: values?.email?.id ?? 0,
    name: values?.companyName || values?.fullName || userEmail?.split('@')?.[0] || '',
    role: 'user',
    updatedAt: nowISO(),
    createdAt: nowISO(),
    email: typeof values?.email === 'object' ? values?.email?.email : values.email || userEmail,
    loginAttempts: 0,
  }
  return {
    id: values?.id ?? 0,
    email: emailObj,
    type: values?.type ?? 'company',
    fullName: values?.fullName ?? '',
    slug: 'previewslug',
    verified: Boolean(values?.verified ?? false),
    companyName: values?.companyName ?? '',
    website: values?.website ?? '',

    addressRegistered: {
      registeredAddress: values?.addressRegistered?.registeredAddress ?? '',
      registeredCity: values?.addressRegistered?.registeredCity ?? '',
      registeredState: values?.addressRegistered?.registeredState ?? null,
      registeredCountry: values?.addressRegistered?.registeredCountry ?? '',
    },

    addressOperational: {
      operationalAddress: values?.addressOperational?.operationalAddress ?? '',
      operationalCity: values?.addressOperational?.operationalCity ?? '',
      operationalState: values?.addressOperational?.operationalState ?? null,
      operationalCountry: values?.addressOperational?.operationalCountry ?? '',
    },

    primaryContactPerson: {
      primaryContactPersonEmail: values?.primaryContactPerson?.primaryContactPersonEmail ?? '',
      primaryContactPersonName: values?.primaryContactPerson?.primaryContactPersonName ?? '',
      primaryContactPersonMobile: values?.primaryContactPerson?.primaryContactPersonMobile ?? null,
      primaryContactPersonDesignation:
        values?.primaryContactPerson?.primaryContactPersonDesignation ?? '',
    },

    secondaryContactPerson: {
      secondaryContactPersonEmail:
        values?.secondaryContactPerson?.secondaryContactPersonEmail ?? '',
      secondaryContactPersonName: values?.secondaryContactPerson?.secondaryContactPersonName ?? '',
      secondaryContactPersonMobile:
        values?.secondaryContactPerson?.secondaryContactPersonMobile ?? null,
      secondaryContactPersonDesignation:
        values?.secondaryContactPerson?.secondaryContactPersonDesignation ?? '',
    },

    industySpecialization: await toSpecializations(values?.industySpecialization ?? []),
    areaOfExpertise: values?.areaOfExpertise ?? null,
    totalExperience: values?.totalExperience ?? null,
    experienceDetail: values?.experienceDetail ?? null,

    keyClients: ensureArrayOfValueObjects(values?.keyClients ?? []),
    industriesServed: ensureArrayOfValueObjects(values?.industriesServed ?? []),
    nationality: values?.nationality ?? '',

    entityType: await toEntityType(values?.entityType),

    coverImage: toMedia(values?.coverImage, '/images/company1BannerImage.png'),
    profileImage: toMedia(values?.profileImage, '/images/logo.png'),
    workImages: toMediaArray(values?.workImages ?? []),

    headline: values?.headline ?? '',

    contactDetails: toContactDetails(values?.contact ?? []),

    summary:
      typeof values?.summary === 'string' ? JSON.parse(values?.summary) : values?.summary || null,

    cv: toMedia(values?.cvFile),

    socialProfiles: toSocialMedia(values?.socialmedia),

    projects: toProjects(values?.project ?? []),

    experience: await toExperiences(values?.experience ?? []),

    skills: toSkills(values?.skills ?? []),

    companyInfo: toCompanyInfo(values?.companyInfo),
    'consultantInfo-freelancerInfo': toConsultantFreelancerInfo(
      values?.['consultantInfo-freelancerInfo'],
    ),
    contractorInfo: toContractorInfo(values?.contractorInfo),
    trainerInfo: toTrainerInfo(values?.trainerInfo),
    jobSeekerInfo: await toJobSeekerInfo(values?.jobSeekerInfo),
    campusPlacementInfo: await toCampusPlacementInfo(values?.campusPlacementInfo),
    certifications: {
      governmentCertificates: Boolean(values?.governmentCertificates ?? null),
      incorporationCertificate: Boolean(values?.incorporationCertificate ?? null),
      incorporationDate: values?.incorporationDate ?? null,
      pan: Boolean(values?.pan ?? null),
      gst: Boolean(values?.gst ?? null),
      msmeCertificates: Boolean(values?.msmeCertificates ?? null),
      tradeLicense: Boolean(values?.tradeLicense ?? null),
      shopAndEstablishmentCertificate: Boolean(values?.shopAndEstablishmentCertificate ?? null),
      selfAadharCard: Boolean(values?.selfAadharCard ?? null),
      udhyogAadharCard: Boolean(values?.udhyogAadharCard ?? null),
      tdsExemptionCertificate: Boolean(values?.tdsExemptionCertificate ?? null),
      insuranceCertificate: Boolean(values?.insuranceCertificate ?? null),
    },

    confirmation: Boolean(values?.confirmation ?? true),
    agreement: Boolean(values?.agreement ?? true),

    updatedAt: nowISO(),
    createdAt: nowISO(),
  }
}
