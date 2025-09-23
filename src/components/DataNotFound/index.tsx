import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
// import SadEmoji from '@/public/icons/sadEmoji.svg'
import CustomMedusaButton from '../CustomMedusaButton'

type Props = {
  title: string
  description: string
  buttonLabel: string
  buttonLink: string
}

const DataNotFound = ({ title, description, buttonLabel, buttonLink }: Props) => {
  return (
    <div className="col-span-2 flex justify-center">
      <Card className="w-full h-full shadow-sm border-0 bg-gray3">
        <CardContent className="flex flex-col items-center text-center p-12 space-y-4">
          {/* <div className="text-backgroundTheme">
            <SadEmoji />
          </div> */}

          <h2 className="text-2xl font-semibold text-gray-900">{title || 'Data Not Found'}</h2>

          <p className="text-gray-600 leading-relaxed">
            {description || 'Try exploring all available Jobs.'}
          </p>
          <CustomMedusaButton link={buttonLink || '/jobs'} title={buttonLabel || 'All Jobs'} />
        </CardContent>
      </Card>
    </div>
    // </div>
  )
}

export default DataNotFound
