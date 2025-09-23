'use client'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Folder } from '@medusajs/icons'
import { usePathname } from 'next/navigation'

function toPascalCaseWithSpaces(str: string) {
  return str
    .replace(/-/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

export default function BreadcrumbsDetail() {
  const segments = usePathname()
    .split(/\//)
    .filter((segment) => segment)

  // const jsonLd = {
  //   '@context': 'https://schema.org',
  //   '@type': 'BreadcrumbList',
  //   itemListElement: [
  //     {
  //       '@type': 'ListItem',
  //       position: 1,
  //       name: 'Home',
  //       item: `${COMPANY_URL}`,
  //     },
  //     ...segments.slice(1).map((segment, index) => {
  //       const name = toPascalCaseWithSpaces(segment)
  //       const url = segments.slice(1, index + 2).join('/')

  //       return {
  //         '@type': 'ListItem',
  //         position: index + 2,
  //         name,
  //         item: `${COMPANY_URL}/${url}`,
  //       }
  //     }),
  //   ],
  // }

  // console.log("breadcrumbJson", jsonLd)

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          {segments.length >= 2 && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <DropdownMenu>
                  <DropdownMenuTrigger className="hover:text-foreground">
                    <span
                      role="presentation"
                      aria-hidden="true"
                      className="flex size-5 items-center justify-center"
                    >
                      <Folder />
                    </span>
                    <span className="sr-only">Toggle menu</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    {segments.slice(0, -1).map((item, i) => {
                      return (
                        <DropdownMenuItem key={item} asChild>
                          <BreadcrumbLink href={`/${segments.slice(0, i + 1).join('/')}`}>
                            {toPascalCaseWithSpaces(item)}
                          </BreadcrumbLink>
                        </DropdownMenuItem>
                      )
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              </BreadcrumbItem>
            </>
          )}
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{toPascalCaseWithSpaces(segments.at(-1) || '')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </>
  )
}
