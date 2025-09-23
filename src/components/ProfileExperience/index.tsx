import React from 'react'
import ExperienceCard from '../ExperienceCard'
import { Experience } from '@/payload-types'
import { ExperienceType } from '@/lib/type'

type Props = {
  experiences?: Experience[]
}

const ProfileExperiences = ({ experiences }: Props) => {
  if (!experiences) return null
  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col gap-4">
        <h2 className="text-heading4 font-semibold text-foreground">Professional Experience</h2>
        <p className="text-gray2 text-xl">Career journey and professional achievements</p>
      </div>

      <div className="space-y-6">
        {experiences.length > 0 &&
          experiences.map((exp, index) => (
            <ExperienceCard key={index} exp={exp as ExperienceType} />
          ))}
      </div>
    </div>
  )
}

export default ProfileExperiences
