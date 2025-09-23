import { ProfileType } from '@/lib/type'
import { CampusPlacementInfo, JobQualification } from '@/payload-types'
import { BookOpen } from '@medusajs/icons'

import React from 'react'

type Props = {
  profile: ProfileType
}

const ListOfPrograms = ({ profile }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-xl">
        {/* <GraduationCap /> */}
        <h2 className="text-heading4 font-semibold text-foreground">Programs Offered</h2>
      </div>
      <div className="flex flex-row flex-1 gap-4 flex-wrap p-6 shadow-sm border-gray-100 border border-gray2/20 rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group h-auto">
        {(profile.campusPlacementInfo as CampusPlacementInfo).programList?.map((program, index) => {
          return (
            <div key={index} className="p-3 bg-primary/70 rounded-3xl">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-backgroundTheme" />
                <span className="font-medium text-gray-800">
                  {(program as JobQualification).qualification}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ListOfPrograms
