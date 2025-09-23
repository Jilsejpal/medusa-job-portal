import React from 'react'

import ProjectCard from '../ProjectCard'
import { Project } from '@/payload-types'

type Props = {
  projects: Project[]
}

const ProfileProjects = ({ projects }: Props) => {
  if (!projects) return null
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        <h2 className="text-heading4 font-semibold text-foreground">Featured Projects</h2>
        <p className="text-muted-foreground text-xl">
          Showcasing impactful work and innovative solutions
        </p>
      </div>

      <div className="grid gap-6 md:gap-8">
        {Array.isArray(projects) &&
          projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </div>
  )
}

export default ProfileProjects
