import { Media } from '@/payload-types'
import Image from 'next/image'
import React from 'react'

type Props = {
  variant: 'workImages' | 'licenseImages'
  images: Media[]
}

const Gallery = ({ variant, images }: Props) => {
  const hasImages = images && images.length > 0

  return (
    <div className="space-y-8">
      <div className="space-y-8">
        {hasImages && (
          <div className="flex flex-col gap-4">
            <h2 className="text-heading4 font-semibold text-foreground">
              {variant === 'workImages' ? 'Work Gallery' : 'License / Certificates Images'}
            </h2>
            <p className="text-gray2 text-xl">
              {variant === 'workImages'
                ? 'A visual journey through our work'
                : 'Proof of expertise through our official licenses and certifications.'}
            </p>
          </div>
        )}

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {hasImages &&
            images
              .filter((item) => typeof item === 'object' && item !== null)
              .map((galleryItem: any, index) => (
                <div
                  key={galleryItem?.id ?? index}
                  className="break-inside-avoid mb-4 rounded-lg overflow-hidden bg-gray-100"
                >
                  <Image
                    src={
                      galleryItem?.url?.startsWith('blob:')
                        ? galleryItem.url
                        : `${process.env.NEXT_PUBLIC_SERVER_URL}${galleryItem?.url || ''}`
                    }
                    alt={galleryItem?.alt}
                    width={galleryItem?.width || 800}
                    height={galleryItem?.height || 600}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery
