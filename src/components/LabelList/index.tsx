import { keyClientsType } from '@/lib/type'
import React from 'react'
import LabelCard from '../LabelCard'
import { IndustySpecialization } from '@/payload-types'

type Props = {
  labelData: keyClientsType[] | IndustySpecialization[]
  variant: 'defualt' | 'industryServed' | 'indutrySpecialization'
}

const LabelList = ({ labelData, variant }: Props) => {
  if (!Array.isArray(labelData) || labelData.length === 0) {
    return null
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4">
        <h2 className="text-heading4 font-semibold text-foreground">
          {variant === 'industryServed'
            ? 'Industry Served'
            : variant === 'indutrySpecialization'
              ? 'Industry Specialization'
              : 'Key Clients'}
        </h2>
        <p className="text-gray2 text-xl">
          {variant === 'industryServed'
            ? 'A broad spectrum of sectors we proudly support with our solutions.'
            : variant === 'indutrySpecialization'
              ? 'Expertise tailored to the unique demands of specific industries we serve.'
              : "A showcase of the trusted brands and organizations we've partnered with."}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {labelData.map((data) => (
          <LabelCard data={data} key={data.id} />
        ))}
      </div>
    </div>
  )
}

export default LabelList
