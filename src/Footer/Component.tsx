import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { ImageMedia } from '@/components/Media/ImageMedia'

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  return (
    <footer className="container py-8">
      <div className="grid md:grid-cols-[40%,1fr] gap-6 border-b-[1px] border-base pb-4">
        <Link className="w-full md:w-40" href="/">
          <ImageMedia resource={footerData.companyLogo} imgClassName="object-cover" />
        </Link>

        <nav className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {navItems.map(({ link }, i) => {
            return <CMSLink className="text-black" key={i} {...link} />
          })}
        </nav>
      </div>
      <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col md:flex-row md:gap-2">
          Designed and Developed by{' '}
          <Link
            target="_blank"
            href={'https://thespecialcharacter.com'}
            className="underline hover:text-black transition-colors inline-flex items-center gap-1"
          >
            The Special Character.
          </Link>
        </div>
        <div className="flex gap-2">
          {footerData.socials?.map((social) => {
            return (
              <CMSLink key={social.id} {...social.socialLink} label="">
                <ImageMedia resource={social.logo} imgClassName="h-8 w-8" />
              </CMSLink>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
