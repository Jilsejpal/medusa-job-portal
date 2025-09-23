'use client'
import React from 'react'
import { useToast } from '@/hooks/use-toast'
import useShare from '@/hooks/useShare'
import { CustomButton } from '../CustomButton'
import { Share } from '@medusajs/icons'

type ShareProps = {
  title?: string
  text?: string
}
const ShareBtn = ({ title, text }: ShareProps) => {
  const { toast } = useToast()
  const { share, isSupported, isReady, isShared } = useShare({
    onSuccess: () => {
      toast({
        title: 'Sharing successful!',
      })
    },
    // onError: (error) => {
    //   toast({
    //     variant: 'destructive',
    //     title: `${error}`,
    //   })
    // },
    fallback: () => {
      toast({
        title: 'Fallback sharing method used.',
      })
    },
  })

  const handleClick = () => {
    if (isSupported && isReady) {
      share({
        title: title ? `${title}` : 'Example Title',
        text: text ? `${text}` : 'Example Text',
        url: '',
        // url: url ? `${url}` : '',
      })
    } else {
      toast({
        variant: 'destructive',
        title: `Sharing not supported or ready.`,
      })
    }
  }

  return (
    <CustomButton
      variant="default"
      type="button"
      onClick={handleClick}
      disabled={!isSupported || isShared}
      className='group bg-primary rounded-full font-semibold text-primary-foreground shadow-xs hover:bg-backgroundTheme hover:text-secondary duration-500 [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4 [&_svg]:shrink-0 h-12 pl-4 pr-6 py-2'
    >
      <span className="bg-white text-black p-1 pr-[6px] py-[6px] group-hover:bg-secondary group-hover:text-secondary-foreground rounded-full overflow-hidden">
        <Share className="h-6 w-6" />
      </span>{' '}
      Share
    </CustomButton>
  )
}

export default ShareBtn
