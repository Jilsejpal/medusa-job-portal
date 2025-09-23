import { ConsultantInfoFreelancerInfo } from '@/payload-types'
import React from 'react'

type Props = {
  expertise: ConsultantInfoFreelancerInfo
}

const ListOfPrograms = ({ expertise }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        {/* <GraduationCap /> */}
        <h2 className="text-heading4 font-semibold text-foreground">
          Consultant-Freelancer Experties
        </h2>
        <p className="text-muted-foreground text-xl">
          A detailed view of the consultant or freelancer’s areas of expertise.
        </p>
      </div>
      <div className="flex flex-row flex-1 gap-4 flex-wrap p-6 shadow-sm border-gray-100 border border-gray2/20 rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group h-auto">
        {(expertise as ConsultantInfoFreelancerInfo)?.expertise?.map((experty, index) => {
          return (
            <div key={index} className="p-3 bg-primary/70 rounded-3xl">
              <div className="flex items-center gap-2">
                {/* <BookOpen className="w-4 h-4 text-backgroundTheme" /> */}
                <span className="font-medium text-gray-800">{experty.value}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ListOfPrograms
