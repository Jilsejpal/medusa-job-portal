import React from 'react'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import { ImageMedia } from '@/components/Media/ImageMedia'

export const MediumImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <div className="bg-black grid grid-cols-1 lg:grid-cols-[60%,1fr] lg:flex-row lg:w-[88%] lg:rounded-tr-3xl lg:rounded-br-3xl">
      <ImageMedia resource={media} />
      <div className="p-10">
        {richText && (
          <RichText className="mb-6 text-white font-inter" data={richText} enableGutter={false} />
        )}

        {Array.isArray(links) && links.length > 0 && (
          <ul className="flex gap-4">
            {links.map(({ link }, i) => {
              return (
                <li key={i}>
                  <CMSLink {...link} />
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
