import { Media, Page, Post } from '@/payload-types'
import React from 'react'
import { CMSLink } from '../Link'
import { ImageMedia } from '../Media/ImageMedia'
import { ArrowUpRightMini } from '@medusajs/icons'

type Props = {
  type:
    | {
        image?: (number | null) | Media
        links?:
          | {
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
          | null
        id?: string | null
      }[]
    | null
    | undefined
}

const JobTypeCard = ({ type }: Props) => {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {type &&
        type.map((item) => {
          return (
            <div
              key={item.id}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <ImageMedia
                resource={item.image}
                imgClassName="w-full aspect-[7/5] rounded-3xl object-cover transition-transform duration-300"
              />

              <div className="absolute bottom-0 left-0 flex flex-col justify-between p-6 w-full bg-gradient-to-t from-black via-black/70 to-transparent group-hover:from-black/60 group-hover:via-black/30 transition-colors rounded-3xl">
                {item.links &&
                  item.links.map((link) => {
                    return (
                      <div key={link.id} className="flex justify-between items-center">
                        <CMSLink
                          {...link.link}
                          appearance="link"
                          className="text-3xl text-white font-semibold font-inter hover:no-underline"
                        />
                        <span className="bg-white rounded-full p-3">
                          <ArrowUpRightMini />
                        </span>
                      </div>
                    )
                  })}
              </div>
            </div>
          )
        })}
    </div>
  )
}

export default JobTypeCard
