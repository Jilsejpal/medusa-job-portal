import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Code } from 'lucide-react'
import Link from 'next/link'
import { Skill } from '@/payload-types'

type Props = {
  skill: Skill
}

const SkillCard = ({ skill }: Props) => {
  const Wrapper = skill.url
    ? ({ children }: { children: React.ReactNode }) => (
        <Link href={skill.url || '#'} target="_blank" rel="noopener noreferrer">
          {children}
        </Link>
      )
    : ({ children }: { children: React.ReactNode }) => <>{children}</>

  return (
    <Wrapper>
      <Card className="border border-border rounded-2xl bg-gray3 backdrop-blur-md hover:shadow-lg transition-all duration-300 group p-2 overflow-hidden">
        <CardHeader>
          <div className="flex gap-2 sm:items-center sm:justify-start justify-center sm:text-start text-center">
            <div className="hidden sm:flex w-12 h-12 rounded-lg bg-gray3 Foreground items-center justify-center group-hover:bg-backgroundTheme/20 transition-colors">
              <Code className="w-6 h-6 text-backgroundTheme" />
            </div>
            <CardTitle className="text-lg font-semibold group-hover:text-backgroundTheme transition-colors">
              {skill.name}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="sr-only">{/* Placeholder for additional details */}</CardContent>
      </Card>
    </Wrapper>
  )
}

export default SkillCard
