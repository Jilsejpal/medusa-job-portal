import repeat from '@/utilities/repeat'
import React from 'react'

export type OverviewCardSkeletonProps = {
  /** Number of rows to show in the skeleton (matches number of visible keys) */
  rows?: number
}

const OverviewCardSkeleton: React.FC<OverviewCardSkeletonProps> = ({ rows = 10 }) => {
  return (
    <aside
      role="status"
      aria-busy="true"
      className="bg-gray-200 text-white rounded-3xl p-8 lg:sticky lg:top-12 space-y-12 h-max"
    >
      {/* Heading skeleton (keeps same spacing/layout as original) */}
      <div className="h-8 w-48 rounded-md animate-pulse bg-gray-300" />

      <div className="flex flex-col gap-6">
        {repeat(rows).map((i) => (
          <div key={i} className="flex justify-between gap-2">
            {/* left label skeleton */}
            <div
              className={`h-5 rounded-md animate-pulse bg-gray-300 ${
                i % 3 === 0 ? 'w-32' : i % 3 === 1 ? 'w-20' : 'w-24'
              }`}
            />

            {/* right value skeleton (varied widths for realism) */}
            <div
              className={`h-5 rounded-md animate-pulse bg-gray-300 ${
                i % 3 === 0 ? 'w-24' : i % 3 === 1 ? 'w-32' : 'w-20'
              }`}
            />
          </div>
        ))}
        <div className="flex justify-between gap-2">
          <div className="h-5 w-36 rounded-md animate-pulse bg-gray-300" />
          <div className="flex gap-2">
            {repeat(3).map((i) => (
              <div key={i} className={`h-8 aspect-square rounded-md animate-pulse bg-gray-300  `} />
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}

export default OverviewCardSkeleton
