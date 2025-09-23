import React from 'react'
import { Badge } from '@/components/ui/badge'
import { JobSeekerInfoType } from '@/lib/type'
import { cn } from '@/utilities/ui'

type Props = {
  jobSeekerInfo: JobSeekerInfoType
}

const InfoCell = ({
  title,
  value,
  valueClassName,
}: {
  title: string
  value: string | null | undefined
  valueClassName?: string
}) => {
  return (
    <div className="text-center p-3 bg-white rounded-lg">
      <div className="text-xl">{title}</div>
      <div className={cn('font-bold capitalize', valueClassName)}>{value ?? 'N/A'}</div>
    </div>
  )
}

const JobSeekerInfoCard = ({ jobSeekerInfo }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        <h2 className="text-heading4 font-semibold text-foreground">Job Seeker Information</h2>
        <p className="text-muted-foreground text-xl">
          Essential details about the job seeker and their professional background.
        </p>
      </div>
      <div className="space-y-4 bg-gray3 p-4 rounded-3xl hover:shadow-lg transition-all duration-300">
        {/* Basic Info Grid */}
        <div className="grid grid-cols-1  sm:grid-cols-2 gap-4">
          {jobSeekerInfo?.lastCurrentJobTitle && (
            <InfoCell
              title="Last / Current Job Title"
              value={jobSeekerInfo.lastCurrentJobTitle.title}
              valueClassName="text-backgroundTheme"
            />
          )}

          {jobSeekerInfo && jobSeekerInfo.lastCurrentJobCategory && (
            <InfoCell
              title="Last / Current Job Category"
              value={jobSeekerInfo.lastCurrentJobCategory.name}
              valueClassName="text-backgroundTheme"
            />
          )}

          {jobSeekerInfo && jobSeekerInfo.experience && (
            <InfoCell title="Experience" value={jobSeekerInfo.experience} />
          )}

          {jobSeekerInfo && jobSeekerInfo.noticePeriod && (
            <InfoCell title="Notice Period" value={jobSeekerInfo.noticePeriod} />
          )}

          {jobSeekerInfo && jobSeekerInfo?.jobQualifications?.length > 0 && (
            <div className="sm:col-span-2 space-y-2">
              <h3 className="font-semibold text-black">Education</h3>
              <div className="flex flex-wrap gap-2">
                {jobSeekerInfo?.jobQualifications?.map((education) => (
                  <Badge
                    key={education.id}
                    variant="outline"
                    className="px-3 py-1 text-sm font-semibold bg-backgroundTheme/10 text-backgroundTheme hover:bg-backgroundTheme/20"
                  >
                    {education?.qualification || 'N/A'}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Job Details Grid */}
          {jobSeekerInfo && jobSeekerInfo.prefferedJobCategory && (
            <InfoCell
              title="Preferred Job Category"
              value={jobSeekerInfo.prefferedJobCategory.name}
              valueClassName="text-backgroundTheme"
            />
          )}

          {jobSeekerInfo && jobSeekerInfo.prefferedLocation && (
            <InfoCell
              title="Preferred Location"
              value={jobSeekerInfo.prefferedLocation}
              valueClassName="text-backgroundTheme"
            />
          )}

          {jobSeekerInfo && jobSeekerInfo.jobSalaryRange && (
            <InfoCell title="Preferred Salary" value={jobSeekerInfo.jobSalaryRange.salary} />
          )}

          {jobSeekerInfo && jobSeekerInfo.comfortableShifts && (
            <InfoCell title="Preferred Shifts" value={jobSeekerInfo.comfortableShifts} />
          )}

          {jobSeekerInfo && jobSeekerInfo.jobType && (
            <InfoCell title="Employment Looking For" value={jobSeekerInfo.jobType} />
          )}

          {jobSeekerInfo && (
            <InfoCell
              title="Ready to Start Immediately"
              value={jobSeekerInfo.readyToWork ? 'Yes' : 'No'}
            />
          )}

          {/* Languages */}
          {jobSeekerInfo.languages && jobSeekerInfo.languages.length > 0 && (
            <div className="space-y-2 sm:col-span-2">
              <h3 className="font-semibold text-black">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {jobSeekerInfo.languages?.map((language) => (
                  <Badge
                    key={language.id}
                    variant="outline"
                    className="px-3 py-1 text-sm font-semibold bg-backgroundTheme/10 text-backgroundTheme hover:bg-backgroundTheme/20"
                  >
                    {language.value}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {jobSeekerInfo.additionalBenifits && (
            <div className="sm:col-span-2 space-y-2">
              <h4 className="font-semibold text-black">Additional Benefits</h4>
              <p className="text-black text-lg bg-white p-2 rounded-lg">
                {jobSeekerInfo.additionalBenifits}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default JobSeekerInfoCard
