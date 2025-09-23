import { ProfileType } from '@/lib/type'
import { Envelope, Phone } from '@medusajs/icons'
import React from 'react'

type Props = {
  profile: ProfileType
  //   secondary: ProfileType
}

const ProfileContactCard = ({ profile }: Props) => {
  const { primaryContactPerson, secondaryContactPerson } = profile
  return (
    <div className="flex flex-col flex-1 p-6 shadow-sm border-gray-100 border border-gray2/20 rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group h-auto">
      <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Phone className="w-5 h-5 text-orange-500" />
        Contact Information
      </h3>

      <div className="space-y-4">
        {primaryContactPerson &&
          (primaryContactPerson?.primaryContactPersonEmail ||
            primaryContactPerson?.primaryContactPersonName ||
            primaryContactPerson?.primaryContactPersonMobile ||
            primaryContactPerson?.primaryContactPersonDesignation) && (
            <div>
              <h4 className="font-bold text-gray-900 mb-2 text-xl">Primary Contact</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xl">
                  <span className="font-medium">
                    {primaryContactPerson?.primaryContactPersonName}
                  </span>
                </div>
                <div className="text-xl text-gray-600">
                  {primaryContactPerson?.primaryContactPersonDesignation}
                </div>
                <div className="flex items-center gap-2 text-xl text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{primaryContactPerson?.primaryContactPersonMobile}</span>
                </div>
                <div className="flex items-center gap-2 text-xl text-gray-600">
                  <Envelope className="w-4 h-4" />
                  <span>{primaryContactPerson?.primaryContactPersonEmail}</span>
                </div>
              </div>
            </div>
          )}

        {secondaryContactPerson &&
          (secondaryContactPerson.secondaryContactPersonEmail ||
            secondaryContactPerson.secondaryContactPersonName ||
            secondaryContactPerson.secondaryContactPersonMobile ||
            secondaryContactPerson.secondaryContactPersonDesignation) && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Secondary Contact</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium">
                    {secondaryContactPerson?.secondaryContactPersonName}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {secondaryContactPerson?.secondaryContactPersonDesignation}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{secondaryContactPerson?.secondaryContactPersonMobile}</span>
                </div>
              </div>
            </div>
          )}
      </div>
    </div>
  )
}

export default ProfileContactCard
