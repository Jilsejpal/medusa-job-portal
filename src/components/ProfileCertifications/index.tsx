import { ProfileType } from '@/lib/type'
import React from 'react'
import { Award } from 'lucide-react'

type Props = {
  certifications: ProfileType['certifications']
}

const getCertificationName = (key: string) => {
  const certNames: { [key: string]: string } = {
    governmentCertificates: 'Government Certificates',
    incorporationCertificate: 'Incorporation Certificate',
    pan: 'PAN Card',
    gst: 'GST Registration',
    msmeCertificates: 'MSME Certificates',
    tradeLicense: 'Trade License',
    shopAndEstablishmentCertificate: 'Shop & Establishment',
    selfAadharCard: 'Aadhar Card',
    udhyogAadharCard: 'Udhyog Aadhar',
    tdsExemptionCertificate: 'TDS Exemption',
    insuranceCertificate: 'Insurance Certificate',
  }
  return certNames[key] || key
}

const ProfileCertifications = ({ certifications }: Props) => {
  return (
    <div className="flex-1 p-6 shadow-sm border-gray-100 border border-gray2/20 rounded-2xl bg-gray3  hover:shadow-lg transition-all duration-300 group">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Award className="w-5 h-5 text-orange-500" />
        Certifications
      </h3>
      <div className="grid grid-cols-1 gap-2">
        {certifications &&
          Object.entries(certifications).map(([key, value]) => {
            if (key === 'incorporationDate' || typeof value !== 'boolean') return null

            return (
              <div key={key} className="flex items-center gap-2">
                <div
                  className={`w-3 h-3 rounded-full ${value ? 'bg-green-500' : 'bg-gray-300'}`}
                ></div>
                <span className={`text-sm ${value ? 'text-gray-900' : 'text-gray-400'}`}>
                  {getCertificationName(key)}
                </span>
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default ProfileCertifications
