import { ProfileType } from '@/lib/type'
import { MapPin } from 'lucide-react'
import React from 'react'

type Props = {
  profile: ProfileType
}

const ProfileAddressCard = ({ profile }: Props) => {
  const { addressRegistered, addressOperational, type } = profile

  return (
    <div className="flex flex-col flex-1 p-6 shadow-sm border border-gray2/20 rounded-2xl bg-gray3  hover:shadow-lg transition-all duration-300 group">
      <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-orange-500" />
        Address
      </h3>

      <div className="space-y-4">
        {(addressRegistered?.registeredAddress ||
          addressRegistered?.registeredState ||
          addressRegistered?.registeredCountry ||
          addressRegistered?.registeredCity) && (
          <div className="space-y-2">
            <h4 className="font-bold text-xl">
              {type === 'jobSeeker' ? 'Permanent Address' : 'Registered Office'}
            </h4>
            <p className="text-xl text-gray2">
              {addressRegistered?.registeredAddress}
              <br />
              {addressRegistered?.registeredCity}, {addressRegistered?.registeredState},{' '}
              {addressRegistered?.registeredCountry}
            </p>
          </div>
        )}

        {(addressOperational?.operationalAddress ||
          addressOperational?.operationalCity ||
          addressOperational?.operationalCountry ||
          addressOperational?.operationalState) && (
          <div className="space-y-2">
            <h4 className="font-bold text-xl">
              {type === 'jobSeeker' ? 'Temporary Address' : 'Operational Office'}
            </h4>
            <p className="text-xl text-gray2">
              {addressOperational?.operationalAddress}
              <br />
              {addressOperational?.operationalCity}, {addressOperational?.operationalState},{' '}
              {addressOperational?.operationalCountry}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfileAddressCard
