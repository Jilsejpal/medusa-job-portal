import { ProfileType } from '@/lib/type'
import { CampusPlacementInfo } from '@/payload-types'
import { Check } from '@medusajs/icons'
import React from 'react'

type Props = {
  profile: ProfileType
}

const Facilities = ({ profile }: Props) => {
  return (
    <div className="flex flex-col gap-4 shadow-sm border-gray-100 border border-gray2/20 rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 p-4 h-full">
      <h3 className="text-xl font-bold flex items-center gap-2">Facilities</h3>
      <div className="p-4 flex flex-col justify-between flex-1 gap-4">
        <div className="space-y-3">
          {[
            {
              name: 'Interview Halls',
              available: (profile?.campusPlacementInfo as CampusPlacementInfo)?.interviewHalls,
            },
            {
              name: 'Auditorium',
              available: (profile?.campusPlacementInfo as CampusPlacementInfo)?.auditorium,
            },
            {
              name: 'Tech Support',
              available: (profile?.campusPlacementInfo as CampusPlacementInfo)?.techSupport,
            },
            {
              name: 'Recruiter Support',
              available: (profile?.campusPlacementInfo as CampusPlacementInfo)?.recruiterSupport,
            },
          ].map((facility, index) => (
            <div key={index} className="flex items-center justify-between">
              <p className="text-muted-foreground">{facility.name}</p>
              {facility.available ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <div className="w-4 h-4 rounded-full bg-gray-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Facilities
