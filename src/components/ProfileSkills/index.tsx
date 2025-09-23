import React from 'react'
import SkillCard from '../SkillCard'
import { Skill } from '@/payload-types'
import { ProfileType } from '@/lib/type'

type Props = {
  skills: Skill[]
  profileType?: ProfileType
}

const titleMap: Record<string, string> = {
  company: 'Tools, Tech & Talent',
  contractor: 'Tools, Tech & Talent',
  jobSeeker: 'Tools, Tech & Talent',
  trainer: 'Tools, Tech & Talent',
  'consultant-freelancer': 'Tools, Tech & Talent',
  'campus-placement': 'Students having Skills and Expertise',
  default: 'Skills and Expertise',
}

const summaryMap: Record<string, string> = {
  company: 'Technologies and tools we work with',
  contractor: 'Skills and Experience we skilled in',
  jobSeeker: 'Technologies and tools I work with',
  trainer: 'My expertise in various fields, technologies, and tools.',
  'consultant-freelancer': 'Technologies and tools I work with',
  'campus-placement': 'Technologies and tools students are trained in',
  default: 'Technologies and tools I work with',
}

const ProfileSkills = ({ skills, profileType }: Props) => {
  const title = titleMap[profileType?.type ?? 'default']
  const summary = summaryMap[profileType?.type ?? 'default']

  if (!skills) return null
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        <h2 className="text-heading4 font-semibold text-foreground">{title}</h2>
        <p className="text-muted-foreground text-xl">Technologies and tools I work with</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
        {skills.length > 0 && skills.map((skill, index) => <SkillCard skill={skill} key={index} />)}
      </div>
    </div>
  )
}

export default ProfileSkills
