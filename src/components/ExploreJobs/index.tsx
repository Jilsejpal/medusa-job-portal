import CustomLinkButton from '@/components/CustomLinkButton'
import JobTypeCard from '@/components/JobTypeCard'
import RichText from '@/components/RichText'
import { Media, Page, Post } from '@/payload-types'
import React from 'react'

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

  type:
    | {
        image: number | Media
        links: {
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
        id?: string | null
      }[]
    | null
    | undefined
}

const ExploreJobs = ({ richText, buttonLink, type }: Props) => {
  return (
    <div className="container py-4 flex flex-col lg:flex-row justify-between lg:items-start gap-10">
      <div className="flex flex-col items-start gap-10">
        {richText && (
          <RichText className="font-inter w-full" data={richText} enableGutter={false} />
        )}
        {buttonLink &&
          buttonLink.map((item) => {
            return <CustomLinkButton link={item} key={item.id} />
          })}
      </div>
      <JobTypeCard type={type} />
    </div>
  )
}

export default ExploreJobs
