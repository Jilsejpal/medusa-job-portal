import { ProfileType } from '@/lib/type'
import React from 'react'
import { CampusPlacementInfo } from '@/payload-types'

type Props = {
  profile: ProfileType
}

const IndustryTieUps = ({ profile }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-heading4 font-semibold text-foreground">Industry Tie Ups</h2>
      <p className="text-muted-foreground text-xl">
        Collaborations, partnerships, and associations with companies or organizations for
        internships, training, placements, or joint research initiatives.
      </p>
      <p className="rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group p-4">
        {(profile.campusPlacementInfo as CampusPlacementInfo).industryTieUps}
        {/* (profile?.campusPlacementInfo as CampusPlacementInfo).industryTieUps */}
      </p>
    </div>
  )
}

export default IndustryTieUps
