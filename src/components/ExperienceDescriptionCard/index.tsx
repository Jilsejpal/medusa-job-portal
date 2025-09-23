import React from 'react'

type Props = {
  experienceDescription: any
}

const ExperienceDescriptionCard = ({ experienceDescription }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-heading4 font-semibold text-foreground">Experience Description</h2>
      <p className="text-muted-foreground text-xl">
        Professional background and career accomplishments
      </p>
      <p className="rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group p-4 text-xl">
        {experienceDescription}
      </p>
    </div>
  )
}

export default ExperienceDescriptionCard
