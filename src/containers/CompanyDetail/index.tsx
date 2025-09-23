import React, { Suspense } from 'react'
import OverviewCard from '@/containers/OverviewCard'
import { JobPostType, ProfileType } from '@/lib/type'
import ProfileProjects from '@/components/ProfileProjects'
import ProfileSkills from '@/components/ProfileSkills'
import ProfileExperiences from '@/components/ProfileExperience'
import {
  CampusPlacementInfo,
  CompanyInfo,
  ConsultantInfoFreelancerInfo,
  ContractorInfo,
  Experience,
  Media,
  Project,
  Skill,
  TrainerInfo,
} from '@/payload-types'
import RichText from '@/components/RichText'
import ProfileContactCard from '@/components/ProfileContactCard'
import ProfileAddressCard from '@/components/ProfileAddressCard'
import ProfileCertifications from '@/components/ProfileCertifications'
import { hasValidNestedValues } from '@/utilities/hasValidValues'
import NestedListing from '@/components/NestedListing'
import ExperienceDescriptionCard from '@/components/ExperienceDescriptionCard'
import BreadcrumbsDetail from '@/components/common/breadcrumbs-detail'
import ShareBtn from '@/components/ShareBtn'
import ListOfPrograms from '@/components/ListOfPrograms'
import StudentStatistics from '@/components/StudentStatistics'
import Facilities from '@/components/Facilities'
import IndustryTieUps from '@/components/IndustryTieUps'
import CampusInfrastructure from '@/components/CampusInfrastructure'
import TrainingOverview from '@/components/TrainingOverview'
import ConsultantFreelancerExpertise from '@/components/ConsultantFreelancerExpertise'
import Gallery from '../Gallery'
import ContractorServices from '@/components/ContractorServices'
import ContractorCompanyInfoCard from '@/components/ContractorCompanyInfoCard'
import JobSeekerInfoCard from '@/components/JobSeekerInfoCard'
import LabelList from '@/components/LabelList'
import LabelListSkeleton from '@/components/Skeletons/LabelListSkeleton'
import ExperienceDescriptionCardSkeleton from '@/components/Skeletons/ExperienceDescriptionCardSkeleton'
import OverviewCardSkeleton from '@/components/Skeletons/OverviewCardSkeleton'
import BreadcrumbsDetailSkeleton from '@/components/Skeletons/BreadcrumbsDetailSkeleton'
import { cn } from '@/utilities/ui'
import CustomMedusaButton from '@/components/CustomMedusaButton'
import { ImageMedia } from '@/components/Media/ImageMedia'

type Props = {
  profile: ProfileType
  relatedJobs: JobPostType[]
  className?: string
}

