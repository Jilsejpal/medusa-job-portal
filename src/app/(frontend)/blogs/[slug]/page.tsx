import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import { generateMeta } from '@/utilities/generateMeta'
import { notFound } from 'next/navigation'
import { HeroBlock } from '@/components/HeroBlock/component'
import RelatedBlogs from '@/components/RelatedBlogs'
import BeginJourney from '@/components/BeginJourney'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const blogs = await payload.find({
    collection: 'blogs',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = blogs.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Blog({ params: paramsPromise }: Args) {
  // const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // const url = '/blogs/' + slug
  const blog = await queryBlogBySlug({ slug })

  if (!blog) return notFound()

  return (
    <article className="space-y-12">
      <HeroBlock hero={blog.hero as any} />

      <div className="prose w-full !max-w-7xl mx-auto py-4">
        <RichText data={blog?.pageContent?.content} />
      </div>
      <RelatedBlogs blog={blog} />
      <BeginJourney
        title="Begin your new journey with us."
        description="We value your input and continuously strive to improve our platform based on users."
        buttonTitle="Explore Jobs"
        buttonLink="/jobs"
      />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const blog = await queryBlogBySlug({ slug })

  return generateMeta({ doc: blog })
}

const queryBlogBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'blogs',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
