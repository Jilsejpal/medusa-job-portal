import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Project } from '@/payload-types'
import CustomMedusaButton from '../CustomMedusaButton'
import { BuildingStorefront, Calendar, MapPin } from '@medusajs/icons'

type Props = {
  project: Project
}

const ProjectCard = ({ project }: Props) => {
  if (!project) return null

  return (
    <Card className="rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between p-4 pb-2">
        <div className="w-12 h-12 rounded-lg bg-backgroundTheme/10 flex items-center justify-center group-hover:bg-backgroundTheme/20 transition-colors">
          <BuildingStorefront className="w-6 h-6 text-backbg-backgroundTheme" />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          {project.name && (
            <CardTitle className="text-xl font-semibold text-foreground group-hover:text-backbg-backgroundTheme transition-colors">
              {project.name}
            </CardTitle>
          )}
          <div className="flex flex-wrap items-center gap-4 text-lg">
            {project.dateRange && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{project.dateRange}</span>
              </div>
            )}
            {project.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{project.location}</span>
              </div>
            )}
          </div>
        </div>
        {project.website && <CustomMedusaButton link={project.website} title="View" />}
      </CardHeader>

      <CardContent className="space-y-4">
        {project.description && <p className="text-lg leading-relaxed">{project.description}</p>}
        <div>
          {project.summary && (
            <div className="p-4 bg-white rounded-xl border border-gray2/20">
              <p className="text-lg font-medium text-foreground">{project.summary}</p>
            </div>
          )}
        </div>
        <div>
          {project.keywords && project.keywords.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.keywords.map((keyword) => (
                <Badge
                  key={keyword.id}
                  variant="outline"
                  className="text-lg bg-backgroundTheme/10 text-babg-backgroundTheme hover:bg-backgroundTheme/20 transition-colors"
                >
                  {keyword.value}
                </Badge>
              ))}
            </div>
          )}
        </div>
        <div>{project.website && <CustomMedusaButton link={project.website} title="View" />}</div>
      </CardContent>
    </Card>
  )
}

export default ProjectCard
