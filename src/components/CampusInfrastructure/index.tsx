import { ProfileType } from '@/lib/type'
import { CampusPlacementInfo } from '@/payload-types'
import React from 'react'

type Props = {
  profile: ProfileType
}

const CampusInfrastructure = ({ profile }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-heading4 font-semibold text-foreground">Campus Infrastructure</h2>
      <p className="text-muted-foreground text-xl">
        Details about the physical and technological facilities available on campus, including
        classrooms, labs, libraries, hostels, sports complexes, and other student amenities.
      </p>
      <p className="rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group p-4">
        {(profile.campusPlacementInfo as CampusPlacementInfo).infrastructure}
        {/* (profile?.campusPlacementInfo as CampusPlacementInfo).industryTieUps */}
      </p>
    </div>
  )
}

export default CampusInfrastructure
