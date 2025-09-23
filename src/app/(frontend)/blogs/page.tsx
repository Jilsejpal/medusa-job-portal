export const dynamic = 'force-dynamic'
import { draftMode } from 'next/headers'
import React from 'react'
import { RenderBlocks } from 'src/blocks/RenderBlocks'
import { RenderHero } from 'src/heros/RenderHero'
import { PayloadRedirects } from 'src/components/PayloadRedirects'
import { LivePreviewListener } from 'src/components/LivePreviewListener'
import { queryPageBySlug } from '../[slug]/page'
import BlogHero from '@/components/BlogHero'

type Args = {
  params: Promise<{
    // slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()

  const slug = 'blogs'
  const url = '/' + slug

  // const page = await queryPageBySlug({ slug })
  let page = null
  try {
    page = await queryPageBySlug({ slug })
  } catch (error) {
    return <PayloadRedirects url={url} />
  }

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { layout, hero } = page

  return (
    <article>
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}
      {/* <RenderHero {...hero} /> */}
      <BlogHero richText={hero.richText} />
      <RenderBlocks blocks={layout} slug={slug} />
    </article>
  )
}
