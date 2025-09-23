import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Code, Lightbulb, IndianRupee } from 'lucide-react'
import { ExperienceType } from '@/lib/type'
import { Badge } from '@/components/ui/badge'
import CustomMedusaButton from '../CustomMedusaButton'
import { MapPin, Calendar, ServerStack } from '@medusajs/icons'

type Props = {
  exp: ExperienceType
}

const ExperienceCard = ({ exp }: Props) => {
  return (
    <Card className="border border-border rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group relative">
      <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between p-4 pb-2">
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 rounded-lg bg-backgroundTheme/10 flex items-center justify-center group-hover:bg-backgroundTheme/20 transition-colors">
            <Lightbulb className="w-6 h-6 text-backgroundTheme" />
          </div>
          <div className="flex flex-col gap-2">
            {exp?.jobsTitle?.title && (
              <CardTitle className="text-xl font-semibold group-hover:text-backgroundTheme transition-colors">
                {exp?.jobsTitle?.title}
              </CardTitle>
            )}
            {exp.company && <p className="text-lg font-medium">{exp.company}</p>}
            {(exp.joinLeaveDate || exp.location || exp.experienceType) && (
              <div className="flex flex-wrap items-center gap-4 text-lg">
                {exp.joinLeaveDate && (
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.joinLeaveDate}</span>
                  </div>
                )}
                {exp.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                )}
                {exp.experienceType && (
                  <div className="py-1 px-2 bg-backgroundTheme/20 rounded-lg">
                    <span className="capitalize">{exp.experienceType}</span>
                  </div>
                )}
              </div>
            )}
            {(exp?.jobProfile || exp.jobSalaryRange?.salary) && (
              <div className="flex justify-between md:items-center items-start flex-col md:flex-row gap-4 text-lg">
                {exp.jobProfile && (
                  <p className="">
                    <span className="font-semibold">Job Profile :</span> {exp.jobProfile}
                  </p>
                )}
                {exp.jobSalaryRange?.salary && (
                  <span className="bg-white rounded-3xl py-1 px-2 flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" />
                    {exp?.jobSalaryRange?.salary}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {exp.currentCompany === 'yes' && (
            <p className="bg-backgroundTheme text-white  rounded-lg py-1.5 px-2 self-center text-sm align-middle md:block hidden">
              Currently Working
            </p>
          )}
          {exp?.website && <CustomMedusaButton link={exp?.website} title="Visit" />}
        </div>
      </CardHeader>

      {exp.summary && (
        <CardContent className="space-y-4">
          <div className="p-4 bg-white rounded-xl border border-gray2/20">
            <p className="text-lg leading-relaxed">{exp.summary}</p>
          </div>

          <div className="space-y-4">
            {exp.currentCompany === 'yes' && (
              <p className="bg-backgroundTheme text-white rounded-lg p-2 self-center text-sm align-middle md:hidden text-center">
                Currently Working
              </p>
            )}
            <div className="md:hidden">
              {exp?.website && <CustomMedusaButton link={exp?.website} title="Visit" />}
            </div>
          </div>

          <div className="space-y-4">
            {exp.skillsUsed && exp.skillsUsed?.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Code className="w-5 h-5 text-black" />
                  <h3 className="font-semibold text-gray-900">Primary Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.skillsUsed.map((skill, index) => (
                    <Badge
                      key={skill.id}
                      variant="secondary"
                      className="text-lg bg-backgroundTheme/10 text-backgroundTheme hover:bg-backgroundTheme/20 transition-colors"
                    >
                      {skill.value}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {exp.itSkillsKnowledge && exp.itSkillsKnowledge.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ServerStack className="w-5 h-5 text-black" />
                  <h3 className="font-semibold text-gray-900">IT Skills and Knowledge</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.itSkillsKnowledge.map((skill, index) => (
                    <Badge
                      key={skill.id}
                      variant="outline"
                      className="text-lg bg-backgroundTheme/10 text-backgroundTheme hover:bg-backgroundTheme/20 transition-colors"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {skill.value}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}

export default ExperienceCard
