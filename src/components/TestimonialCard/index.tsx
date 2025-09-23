import React from 'react'

import { cn } from '@/utilities/ui'
import { ImageMedia } from '../Media/ImageMedia'
import { StarSolid, Star } from '@medusajs/icons'
type Props = {
  testimonial: any
  variant?: 'default' | 'about'
}

const TestimonialCard = ({ testimonial, variant = 'default' }: Props) => {
  const renderStars = () => (
    <div className={`flex gap-1`}>
      {[...Array(testimonial.rating)].map((_, i) => (
        <StarSolid key={i} color="#FDB813" />
      ))}
      {[...Array(5 - testimonial.rating)].map((_, i) => (
        <Star key={`empty-${i}`} color="#FDB813" />
      ))}
    </div>
  )

  return (
    <div
      className={cn('flex flex-col gap-4 h-full', {
        'aspect-[7/5] bg-gray3 max-w-[500px] rounded-3xl p-8': variant === 'about',
      })}
    >
      {variant === 'about' && renderStars()}
      {variant === 'default' && testimonial.image && (
        <div className="flex items-center gap-4">
          <ImageMedia resource={testimonial.image} imgClassName="w-20 aspect-square rounded-full" />
        </div>
      )}

      <div className="flex-1">
        <p
          className={cn('line-clamp-4', {
            'text-xl': variant === 'default',
            'text-body': variant === 'about',
          })}
        >
          {testimonial.review}
        </p>
      </div>
      {variant === 'default' && renderStars()}
      <div>
        <h3 className="font-semibold text-heading6">{testimonial.name}</h3>
        <h4 className="text-base">{testimonial.designation}</h4>
      </div>
    </div>
  )
}

export default TestimonialCard
