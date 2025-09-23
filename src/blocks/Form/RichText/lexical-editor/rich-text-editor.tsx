'use client'

import React, { useState, useCallback, JSX, useEffect } from 'react'
import { $createParagraphNode, $getSelection, $isRangeSelection } from 'lexical'
import { LexicalComposer } from '@lexical/react/LexicalComposer'
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin'
import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin'
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { $setBlocksType } from '@lexical/selection'
import {
  $createHeadingNode,
  $createQuoteNode,
  HeadingNode,
  QuoteNode,
  $isHeadingNode,
} from '@lexical/rich-text'
import {
  ListItemNode,
  ListNode,
  $isListNode,
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
} from '@lexical/list'
import { ListPlugin } from '@lexical/react/LexicalListPlugin'
import { $createCodeNode, $isCodeNode } from '@lexical/code'
import { $isLinkNode, LinkNode, TOGGLE_LINK_COMMAND } from '@lexical/link'
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin'
import { mergeRegister } from '@lexical/utils'
import { DecoratorNode, NodeKey } from 'lexical'
import {
  FORMAT_TEXT_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  SELECTION_CHANGE_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
} from 'lexical'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
} from 'lucide-react'
import { cn } from '@/utilities/ui'

// Custom Image Node
class CustomImageNode extends DecoratorNode<JSX.Element> {
  __src: string
  __altText: string

  static override getType(): string {
    return 'custom-image'
  }

  static override clone(node: CustomImageNode): CustomImageNode {
    return new CustomImageNode(node.__src, node.__altText, node.__key)
  }

  constructor(src: string, altText: string, key?: NodeKey) {
    super(key)
    this.__src = src
    this.__altText = altText
  }

  override createDOM(): HTMLElement {
    const span = document.createElement('span')
    span.style.display = 'block'
    span.style.textAlign = 'center'
    span.style.margin = '1rem 0'
    return span
  }

  override updateDOM(): false {
    return false
  }

  getSrc(): string {
    return this.__src
  }

  getAltText(): string {
    return this.__altText
  }

  override decorate(): JSX.Element {
    return (
      <img
        src={this.__src}
        alt={this.__altText}
        style={{
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          margin: '1rem auto',
        }}
      />
    )
  }

  static override importJSON(serializedNode: any): CustomImageNode {
    const { src, altText } = serializedNode
    return new CustomImageNode(src, altText)
  }

  override exportJSON() {
    return {
      type: 'custom-image',
      src: this.__src,
      altText: this.__altText,
      version: 1,
    }
  }
}

// function $createCustomImageNode(src: string, altText: string): CustomImageNode {
//   return new CustomImageNode(src, altText)
// }

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  disabled,
}: {
  value: any
  onChange: (value: any) => void
  placeholder?: string
  disabled?: boolean
}) {
  // Parse the value prop to use as the initial editor state
  const editorConfig = React.useMemo(
    () => ({
      namespace: 'RichTextEditor',
      // nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, LinkNode, CustomImageNode],
      nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, LinkNode, CustomImageNode],
      onError: (error: Error) => {
        console.error('Lexical Error:', error)
      },
      theme: {
        text: {
          bold: 'font-bold',
          italic: 'italic',
          underline: 'underline',
          strikethrough: 'line-through',
          // code: 'bg-muted px-1.5 py-0.5 rounded text-sm font-mono',
        },
        heading: {
          h1: 'text-4xl font-bold mb-4',
          h2: 'text-3xl font-bold mb-3',
          h3: 'text-2xl font-bold mb-2',
          h4: 'text-xl font-bold mb-2',
          h5: 'text-lg font-bold mb-1',
          h6: 'text-base font-bold mb-1',
        },
        quote: 'border-l-4 border-primary pl-4 italic text-muted-foreground my-4',
        list: {
          ol: 'list-decimal list-inside ml-4',
          ul: 'list-disc list-inside ml-4',
          listitem: 'mb-1',
        },
        code: 'bg-muted p-4 rounded-lg font-mono text-sm block my-4',
        link: 'text-primary underline cursor-pointer hover:text-primary/80',
      },
      editorState: value,
      readOnly: disabled,
    }),
    [value, disabled],
  )

  function onEditorChange(editorState: any) {
    if (disabled) return
    // Call toJSON on the EditorState object, which produces a serialization safe string
    const editorStateJSON = editorState.toJSON()
    // However, we still have a JavaScript object, so we need to convert it to an actual string with JSON.stringify
    onChange(JSON.stringify(editorStateJSON))
  }

  return (
    <LexicalComposer initialConfig={editorConfig}>
      <div className="border rounded-2xl overflow-hidden bg-background">
        <ToolbarPlugin disabled={disabled} />
        <div className="relative">
          <RichTextPlugin
            contentEditable={<ContentEditable className="min-h-[300px] p-6 focus:outline-none" />}
            placeholder={
              <div className="absolute top-6 left-6 text-muted-foreground pointer-events-none">
                {placeholder || ' Start typing...'}
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
      </div>
      <SyncExternalStatePlugin value={value} />
      <HistoryPlugin />
      <ListPlugin />
      <LinkPlugin />
      <EditorCapturePlugin />
      <OnChangePlugin onChange={onEditorChange} />
    </LexicalComposer>
  )
}

