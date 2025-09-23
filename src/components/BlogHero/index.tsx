import React from 'react'
import RichText from '../RichText'

type Props = {
  richText?:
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
}

const BlogHero = ({ richText }: Props) => {
  return (
    <div className="bg-black lg:w-[88%] lg:rounded-tr-3xl lg:rounded-br-3xl py-16 px-4">
      {richText && (
        <RichText
          className="mb-6 text-white text-center font-inter"
          data={richText}
          enableGutter={false}
        />
      )}
    </div>
  )
}

export default BlogHero