const CompanyDetail = ({ profile, relatedJobs, className }: Props) => {
  if (!profile) return null

  const experiences = profile.experience

  const skills = profile.skills

  const projects = profile.projects

  return (
    <div className={cn('flex flex-col gap-8', className)}>
      <Suspense fallback={<BreadcrumbsDetailSkeleton />}>
        <BreadcrumbsDetail />
      </Suspense>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_33%] gap-8 lg:gap-16">
        <div className="flex flex-col gap-6 flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-max rounded-3xl border-2 border-gray3 p-4">
              <ImageMedia
                resource={profile.profileImage}
                imgClassName="aspect-square h-24 rounded-xl"
              />
              {/* <Thumbnail
                thumbnail={profile.profileImage?.url || '/images/logo.png'}
                title={profile.companyName || profile.fullName}
                size="full"
                className="aspect-square h-24 rounded-xl"
              /> */}
            </div>
            <h1 className="text-heading2">{profile.companyName || profile.fullName}</h1>
          </div>

          <div className="flex flex-col gap-4">
            {profile.headline && <p className="text-lg font-black">{profile.headline}</p>}
            <div className="flex flex-wrap gap-2 items-center">
              {relatedJobs.length > 0 && (
                <CustomMedusaButton
                  link={`#${profile.companyName || profile.fullName}-jobOpenings`}
                  title="View Open Positions"
                />
              )}
              <ShareBtn
                title={profile.companyName || profile.fullName}
                text={profile?.headline || profile.companyName || profile.fullName}
              />
              {profile.cv && (
                <CustomMedusaButton
                  link={
                    profile.cv?.url
                      ? profile.cv?.url?.startsWith('blob:')
                        ? profile.cv?.url || '#'
                        : `${process.env.NEXT_PUBLIC_SERVER_URL}${profile.cv?.url || ''}`
                      : '#'
                  }
                  title="View CV"
                />
              )}
              {profile.type !== 'jobSeeker' ? (
                <CustomMedusaButton link={'/post-a-job'} title="Post a Job" />
              ) : (
                <CustomMedusaButton link={'/jobs'} title="View Jobs" />
              )}
            </div>
          </div>

          {profile.summary && (
            <RichText data={profile.summary as any} className="p-0 custom-richText" />
          )}

          {profile && profile?.industySpecialization?.length > 0 && (
            <LabelList labelData={profile?.industySpecialization} variant="indutrySpecialization" />
          )}

          <div className="space-y-8">
            {profile.areaOfExpertise && (
              <NestedListing nestedList={profile.areaOfExpertise as string} variant="expertise" />
            )}
            <Suspense fallback={<ExperienceDescriptionCardSkeleton />}>
              {profile.experienceDetail && (
                <ExperienceDescriptionCard experienceDescription={profile.experienceDetail} />
              )}
            </Suspense>
            <Suspense fallback={<LabelListSkeleton />}>
              {profile?.keyClients && profile?.keyClients?.length > 0 && (
                <LabelList labelData={profile.keyClients} variant="defualt" />
              )}
            </Suspense>
            {projects && projects?.length > 0 && (
              <ProfileProjects projects={projects as Project[]} />
            )}

            {/* Industry Tie Ups */}
            {(profile && (profile.campusPlacementInfo as CampusPlacementInfo))?.industryTieUps && (
              <IndustryTieUps profile={profile} />
            )}

            {/* Campus Infrastructure */}
            {profile && (profile.campusPlacementInfo as CampusPlacementInfo)?.infrastructure && (
              <CampusInfrastructure profile={profile} />
            )}

            {/* Skills */}
            {skills && skills?.length > 0 && (
              <ProfileSkills skills={skills as Skill[]} profileType={profile} />
            )}

            {profile && (profile.contractorInfo as ContractorInfo)?.services && (
              <ContractorServices contractorServices={profile.contractorInfo as ContractorInfo} />
            )}

            {profile?.industriesServed && profile?.industriesServed.length > 0 && (
              <LabelList labelData={profile?.industriesServed} variant="industryServed" />
            )}

            {profile &&
              (profile?.companyInfo ||
                hasValidNestedValues(profile?.contractorInfo as ContractorInfo)) && (
                <ContractorCompanyInfoCard
                  complianceData={
                    (profile?.companyInfo || profile?.contractorInfo) as
                      | ContractorInfo
                      | CompanyInfo
                  }
                />
              )}

            {profile && profile.jobSeekerInfo && (
              <JobSeekerInfoCard jobSeekerInfo={profile.jobSeekerInfo} />
            )}

            {/* Consultant Freelancer Expertise */}
            {profile &&
              (profile['consultantInfo-freelancerInfo'] as ConsultantInfoFreelancerInfo)
                ?.expertise && (
                <ConsultantFreelancerExpertise
                  expertise={
                    profile['consultantInfo-freelancerInfo'] as ConsultantInfoFreelancerInfo
                  }
                />
              )}

            {/* Programs Offered */}
            {profile && profile.campusPlacementInfo && <ListOfPrograms profile={profile} />}

            {profile && (profile.campusPlacementInfo as CampusPlacementInfo) && (
              <div className="flex flex-col gap-4">
                {/* Student Statistics */}
                {profile && (profile?.campusPlacementInfo as CampusPlacementInfo) && (
                  <StudentStatistics profile={profile} />
                )}

                {/* Facilities */}
                {profile && (profile?.campusPlacementInfo as CampusPlacementInfo) && (
                  <Facilities profile={profile} />
                )}
              </div>
            )}

            {/* Training Overview */}
            {profile && (profile.trainerInfo as TrainerInfo) && (
              <TrainingOverview profile={profile} />
            )}

            {experiences && experiences?.length > 0 && (
              <ProfileExperiences experiences={experiences as Experience[]} />
            )}
          </div>
        </div>

        <Suspense fallback={<OverviewCardSkeleton />}>
          <OverviewCard profileData={profile} />
        </Suspense>
      </div>
      <div className="flex gap-8 flex-wrap items-start">
        {(hasValidNestedValues(profile.primaryContactPerson) ||
          hasValidNestedValues(profile.secondaryContactPerson)) && (
          <ProfileContactCard profile={profile} />
        )}

        {(hasValidNestedValues(profile.addressRegistered) ||
          hasValidNestedValues(profile.addressOperational)) && (
          <ProfileAddressCard profile={profile} />
        )}

        {hasValidNestedValues(profile.certifications) && (
          <ProfileCertifications certifications={profile.certifications} />
        )}
      </div>

      {profile.workImages && profile.workImages?.length > 0 && (
        <Gallery images={profile.workImages as Media[]} variant="workImages" />
      )}

      {((profile['consultantInfo-freelancerInfo'] as ConsultantInfoFreelancerInfo)?.licenseImage ||
        (profile.contractorInfo as ContractorInfo)?.licenseImage) && (
        <Gallery
          images={
            ((profile['consultantInfo-freelancerInfo'] as ConsultantInfoFreelancerInfo)
              ?.licenseImage as Media[]) || (profile.contractorInfo as ContractorInfo).licenseImage
          }
          variant="licenseImages"
        />
      )}
    </div>
  )
}

export default CompanyDetail
