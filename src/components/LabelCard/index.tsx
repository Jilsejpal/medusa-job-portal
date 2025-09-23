import { keyClientsType } from '@/lib/type'
import { IndustySpecialization } from '@/payload-types'
import React from 'react'

type Props = {
  data: keyClientsType | IndustySpecialization
}

const LabelCard = ({ data }: Props) => {
  return (
    <div className="flex flex-wrap gap-3">
      <span className="bg-primary/70 px-4 py-2 font-semibold text-foreground hover:bg-primary hover:shadow-lg rounded-2xl p-2">
        {(data as keyClientsType).value || (data as IndustySpecialization).specialization || 'N/A'}
      </span>
    </div>
  )
}

export default LabelCard
