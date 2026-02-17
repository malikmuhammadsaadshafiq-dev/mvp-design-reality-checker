'use client'

import { useState } from 'react'
import { Check, AlertTriangle, X, Download, Trash2, Maximize2 } from 'lucide-react'
import { cn, formatDate, generateSafeCSS } from '@/lib/utils'

interface Analysis {
  id: string
  name: string
  date: string
  status: 'passed' | 'warning' | 'error'
  issues: number
  imageUrl: string
  contrastScore: number
  responsiveIssues: number
  overflowDetected: boolean
  cssGenerated: string
}

interface AnalysisCardProps {
  analysis: Analysis
  onDelete: (id: string) => void
  onDownload: (css: string, name: string) => void
}

export function AnalysisCard({ analysis, onDelete, onDownload }: AnalysisCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => onDelete(analysis.id), 200)
  }

  const statusConfig = {
    passed: { icon: Check, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
    warning: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
    error: { icon: X, color: 'text-error', bg: 'bg-error/10', border: 'border-error/20' },
  }

  const StatusIcon = statusConfig[analysis.status].icon

  return (
    <div className={cn(
      'group relative bg-bg-raised border border-border-default rounded-8 overflow-hidden interactive',
      isDeleting && 'fade-out'
    )}>
      <div className="aspect-video relative bg-bg-overlay overflow-hidden">
        <img 
          src={analysis.imageUrl} 
          alt={analysis.name}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 bg-bg-overlay/80 backdrop-blur rounded-6 text-text-secondary hover:text-text-primary interactive"
            aria-label="Expand"
          >
            <Maximize2 size={16} />
          </button>
        </div>
        <div className={cn(
          'absolute bottom-3 left-3 px-2 py-1 rounded-6 text-xs font-medium flex items-center gap-1',
          statusConfig[analysis.status].bg,
          statusConfig[analysis.status].color
        )}>
          <StatusIcon size={12} />
          {analysis.status.charAt(0).toUpperCase() + analysis.status.slice(1)}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-medium text-text-primary text-sm truncate pr-2">{analysis.name}</h3>
            <p className="text-xs text-text-tertiary mt-0.5">{formatDate(analysis.date)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-bg-base rounded-6 p-2">
            <p className="text-text-tertiary">Contrast</p>
            <p className={cn(
              'font-medium',
              analysis.contrastScore >= 4.5 ? 'text-success' : 'text-warning'
            )}>
              {analysis.contrastScore.toFixed(1)}:1
            </p>
          </div>
          <div className="bg-bg-base rounded-6 p-2">
            <p className="text-text-tertiary">Issues</p>
            <p className={cn(
              'font-medium',
              analysis.issues === 0 ? 'text-success' : 'text-warning'
            )}>
              {analysis.issues}
            </p>
          </div>
        </div>

        {expanded && (
          <div className="space-y-2 pt-2 border-t border-border-default fade-in">
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-text-secondary">Responsive Issues</span>
                <span className={analysis.responsiveIssues > 0 ? 'text-warning' : 'text-success'}>
                  {analysis.responsiveIssues}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Overflow</span>
                <span className={analysis.overflowDetected ? 'text-error' : 'text-success'}>
                  {analysis.overflowDetected ? 'Detected' : 'None'}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onDownload(analysis.cssGenerated, analysis.name)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-bg-overlay hover:bg-bg-active rounded-6 text-xs font-medium text-text-primary interactive"
          >
            <Download size={14} />
            CSS
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center justify-center px-3 py-1.5 text-error hover:bg-error/10 rounded-6 interactive"
            aria-label="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}