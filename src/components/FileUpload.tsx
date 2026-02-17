'use client'

import { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  onFileSelect: (file: File, previewUrl: string) => void
  accept?: string
  maxSize?: number
}

export function FileUpload({ onFileSelect, accept = 'image/png,image/jpeg,image/svg+xml', maxSize = 5 * 1024 * 1024 }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    setError(null)
    
    if (!accept.split(',').some(type => file.type.match(type.replace('*', '.*')))) {
      setError('Please upload a valid image file (PNG, JPG, or SVG)')
      return false
    }
    
    if (file.size > maxSize) {
      setError(`File size must be less than ${Math.round(maxSize / 1024 / 1024)}MB`)
      return false
    }
    
    return true
  }

  const handleFile = (file: File) => {
    if (!validateFile(file)) return
    
    const previewUrl = URL.createObjectURL(file)
    onFileSelect(file, previewUrl)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0])
    }
  }

  return (
    <div className="w-full">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative border-2 border-dashed rounded-8 p-8 text-center cursor-pointer interactive',
          dragActive 
            ? 'border-accent bg-accent/10' 
            : 'border-border-default bg-bg-raised hover:border-border-strong hover:bg-bg-hover'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
        />
        
        <div className="flex flex-col items-center gap-3">
          <div className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
            dragActive ? 'bg-accent/20 text-accent' : 'bg-bg-overlay text-text-secondary'
          )}>
            <Upload size={24} />
          </div>
          
          <div className="space-y-1">
            <p className="text-sm font-medium text-text-primary">
              Drop your design here or click to browse
            </p>
            <p className="text-xs text-text-tertiary">
              Supports PNG, JPG, SVG up to {Math.round(maxSize / 1024 / 1024)}MB
            </p>
          </div>
        </div>
      </div>
      
      {error && (
        <p className="mt-2 text-xs text-error flex items-center gap-1">
          <X size={12} />
          {error}
        </p>
      )}
    </div>
  )
}