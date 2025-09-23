import React from 'react'

const ExperienceDescriptionCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      {/* Title */}
      <div className="h-11 w-96 bg-gray-300 rounded" />
      {/* Subtitle */}
      <div className="h-4 w-96 bg-gray-300 rounded" />
      {/* Description block */}
      <div className="rounded-2xl bg-gray-300 p-4 w-full">
        <div className="h-4 w-full bg-gray-200 rounded mb-2" />
        <div className="h-4 w-5/6 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-2/3 bg-gray-200 rounded" />
      </div>
    </div>
  )
}

export default ExperienceDescriptionCardSkeleton
