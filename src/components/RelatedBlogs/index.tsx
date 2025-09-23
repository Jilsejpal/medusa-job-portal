import { Blog } from '@/payload-types'
import React from 'react'
import BlogCard from '../BlogCard'
import { listBlogs } from '@/lib/data/blogs'

type Props = {
  blog: Blog
}

const RelatedBlogs = async ({ blog: currentBlog }: Props) => {
  const blogs = await listBlogs()
  const filteredBlogs = blogs.filter((blog) => blog.slug !== currentBlog.slug)
  if (filteredBlogs.length === 0) {
    return null
  }
  return (
    <div className="container md:py-10 space-y-10">
      <h2 className="text-heading2">Recent Blog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs.slice(0, 3).map((blog) => (
          <BlogCard key={blog.id} data={blog as any} />
        ))}
      </div>
    </div>
  )
}

export default RelatedBlogs
