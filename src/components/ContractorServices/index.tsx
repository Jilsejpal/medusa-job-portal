import { ContractorInfo } from '@/payload-types'
import React from 'react'

type Props = {
  contractorServices: ContractorInfo
}

const ContractorServices = ({ contractorServices }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-heading4 font-semibold text-foreground">Services</h2>
      <p className="text-muted-foreground text-xl">
        A showcase of the professional services we offer to our clients.
      </p>
      <p className="rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 group p-4">
        {contractorServices.services}
      </p>
    </div>
  )
}

export default ContractorServices
