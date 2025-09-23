import React from 'react'

/* 🔹 Reusable field skeleton (label + input) */
export type FieldSkeletonProps = {
  labelCss?: string
  inputCss?: string
  className?: string
}

export const FieldSkeleton: React.FC<FieldSkeletonProps> = ({
  labelCss = 'h-6 w-20 bg-gray-300 animate-pulse',
  inputCss = 'h-10 w-full bg-gray-400 rounded-full animate-pulse',
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-4 w-full ${className}`}>
      <div className={labelCss} />
      <div className={inputCss} />
    </div>
  )
}

/* 🔹 Helper to repeat children */
const repeat = (count: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: count }, (_, i) => <React.Fragment key={i}>{fn(i)}</React.Fragment>)

/* 🔹 Section wrapper (optional label + children) */
const Section: React.FC<{ labelWidth?: string; children: React.ReactNode }> = ({
  labelWidth = 'w-24',
  children,
}) => (
  <div className="flex flex-col gap-4 w-full">
    <div className={`h-6 ${labelWidth} bg-gray-300 animate-pulse rounded-sm`} />
    {children}
  </div>
)

/* 🔹 Page skeleton */
const PageSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 justify-center">
      {/* Row with 2 fields */}
      <div className="flex flex-wrap gap-4">
        <FieldSkeleton />
        <FieldSkeleton />
      </div>
      {/* Group of 4 fields inside a box */}
      <Section labelWidth="w-56">
        <div className="bg-gray-200 p-6 flex flex-wrap gap-6 rounded-lg">
          {repeat(4, () => (
            <FieldSkeleton
              className="w-max"
              labelCss="h-6 w-24 bg-gray-300 animate-pulse"
              inputCss="h-10 w-96 bg-gray-400 rounded-full animate-pulse"
            />
          ))}
        </div>
      </Section>
      {/* Full width single field */}
      <Section labelWidth="w-16">
        <div className="h-10 w-[99%] bg-gray-400 rounded-full animate-pulse" />
      </Section>
      {/* Row with mixed fields */}
      <div className="flex flex-wrap gap-4">
        <FieldSkeleton labelCss="h-6 w-12 bg-gray-300 animate-pulse" />
        <FieldSkeleton />
      </div>
      {/* Grid of 6 fields (2 columns) */}
      <Section labelWidth="w-56">
        <div className="bg-gray-200 p-6 grid grid-cols-1  sm:grid-cols-2 gap-6 rounded-lg">
          {repeat(6, () => (
            <FieldSkeleton
              className="w-full"
              labelCss="h-6 w-24 bg-gray-300 animate-pulse"
              inputCss="h-10 w-96 bg-gray-400 rounded-full animate-pulse"
            />
          ))}
        </div>
      </Section>
      {/* Full width single field */}
      <Section labelWidth="w-16">
        <div className="h-10 w-[99%] bg-gray-400 rounded-full animate-pulse" />
      </Section>
      {/* Row with different label widths */}
      <div className="flex flex-wrap gap-4">
        <FieldSkeleton />
        <FieldSkeleton labelCss="h-6 w-24 bg-gray-300 animate-pulse" />
      </div>
    </div>
  )
}

export default PageSkeleton
