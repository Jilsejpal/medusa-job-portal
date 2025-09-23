'use client'

import * as React from 'react'

export const Error = ({ errors, name }: { errors: any; name: string }) => {
  return (
    <>
      {errors[name] && (
        <div className="mt-2 text-red-500 text-sm">
          {(errors[name]?.message as string) || 'This field is required'}
        </div>
      )}
    </>
  )
}
