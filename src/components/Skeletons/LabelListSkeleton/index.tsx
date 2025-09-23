import repeat from '@/utilities/repeat'
import React from 'react'

const LabelListSkeleton = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* Heading */}
      <div className="flex flex-col gap-4">
        <div className="h-11 w-96 bg-gray-300 rounded animate-pulse" /> {/* Title */}
        <div>
          <p className="h-4 w-full bg-gray-300 rounded animate-pulse" /> {/* Subtitle */}
          <p className="h-4 w-[50%] bg-gray-300 rounded animate-pulse" />
        </div>
      </div>

      {/* Labels */}
      <div className="flex flex-wrap gap-3">
        {repeat(6).map((index) => (
          <div className="bg-gray-200 rounded-2xl px-4 py-2 h-10 w-28 animate-pulse" key={index} />
        ))}
      </div>
    </div>
  )
}

export default LabelListSkeleton
