'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import type { Header } from '@/payload-types'
import { HeaderNav } from './Nav'
import { ImageMedia } from '@/components/Media/ImageMedia'
import { CMSLink } from '@/components/Link'
import { Drawer, IconButton } from '@medusajs/ui'
import { ArrowUpRightMicro, BarsThree, XMark } from '@medusajs/icons'
import CustomLinkButton from '@/components/CustomLinkButton'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      <header className="container z-20" {...(theme ? { 'data-theme': theme } : {})}>
        <div className="py-4 flex items-center justify-between">
          <Link href="/" className="w-28">
            <ImageMedia resource={data.logo} imgClassName="object-cover" />
          </Link>
          <div className="hidden lg:flex">
            <HeaderNav data={data} />
          </div>
          <div className="hidden lg:flex items-center gap-8">
            {data.links &&
              data.links.map((link) => {
                return <CustomLinkButton link={link} key={link.id} />
              })}
          </div>
          <div className="lg:hidden">
            <Drawer>
              <Drawer.Trigger asChild>
                <IconButton
                  className="rounded-full bg-black h-10 w-10"
                  onClick={toggleMobileMenu}
                  aria-label="Toggle mobile menu"
                >
                  <BarsThree color="#fff" />
                </IconButton>
              </Drawer.Trigger>

              <Drawer.Content className="z-40 bg-white border-none">
                <div className="flex items-center justify-between p-6 py-4 border-b">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                    <ImageMedia resource={data.logo} imgClassName="h-12 w-12" />
                  </Link>
                  <Drawer.Close>
                    <IconButton
                      onClick={toggleMobileMenu}
                      className="rounded-full bg-black h-10 w-10"
                      aria-label="Close mobile menu"
                    >
                      <XMark color="white" />
                    </IconButton>
                  </Drawer.Close>
                </div>
                <Drawer.Body className="p-4 border-none">
                  <div className="flex-1 overflow-y-auto space-y-8">
                    <div onClick={() => setIsMobileMenuOpen(false)}>
                      <HeaderNav data={data} />
                    </div>

                    {data.links &&
                      data.links.length > 0 &&
                      data.links.map((link) => {
                        return (
                          <div key={link.id} onClick={() => setIsMobileMenuOpen(false)}>
                            <CMSLink
                              key={link.id}
                              {...link.link}
                              className="rounded-full pr-2 flex gap-2 py-6"
                            >
                              <div className="bg-white p-2 rounded-full">
                                <ArrowUpRightMicro color="black" />
                              </div>
                            </CMSLink>
                          </div>
                        )
                      })}
                  </div>
                </Drawer.Body>
              </Drawer.Content>
            </Drawer>
          </div>
        </div>
      </header>
    </>
  )
}
