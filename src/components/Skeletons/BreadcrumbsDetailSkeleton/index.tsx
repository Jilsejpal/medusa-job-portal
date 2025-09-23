import React from 'react'

type Props = {}

const BreadcrumbsDetailSkeleton = (props: Props) => {
  return (
    <div className="flex gap-4">
      <div className="h-4 w-14 bg-gray-200 rounded animate-pulse" />
      <p className="h-4 w-4 bg-gray-300 rounded animate-pulse"></p>
      <div className="h-4 w-14 bg-gray-200 rounded animate-pulse" />
      {/* <p className="h-4 w-4 bg-gray-300 rounded animate-pulse"></p>
      <div className="h-4 w-14 bg-gray-200 rounded animate-pulse" /> */}
    </div>
  )
}

export default BreadcrumbsDetailSkeleton
