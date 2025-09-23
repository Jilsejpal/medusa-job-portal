import RichText from '@/components/RichText'
import React from 'react'

import { Width } from '../Width'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { cn } from '@/utilities/ui'

export const Message: React.FC<{
  message: SerializedEditorState
  blockName: string
  messageName: string
}> = ({ messageName, message, blockName }) => {
  return (
    <Width
      className={cn('my-12', {
        contactFormMessage: messageName === 'inquiryContent' || messageName === 'newsletterContent',
      })}
      width="100"
    >
      {message && (
        <RichText
          data={message}
          enableGutter={false}
          className={cn('', {
            capitalize: blockName === 'Form2Message',
          })}
        />
      )}
    </Width>
  )
}
