import React from 'react'
import { CMSLink } from '../Link'
import { ArrowUpRightMicro } from '@medusajs/icons'

type Props = {
  link: any
}

const CustomLinkButton = ({ link }: Props) => {
  return (
    <CMSLink
      {...link.link}
      className="group rounded-full pr-2 flex gap-2 py-6 bg-black text-white hover:bg-white hover:text-black border border-black transition-colors duration-700 ease-out"
    >
      <div className="relative p-2 bg-white group-hover:bg-black rounded-full overflow-hidden transition-colors duration-700 ease-out">
        <ArrowUpRightMicro
          color="black"
          className="transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:opacity-0"
        />
        <ArrowUpRightMicro
          color="white"
          className="absolute top-1 left-1 transition-all duration-700 ease-out -translate-x-5 translate-y-5 opacity-0 group-hover:translate-x-1/4 group-hover:translate-y-1/4 group-hover:opacity-100"
        />
      </div>
    </CMSLink>
  )
}

export default CustomLinkButton
