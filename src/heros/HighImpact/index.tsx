import React from 'react'
import { ImageMedia } from '@/components/Media/ImageMedia'
import RichText from '@/components/RichText'
import { Page } from '@/payload-types'

export const HighImpactHero: React.FC<Page['hero']> = ({ media, richText }) => {
  return (
    <div className="relative w-full">
      <ImageMedia resource={media} imgClassName="w-full aspect-[3/1] object-cover object-center" />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center px-6">
        {richText && (
          <div className="text-white text-center max-w-3xl">
            <RichText data={richText} enableGutter={false} />
          </div>
        )}
      </div>
    </div>
  )
}
