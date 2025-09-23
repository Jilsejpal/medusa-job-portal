import { cn } from '@/utilities/ui'
import React from 'react'

type Props = {
  children: React.ReactNode
  side?: 'left' | 'right'
  className?: string
}

const SplitScreenWrapper = ({ children, side = 'left', className }: Props) => {
  return (
    <div className="">
      <div
        className={cn(
          `bg-black lg:rounded-3xl w-[88%] overflow-hidden`,
          {
            ['lg:rounded-r-3xl']: side === 'left',
            ['lg:rounded-l-3xl']: side === 'right',
          },
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default SplitScreenWrapper
