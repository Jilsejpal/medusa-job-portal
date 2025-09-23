import Link from 'next/link'
import React from 'react'

import { formatDateTime } from '@/utilities/formatDateTime'
import { ImageMedia } from '../Media/ImageMedia'

type Props = {
  data: any
}

const BlogCard = ({ data }: Props) => {
  const { blogImage, category, slug, title, publishedAt } = data

  return (
    <Link
      href={`/blogs/${slug}`}
      className="grid grid-rows-subgrid gap-0 row-span-3 rounded-[30px] overflow-hidden shadow-md bg-gray3 space-y-4 pb-4"
    >
      <div className="relative pb-4">
        <div className="relative w-full overflow-hidden">
          <ImageMedia
            resource={blogImage}
            imgClassName="transition-transform duration-1000 hover:scale-110"
          />
        </div>
        <span className="absolute bottom-0 left-0 inline-block bg-black text-white text-sm font-medium px-3 py-1 rounded-full ml-4">
          {category?.title}
        </span>
      </div>
      <h2 className="text-heading6 font-semibold text-black leading-snug px-4">{title}</h2>
      <p className="text-sm text-gray-500 mt-2 px-4">{formatDateTime(publishedAt || '')}</p>
    </Link>
  )
}

export default BlogCard
