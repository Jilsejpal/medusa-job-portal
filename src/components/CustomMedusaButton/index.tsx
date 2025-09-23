import { ArrowUpRightMicro } from '@medusajs/icons'
import { Button } from '@medusajs/ui'
import Link from 'next/link'
import React from 'react'

type Props = {
  link: string
  title: string
}

const CustomMedusaButton = ({ link, title }: Props) => {
  return (
    <Link href={link}>
      <Button
        variant="primary"
        className="group rounded-full pr-2 flex gap-2 bg-white text-black hover:bg-white hover:text-black transition-colors duration-700 ease-out"
      >
        {title}
        <div className="relative p-2 bg-black group-hover:bg-black rounded-full overflow-hidden transition-colors duration-700 ease-out">
          <ArrowUpRightMicro
            color="white"
            className="transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:opacity-0"
          />
          <ArrowUpRightMicro
            color="white"
            className="absolute top-1 left-1 transition-all duration-700 ease-out -translate-x-5 translate-y-5 opacity-0 group-hover:translate-x-1/4 group-hover:translate-y-1/4 group-hover:opacity-100"
          />
        </div>
      </Button>
    </Link>
  )
}

export default CustomMedusaButton
