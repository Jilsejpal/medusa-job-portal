import { MoveUpRight } from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import { ImageMedia } from '../Media/ImageMedia'
import CustomButton from '../CustomButton'
import { Media, Page, Post } from '@/payload-types'
import RichText from '../RichText'

type Props = {
  richText:
    | {
        [k: string]: unknown
        root: {
          type: string
          children: {
            type: string
            version: number
            [k: string]: unknown
          }[]
          direction: ('ltr' | 'rtl') | null
          format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
          indent: number
          version: number
        }
      }
    | null
    | undefined
  buttonLink: {
    link: {
      type?: ('reference' | 'custom') | null
      newTab?: boolean | null
      reference?:
        | ({
            relationTo: 'pages'
            value: number | Page
          } | null)
        | ({
            relationTo: 'posts'
            value: number | Post
          } | null)
      url?: string | null
      label: string
      appearance?: ('default' | 'outline') | null
    }
    id?: string | null
  }[]
  steps:
    | {
        title?: string | null
        description?: string | null
        id?: string | null
      }[]
    | null
    | undefined
  image: number | Media | null | undefined
}

const HowItWorks = ({ richText, buttonLink, steps, image }: Props) => {
  return (
    <div className="container space-y-8 py-4">
      <div className="grid max-[1025px]:grid-cols-1 grid-cols-[35%_1fr] gap-10 animate-fade-in-up">
        <ImageMedia resource={image} imgClassName="rounded-3xl hidden lg:flex" />

        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start gap-10">
            {richText && (
              <RichText
                className="font-inter w-full text-xl font-medium"
                data={richText}
                enableGutter={false}
              />
            )}
            {buttonLink &&
              buttonLink.map((item) => {
                return <CustomButton link={item} key={item.id} />
              })}
            <ImageMedia resource={image} imgClassName="rounded-3xl lg:hidden flex" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps &&
              steps.map((step, index) => {
                const stepNumber = String(index + 1).padStart(2, '0')
                const isEvenIndex = index % 2 === 0

                return (
                  <div
                    key={step.id}
                    className="flex-1 flex flex-col max-lg:items-center max-lg:text-center gap-4"
                  >
                    <div className="relative flex items-center justify-start">
                      {index < steps.length - 1 && (
                        <div className="absolute top-1/2 h-0.5 w-[calc(100%+2rem)] bg-gray-200 lg:block hidden"></div>
                      )}
                      <div
                        className={`w-14 h-14 flex items-center justify-center rounded-full font-semibold text-lg z-10 ${
                          isEvenIndex
                            ? 'background-component-hover text-black'
                            : 'bg-black text-white'
                        }`}
                      >
                        {stepNumber}
                      </div>
                    </div>
                    <h3 className="text-heading6 font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray1 text-base">{step.description}</p>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks
