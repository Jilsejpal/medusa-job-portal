'use client'
import React from 'react'

import TestimonialCard from '../TestimonialCard'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  fadePlugin,
} from '../ui/carousel'

type Props = {
  testimonials: any[]
}

const TestimonialCarosel = ({ testimonials }: Props) => {
  return (
    <Carousel plugins={[fadePlugin()]} opts={{ align: 'center' }} className="relative pb-16">
      <CarouselContent className="w-full">
        {testimonials.map((testimonial) => (
          <CarouselItem key={testimonial.id}>
            <TestimonialCard testimonial={testimonial} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute left-12 bottom-8">
        <CarouselPrevious variant={'ghost'} className="rounded-none hover:bg-transparent" />
        <CarouselNext variant={'ghost'} className="rounded-none hover:bg-transparent" />
      </div>
    </Carousel>
  )
}

export default TestimonialCarosel
