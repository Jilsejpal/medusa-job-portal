'use client'

import { forwardRef, useEffect, useImperativeHandle, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import {
  FileWithPreview,
  useFileUpload,
  formatBytes,
  type FileMetadata,
} from '@/hooks/use-file-upload'
import { AlertCircleIcon, FileIcon, FileTextIcon, ImageIcon, UploadIcon } from 'lucide-react'
import { XMark } from '@medusajs/icons'

export type FileUploadFieldRef = {
  clearFiles: () => void
}

const fileTypes = [
  { label: 'PNG Image (.png)', value: 'image/png' },
  { label: 'JPEG Image (.jpeg/.jpg)', value: 'image/jpeg' },
  { label: 'GIF Image (.gif)', value: 'image/gif' },
  { label: 'SVG Image (.svg)', value: 'image/svg+xml' },
  { label: 'WEBP Image (.webp)', value: 'image/webp' },
  { label: 'AVIF Image (.avif)', value: 'image/avif' },
  { label: 'Bitmap Image (.bmp)', value: 'image/bmp' },
  { label: 'TIFF Image (.tiff)', value: 'image/tiff' },
  { label: 'HEIC Image (.heic)', value: 'image/heic' },
  { label: 'PDF Document (.pdf)', value: 'application/pdf' },
]
const getFileIcon = (file: { file: File | { type: string; name: string } }) => {
  const fileType = file?.file instanceof File ? file?.file?.type : file?.file?.type
  const fileName = file?.file instanceof File ? file?.file?.name : file?.file?.name

  const iconMap = {
    pdf: {
      icon: FileTextIcon,
      conditions: (type: string, name: string) =>
        type?.includes('pdf') ||
        name?.endsWith('.pdf') ||
        type?.includes('word') ||
        name?.endsWith('.doc') ||
        name?.endsWith('.docx'),
    },
    image: {
      icon: ImageIcon,
      conditions: (type: string) => type?.startsWith('image/'),
    },
  }

  for (const { icon: Icon, conditions } of Object.values(iconMap)) {
    if (conditions(fileType, fileName)) {
      return <Icon className="size-5 opacity-60" />
    }
  }

  return <FileIcon className="size-5 opacity-60" />
}

export const FileUploadField = forwardRef<
  FileUploadFieldRef,
  {
    value: FileWithPreview[]
    onChange: (value: FileWithPreview[]) => void
    maxFiles?: number
    maxSizeMB?: number
    accept?: string
    label?: string
    multiple?: boolean
    disabled?: boolean
  }
>(
  (
    {
      value,
      onChange,
      maxFiles = 6,
      maxSizeMB = 5,
      accept = 'image/svg+xml,image/png,image/jpeg,image/jpg,image/gif',
      label = 'Image',
      multiple = false,
      disabled,
    },
    ref,
  ) => {
    const maxSize = maxSizeMB * 1024 * 1024

    // Normalize any incoming value (from form default values) into FileMetadata[]
    const normalizedInitialFiles: FileMetadata[] = useMemo(() => {
      const rawArray = Array.isArray(value) ? value : value ? [value] : []

      const toMetadata = (item: any): FileMetadata | null => {
        // If item is a FileWithPreview
        if (item && typeof item === 'object' && 'file' in item) {
          const fw: FileWithPreview = item as FileWithPreview
          const f = fw.file as any
          if (f instanceof File) {
            return {
              name: f.name,
              size: f.size,
              type: f.type,
              url: fw.preview || '',
              id: String(fw.id || `${f.name}-${f.size}`),
            }
          }
          return {
            name: f?.name ?? f?.filename ?? '',
            size: f?.size ?? f?.filesize ?? 0,
            type: f?.type ?? f?.mimeType ?? '',
            url: f?.url ?? '',
            id: String(f?.id ?? item?.id ?? ''),
          }
        }

        // If item already resembles FileMetadata (server object with different keys)
        const name = item?.name ?? item?.filename ?? ''
        const size = item?.size ?? item?.filesize ?? 0
        const type = item?.type ?? item?.mimeType ?? ''
        const url = item?.url ?? ''
        const id = String(item?.id ?? '')
        if (!url) return null
        return { name, size, type, url, id }
      }

      return rawArray.map(toMetadata).filter((m): m is FileMetadata => Boolean(m && m.url))
    }, [value])

    const [
      { files, isDragging, errors },
      {
        handleDragEnter,
        handleDragLeave,
        handleDragOver,
        handleDrop,
        openFileDialog,
        removeFile,
        getInputProps,
        clearFiles,
      },
    ] = useFileUpload({
      accept,
      maxSize,
      multiple,
      maxFiles,
      onFilesChange: onChange,
      // Feed normalized server values to the hook for initial render
      initialFiles: normalizedInitialFiles,
    })

    // Efficiently compute allowed file type labels based on accept prop
    const allowedFileTypeLabels = useMemo(() => {
      const acceptSet = new Set(
        (accept || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      )
      return fileTypes.filter((ft) => acceptSet.has(ft.value)).map((ft) => ft.label)
    }, [accept])

    // Sync internal file state with form
    useEffect(() => {
      if (files !== value) {
        onChange(files)
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [files])

    useImperativeHandle(ref, () => ({
      clearFiles,
    }))

    return (
      <div className="flex flex-col gap-2">
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          data-files={files.length > 0 || undefined}
          className="border-input data-[dragging=true]:bg-accent/50 has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center overflow-hidden border p-4 transition-colors not-data-[files]:justify-center has-[input:focus]:ring-[3px] shadow-sm rounded-xl"
        >
          <input {...getInputProps()} className="sr-only" />
          {files.length > 0 ? (
            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center justify-between w-full">
                <h3 className="text-sm font-medium">Uploaded Files ({files.length})</h3>
                {multiple && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={openFileDialog}
                    disabled={files.length >= maxFiles || disabled}
                    type="button"
                  >
                    <UploadIcon className="size-4 mr-1" /> Add more
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-4">
                {files.map((file, index) => {
                  const isImage =
                    (file?.file instanceof File && file?.file?.type?.startsWith('image/')) ||
                    (!(file?.file instanceof File) &&
                      (file?.file as any)?.type?.startsWith?.('image/'))

                  const previewUrl =
                    file?.preview ||
                    (!(file?.file instanceof File) ? (file?.file as any)?.url : undefined)
                  const name =
                    file?.file instanceof File
                      ? file?.file?.name || (file?.file as any)?.filename
                      : (file?.file as any)?.name || (file?.file as any)?.filename
                  const linkUrl = !(file?.file instanceof File)
                    ? (file?.file as any)?.url
                    : undefined

                  return (
                    <div
                      key={file?.id || index}
                      className="group rounded-lg border overflow-hidden bg-background w-40"
                    >
                      <div className="relative aspect-square bg-muted flex items-center justify-center">
                        {isImage && previewUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={previewUrl}
                            alt={name || 'preview'}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center">
                            {getFileIcon(file)}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => removeFile(file?.id)}
                          disabled={disabled}
                          aria-label="Remove file"
                          className="absolute top-2 right-2 inline-flex items-center justify-center rounded-md border bg-background/80 backdrop-blur px-2 py-1 text-xs text-foreground hover:bg-background disabled:opacity-50"
                        >
                          <XMark className="size-3 mr-1" /> Remove
                        </button>
                      </div>
                      <div className="p-2 flex flex-col gap-0.5">
                        {linkUrl ? (
                          <a
                            href={linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="truncate text-[13px] font-medium hover:underline"
                            title={name}
                          >
                            {name}
                          </a>
                        ) : (
                          <p className="truncate text-[13px] font-medium" title={name}>
                            {name}
                          </p>
                        )}
                        <p className="text-muted-foreground text-[11px]">
                          {formatBytes(
                            file?.file instanceof File
                              ? file?.file?.size || (file?.file as any)?.filesize
                              : file?.file?.size || (file?.file as any)?.filesize,
                          )}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-background mb-2 size-11 rounded-full border mx-auto flex items-center justify-center">
                <ImageIcon className="size-4 opacity-60" />
              </div>
              <p className="text-sm font-medium mb-1.5">
                Drop or Select your {`${label.toLowerCase()}`} here
              </p>
              <p className="text-sm text-muted-foreground leading-5">
                {allowedFileTypeLabels.join(', ')} (max. {maxSizeMB}MB)
              </p>
              <Button
                variant="outline"
                className="mt-4 flex-wrap text-wrap h-fit"
                type="button"
                onClick={openFileDialog}
              >
                <UploadIcon className="mr-1 size-4" />{' '}
                {multiple ? `Select ${label.toLowerCase()}s` : `Select ${label.toLowerCase()}`}
              </Button>
            </div>
          )}
        </div>

        {errors.length > 0 && (
          <div className="text-destructive flex items-center gap-1 text-xs mt-1" role="alert">
            <AlertCircleIcon className="size-3" />
            <span>{errors[0]}</span>
          </div>
        )}
      </div>
    )
  },
)

FileUploadField.displayName = 'FileUploadField'
