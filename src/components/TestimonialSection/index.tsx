import { Button } from '@medusajs/ui'
import Link from 'next/link'
import React from 'react'
import TestimonialCarosel from '../TestimonialCarosel'
import { ArrowUpRightMicro } from '@medusajs/icons'
import CustomMedusaButton from '../CustomMedusaButton'

type Props = {
  data: any[]
  selectedCollection: string
}

const TestimonialSection = ({ data, selectedCollection }: Props) => {
  return (
    <div className="container flex max-lg:flex-col md:gap-20 gap-10">
      <div className="bg-black rounded-3xl p-10 flex flex-col gap-20 justify-between basis-[35%]">
        <div className="flex flex-col gap-6">
          <p className="text-xl font-semibold text-white">
            Our dedicated support team is available around the clock to assist you with any
            inquiries or issues.
          </p>
          <CustomMedusaButton link="/contact" title="Contact Us" />
        </div>
        <div className="flex justify-between gap-8">
          <div>
            <p className="text-5xl font-bold text-white">
              100<span className="text-white">+</span>
            </p>
            <p className="text-sm text-white">A wide range of industries</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-white">
              25<span className="text-white">+</span>
            </p>
            <p className="text-sm text-white">Found their dream jobs</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-10 flex-1 overflow-hidden p-2">
        <h2 className="text-heading2">Journey to success</h2>
        <TestimonialCarosel testimonials={data as any[]} />
      </div>
    </div>
  )
}

export default TestimonialSection
