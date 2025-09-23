import SplitScreenWrapper from '@/components/SplitScreenWrapper'
import React from 'react'
import CustomMedusaButton from '../CustomMedusaButton'

const BeginJourney = ({
  title,
  description,
  buttonTitle,
  buttonLink,
}: {
  title: string
  description: string
  buttonTitle: string
  buttonLink: string
}) => {
  return (
    <div className="p-10 sm:p-16 lg:p-24 flex justify-between max-md:flex-col gap-10 bg-black lg:w-[88%] lg:rounded-tr-3xl lg:rounded-br-3xl overflow-hidden">
      <div className="flex flex-col gap-4">
        <h2 className="text-heading2 text-white">{title || 'Begin your new journey with us.'}</h2>
        <p className="text-white">
          {description ||
            'We value your input and continuously strive to improve our platform based on users.'}
        </p>
      </div>
      <CustomMedusaButton title={buttonTitle || 'Explore Jobs'} link={buttonLink || '/jobs'} />
    </div>
  )
}

export default BeginJourney
