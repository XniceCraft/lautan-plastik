import { Button } from '@/components/ui/button'
import { Field, FieldError } from '@/components/ui/field'
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
} from '@/components/ui/file-upload'
import { UploadSimpleIcon, XIcon } from '@phosphor-icons/react/ssr'

import { cn } from '@/lib/utils'

import type { FieldError as FormFieldError } from 'react-hook-form'

export function ImageUploadField({
  label,
  value,
  existingImagePath,
  alt,
  error,
  onChange,
  onReject,
  className,
}: {
  label: string
  value?: File
  existingImagePath?: string | null
  alt: string
  error?: FormFieldError
  onChange: (file?: File) => void
  onReject: (message: string) => void
  className?: string
}) {
  const files = value ? [value] : []

  return (
    <Field data-invalid={Boolean(error)} className={cn('md:col-span-2', className)}>
      <span className="text-sm font-medium">{label}</span>
      {existingImagePath ? (
        <div>
          <p className="text-muted-foreground mb-2 text-xs">Foto saat ini</p>
          <img
            src={`/uploads/${existingImagePath}`}
            alt={alt}
            className="h-28 w-44 rounded-lg border object-cover"
          />
        </div>
      ) : null}
      <FileUpload
        accept="image/jpeg,image/png,image/webp"
        maxFiles={1}
        maxSize={2 * 1024 * 1024}
        value={files}
        onValueChange={(nextFiles) => onChange(nextFiles[0])}
        onFileReject={(_, message) => onReject(message)}
        invalid={Boolean(error)}
        label={label}
      >
        <FileUploadDropzone>
          <UploadSimpleIcon className="text-muted-foreground size-6" />
          <p className="text-sm font-medium">Tarik gambar ke sini</p>
          <p className="text-muted-foreground text-xs">JPG, PNG, atau WebP. Maksimal 2 MB.</p>
          <FileUploadTrigger render={<Button type="button" variant="outline" size="sm" />}>
            Pilih gambar
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList>
          {files.map((file) => (
            <FileUploadItem key={`${file.name}-${file.size}-${file.lastModified}`} value={file}>
              <FileUploadItemPreview />
              <FileUploadItemMetadata />
              <FileUploadItemProgress />
              <FileUploadItemDelete
                render={<Button type="button" variant="ghost" size="icon-sm" />}
              >
                <XIcon />
                <span className="sr-only">Hapus gambar</span>
              </FileUploadItemDelete>
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
      {error && <FieldError errors={[error]} />}
    </Field>
  )
}
