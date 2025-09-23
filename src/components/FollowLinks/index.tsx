'use client'

import React from 'react'
import Link from 'next/link'
import Instagram from 'public/icons/instagram.svg'
import Facebook from 'public/icons/facebook.svg'
import Linkedin from 'public/icons/linkedin.svg'
import Behance from 'public/icons/behance.svg'
import Discord from 'public/icons/discord.svg'
import Dribbble from 'public/icons/dribbble.svg'
import Github from 'public/icons/github.svg'
import Medium from 'public/icons/medium.svg'
import Pinterest from 'public/icons/pinterest.svg'
import ProductHunt from 'public/icons/product-hunt.svg'
import Quora from 'public/icons/quora.svg'
import Reddit from 'public/icons/reddit.svg'
import Snapchat from 'public/icons/snapchat.svg'
import Telegram from 'public/icons/telegram.svg'
import Threads from 'public/icons/threads.svg'
import Twitch from 'public/icons/twitch.svg'
import TwitterX from 'public/icons/twitterX.svg'
import Vimeo from 'public/icons/vimeo.svg'
import Whatsapp from 'public/icons/whatsapp.svg'
import Youtube from 'public/icons/youtube.svg'

import { Button } from '../ui/button'
import { cn } from '@/utilities/ui'

// Type declarations
export type SocialProfile = {
  network: string
  website: string
}

export type FollowLinksProps = {
  profiles: SocialProfile[]
}

const socialConfig: Record<string, { icon: any; customClassName: string }> = {
  instagram: {
    icon: Instagram,
    customClassName: 'bg-pink-500 hover:bg-pink-500',
  },
  facebook: {
    icon: Facebook,
    customClassName: 'bg-blue-100 hover:bg-blue-100',
  },
  linkedin: {
    icon: Linkedin,
    customClassName: 'bg-blue-100 hover:bg-blue-100',
  },
  behance: {
    icon: Behance,
    customClassName: 'bg-blue-100 hover:bg-blue-100',
  },
  discord: {
    icon: Discord,
    customClassName: 'bg-indigo-600 hover:bg-indigo-600',
  },
  dribbble: {
    icon: Dribbble,
    customClassName: 'bg-pink-300 hover:bg-pink-300',
  },
  github: {
    icon: Github,
    customClassName: 'bg-gray-300 hover:bg-gray-300',
  },
  medium: {
    icon: Medium,
    customClassName: 'bg-gray3 hover:bg-gray3',
  },
  pinterest: {
    icon: Pinterest,
    customClassName: 'bg-red-500 hover:bg-red-600',
  },
  producthunt: {
    icon: ProductHunt,
    customClassName: 'bg-orange-200 hover:bg-orange-200',
  },
  quora: {
    icon: Quora,
    customClassName: 'bg-red-300 hover:bg-red-300',
  },
  reddit: {
    icon: Reddit,
    customClassName: 'bg-orange-400 hover:bg-orange-400',
  },
  snapchat: {
    icon: Snapchat,
    customClassName: 'bg-yellow-200 hover:bg-yellow-200',
  },
  telegram: {
    icon: Telegram,
    customClassName: 'bg-sky-500 hover:bg-sky-500',
  },
  threads: {
    icon: Threads,
    customClassName: 'bg-white hover:bg-white',
  },
  twitch: {
    icon: Twitch,
    customClassName: 'bg-purple-700 hover:bg-purple-700',
  },
  twitter: {
    icon: TwitterX,
    customClassName: 'bg-white hover:bg-white',
  },
  vimeo: {
    icon: Vimeo,
    customClassName: 'bg-blue-400 hover:bg-blue-400',
  },
  whatsapp: {
    icon: Whatsapp,
    customClassName: 'bg-green-400 hover:bg-green-400',
  },
  youtube: {
    icon: Youtube,
    customClassName: 'bg-red-200 hover:bg-red-200',
  },
}

const FollowLinks: React.FC<FollowLinksProps> = ({ profiles }) => {
  if (!profiles.length) return null

  return (
    <div className="flex flex-wrap gap-2 justify-end">
      {profiles.map((p, i) => {
        const key = p.network.toLowerCase().replace(/\s/g, '')
        const cfg = socialConfig[key]
        if (!cfg) return null
        const Icon = cfg.icon
        return (
          <Link key={i} href={p.website} target="_blank" rel="noopener noreferrer">
            <Button
              variant="default"
              size="icon"
              className={cn(
                'rounded-md hover:translate-y-6 transition-all duration-500',
                cfg.customClassName,
              )}
            >
              <Icon className="h-6 w-6" />
            </Button>
          </Link>
        )
      })}
    </div>
  )
}

export default FollowLinks
