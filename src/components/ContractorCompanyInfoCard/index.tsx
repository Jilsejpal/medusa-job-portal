import { Badge } from '@/components/ui/badge'
import { CompanyInfo, ContractorInfo } from '@/payload-types'
import { Check, XMark, ShieldCheck, Users } from '@medusajs/icons'
import { FileCheck, AlertTriangle } from 'lucide-react'

type ContractorInfoProps = {
  complianceData: ContractorInfo | CompanyInfo
}

export default function ContractorCompanyInfoCard({ complianceData }: ContractorInfoProps) {
  const getComplianceStatus = (value: boolean | null) => {
    if (value === true) {
      return { icon: Check, color: 'text-black', bg: 'bg-primary/70', text: 'Compliant' }
    } else if (value === false) {
      return { icon: XMark, color: 'text-black', bg: 'bg-white', text: 'Non-Compliant' }
    } else {
      return { icon: AlertTriangle, color: 'text-black', bg: 'bg-white', text: 'Pending' }
    }
  }

  const complianceItems = [
    {
      label: 'EPF/ESIC/PT Registrations',
      value: complianceData?.epfEsicPtRegistrations,
      icon: Users,
    },
    {
      label: 'Labour License',
      value: complianceData?.labourLicense,
      icon: FileCheck,
    },
    {
      label: 'Safety Compliance Certificates',
      value: complianceData?.safetyComplianceCertificates,
      icon: ShieldCheck,
    },
    {
      label: 'Labour Tax Compliance Declaration',
      value: complianceData?.labourTaxComplianceDeclaration,
      icon: FileCheck,
    },
    {
      label: 'No Child Labour & Minimum Wage Declaration',
      value: complianceData?.noChildLabourMinimumWageDeclaration,
      icon: Users,
    },
  ]

  return (
    <div>
      <div className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-4">
            <h2 className="text-heading4 font-semibold text-foreground">Compliance Information</h2>
            <p className="text-muted-foreground text-xl">
              Compliance status and availability details
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 border border-gray2/20 rounded-3xl bg-gray3  hover:shadow-lg transition-all duration-300 group p-4">
        {/* Availability Section */}

        {/* Compliance Items */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray2">Compliance Status</h3>
          <div className="space-y-3">
            {complianceItems.map((item, index) => {
              const status = getComplianceStatus(item.value || null)
              const StatusIcon = status.icon
              const ItemIcon = item.icon

              return (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:shadow-sm ${status.bg} border-opacity-50`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-white/80 rounded-lg">
                      <ItemIcon className="w-4 h-4 text-black" />
                    </div>
                    <span className="font-medium text-gray1 text-sm">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusIcon className={`w-4 h-4 ${status.color}`} />
                    <Badge
                      variant="outline"
                      className={`text-xs ${status.color} border-current bg-white/50`}
                    >
                      {status.text}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
