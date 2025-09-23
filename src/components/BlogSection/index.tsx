import React from 'react'
import BlogCard from '../BlogCard'

type Props = {
  slug: string | undefined
  data: any[]
  selectedCollection: string
}

const BlogSection = ({ slug, data, selectedCollection }: Props) => {
  return (
    <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {data.map((item) => {
        return <BlogCard key={item.id} data={item} />
      })}
    </div>
  )
}

export default BlogSection
