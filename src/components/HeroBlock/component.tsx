import React from 'react'
import { ImageMedia } from '../Media/ImageMedia'

type Props = {
  className?: string
  hero: any
}

export const HeroBlock = ({ hero }: Props) => {
  const { image, title, description } = hero

  return (
    <div className="bg-black lg:w-[88%] lg:rounded-tr-3xl lg:rounded-br-3xl overflow-hidden">
      <div className="max-w-[1240px] mx-auto text-center px-8 py-16">
        <h1 className="text-heading3 text-white font-semibold mb-4">{title}</h1>
        {description && <p className="text-white max-w-3xl mx-auto mb-8">{description}</p>}
        <ImageMedia resource={image} imgClassName="rounded-3xl w-full aspect-[5/3] object-cover" />
      </div>
    </div>
  )
}
