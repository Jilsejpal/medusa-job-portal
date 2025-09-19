import React from 'react'
import type { CallToActionBlock as CTABlockProps } from '@/payload-types'
import RichText from '@/components/RichText'
import ExploreJobs from '@/components/ExploreJobs'
import HowItWorks from '@/components/HowItWorks'

export const CallToActionBlock: React.FC<CTABlockProps> = ({
  richText,
  buttonLink,
  select,
  steps,
  type,
  image,
}) => {
  if (select === 'how_it_works_section') {
    return <HowItWorks richText={richText} buttonLink={buttonLink!} steps={steps} image={image} />
  } else if (select === 'job_types_section') {
    return <ExploreJobs richText={richText} buttonLink={buttonLink!} type={type} />
  } else
    return (
      <div className="container">
        <div className="bg-card rounded border-border border p-4 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
          <div className="max-w-[48rem] flex items-center">
            {richText && <RichText className="mb-0" data={richText} enableGutter={false} />}
          </div>
          {/* <div className="flex flex-col gap-8">
          {(links || []).map(({ link }, i) => {
            return <CMSLink key={i} size="lg" {...link} />
          })}
        </div> */}
        </div>
      </div>
    )
}