function ToolbarPlugin({ disabled }: { disabled?: boolean }) {
  const [editor] = useLexicalComposerContext()
  const [blockType, setBlockType] = useState('paragraph')
  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)
  const [isUnderline, setIsUnderline] = useState(false)
  const [isLink, setIsLink] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  // const [showImageDialog, setShowImageDialog] = useState(false)
  // const [imageUrl, setImageUrl] = useState('')

  React.useEffect(() => {
    if (!disabled) return
    // Block all formatting commands
    const removeFormatText = editor.registerCommand(
      FORMAT_TEXT_COMMAND,
      () => true, // Block the command
      COMMAND_PRIORITY_CRITICAL,
    )
    const removeFormatElement = editor.registerCommand(
      FORMAT_ELEMENT_COMMAND,
      () => true,
      COMMAND_PRIORITY_CRITICAL,
    )
    // Add more commands here if needed

    return () => {
      removeFormatText()
      removeFormatElement()
    }
  }, [editor, disabled])

  const updateToolbar = useCallback(() => {
    const selection = $getSelection()
    if ($isRangeSelection(selection)) {
      const anchorNode = selection.anchor.getNode()
      const element =
        anchorNode.getKey() === 'root' ? anchorNode : anchorNode.getTopLevelElementOrThrow()

      if ($isHeadingNode(element)) {
        setBlockType(element.getTag())
      } else if ($isListNode(element)) {
        setBlockType(element.getListType() === 'bullet' ? 'bullet' : 'number')
      } else if ($isCodeNode(element)) {
        setBlockType('code')
      } else {
        const elementDOM = editor.getElementByKey(element.getKey())
        if (elementDOM?.tagName === 'BLOCKQUOTE') {
          setBlockType('quote')
        } else {
          setBlockType('paragraph')
        }
      }

      // Update formatting states
      setIsBold(selection.hasFormat('bold'))
      setIsItalic(selection.hasFormat('italic'))
      setIsUnderline(selection.hasFormat('underline'))

      // Check if selection is within a link
      const node = selection.anchor.getNode()
      const parent = node.getParent()
      setIsLink($isLinkNode(parent) || $isLinkNode(node))
    }
  }, [editor])

  React.useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateToolbar()
        })
      }),
      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          updateToolbar()
          return false
        },
        1,
      ),
    )
  }, [editor, updateToolbar])

  const formatHeading = (headingSize: string) => {
    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createHeadingNode(headingSize as any))
      }
    })
  }

  const formatQuote = () => {
    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createQuoteNode())
      }
    })
  }

  const formatCode = () => {
    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createCodeNode())
      }
    })
  }

  const formatParagraph = () => {
    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createParagraphNode())
      }
    })
  }

  const handleBlockTypeChange = (value: string) => {
    switch (value) {
      case 'paragraph':
        formatParagraph()
        break
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        formatHeading(value)
        break
      case 'quote':
        formatQuote()
        break
        // case 'code':
        //   formatCode()
        break
      case 'bullet':
        editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)
        break
      case 'number':
        editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)
        break
    }
  }

  const insertLink = () => {
    if (!linkUrl) return

    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) {
        if (isLink) {
          // Remove link
          editor.dispatchCommand(TOGGLE_LINK_COMMAND, null)
        } else {
          // Add link
          editor.dispatchCommand(TOGGLE_LINK_COMMAND, linkUrl)
        }
      }
    })

    setShowLinkDialog(false)
    setLinkUrl('')
  }

  // const insertImage = () => {
  //   if (!imageUrl) return

  //   editor.update(() => {
  //     const selection = $getSelection()
  //     if ($isRangeSelection(selection)) {
  //       const imageNode = $createCustomImageNode(imageUrl, 'Image')
  //       selection.insertNodes([imageNode])
  //     }
  //   })

  //   setShowImageDialog(false)
  //   setImageUrl('')
  // }

  return (
    <div className="flex items-center flex-wrap gap-1 p-2 border-b bg-background">
      {/* Block Type Selector */}
      <Select value={blockType} onValueChange={handleBlockTypeChange} disabled={disabled}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paragraph">Normal</SelectItem>
          <SelectItem value="h1">Heading 1</SelectItem>
          <SelectItem value="h2">Heading 2</SelectItem>
          <SelectItem value="h3">Heading 3</SelectItem>
          <SelectItem value="h4">Heading 4</SelectItem>
          <SelectItem value="h5">Heading 5</SelectItem>
          <SelectItem value="h6">Heading 6</SelectItem>
          <SelectItem value="quote">Quote</SelectItem>
          {/* <SelectItem value="code">Code Block</SelectItem> */}
        </SelectContent>
      </Select>

      <Separator orientation="vertical" className="h-8" />

      {/* List Buttons */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)}
        className={cn(blockType === 'bullet' && 'bg-muted')}
      >
        <List className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)}
        className={cn(blockType === 'number' && 'bg-muted')}
      >
        <ListOrdered className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-8" />

      {/* Quote and Code */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={formatQuote}
        className={cn(blockType === 'quote' && 'bg-muted')}
      >
        <Quote className="h-4 w-4" />
      </Button>
      {/* <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={formatCode}
        className={cn(blockType === 'code' && 'bg-muted')}
      >
        <Code className="h-4 w-4" />
      </Button> */}

      <Separator orientation="vertical" className="h-8" />

      {/* Undo/Redo */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
      >
        <Undo className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
      >
        <Redo className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-8" />

      {/* Text Formatting */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}
        className={cn(isBold && 'bg-muted')}
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')}
        className={cn(isItalic && 'bg-muted')}
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline')}
        className={cn(isUnderline && 'bg-muted')}
      >
        <Underline className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-8" />

      {/* Media */}
      {/* <Dialog open={showImageDialog} onOpenChange={setShowImageDialog}>
        <DialogTrigger asChild>
          <Button type='button' variant="ghost" size="sm">
            <Image className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Insert Image</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input
              placeholder="Enter image URL..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type='button' onClick={insertImage}>Insert Image</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}

      {/* <Dialog open={showLinkDialog} onOpenChange={setShowLinkDialog}>
        <DialogTrigger asChild>
          <Button
            type="button"
            disabled={disabled}
            variant="ghost"
            size="sm"
            className={cn(isLink && 'bg-muted')}
          >
            <Link className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isLink ? 'Edit Link' : 'Insert Link'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input
              placeholder="Enter URL..."
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type="button" disabled={disabled} onClick={insertLink}>
              {isLink ? 'Update Link' : 'Insert Link'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}

      {/* <Separator orientation="vertical" className="h-8" /> */}

      {/* Alignment */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left')}
      >
        <AlignLeft className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'center')}
      >
        <AlignCenter className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'right')}
      >
        <AlignRight className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'justify')}
      >
        <AlignJustify className="h-4 w-4" />
      </Button>
    </div>
  )
}

function EditorCapturePlugin() {
  const [editor] = useLexicalComposerContext()

  React.useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        // Update toolbar state here if needed
      })
    })
  }, [editor])

  return null
}

function OnChangePlugin({ onChange }: { onChange: (editorState: any) => void }) {
  const [editor] = useLexicalComposerContext()
  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      onChange(editorState)
    })
  }, [editor, onChange])

  return null
}

// Sync external JSON value into the editor when it changes
function SyncExternalStatePlugin({ value }: { value: any }) {
  const [editor] = useLexicalComposerContext()

  useEffect(() => {
    if (!value) return
    try {
      const valueString = typeof value === 'string' ? value : JSON.stringify(value)
      const incoming = editor.parseEditorState(valueString)
      const current = editor.getEditorState()
      const currentJSON = JSON.stringify(current.toJSON())
      const incomingJSON = JSON.stringify(incoming.toJSON())

      if (currentJSON !== incomingJSON) {
        editor.setEditorState(incoming)
      }
    } catch (e) {
      console.error('Failed to sync external editor state:', e)
    }
  }, [editor, value])

  return null
}
