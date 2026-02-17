'use client'

import { useState, useEffect } from 'react'
import { Check, Copy, RefreshCcw } from 'lucide-react'
import { cn, calculateContrastRatio, getWCAGRating } from '@/lib/utils'

export function ContrastTool() {
  const [foreground, setForeground] = useState('#000000')
  const [background, setBackground] = useState('#ffffff')
  const [ratio, setRatio] = useState(21)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setRatio(calculateContrastRatio(foreground, background))
  }, [foreground, background])

  const rating = getWCAGRating(ratio)

  const handleCopy = () => {
    navigator.clipboard.writeText(`color: ${foreground}; background-color: ${background};`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const swapColors = () => {
    setForeground(background)
    setBackground(foreground)
  }

  return (
    <div className="bg-bg-raised border border-border-default rounded-8 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-text-primary">Contrast Checker</h3>
        <button
          onClick={swapColors}
          className="p-2 text-text-secondary hover:text-text-primary hover:bg-bg-overlay rounded-6 interactive"
          aria-label="Swap colors"
        >
          <RefreshCcw size={16} />
        </button>
      </div>

      <div 
        className="h-32 rounded-8 flex items-center justify-center border border-border-default"
        style={{ backgroundColor: background }}
      >
        <p 
          className="text-2xl font-medium px-4 text-center"
          style={{ color: foreground }}
        >
          Aa Text Sample
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Text Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={foreground}
              onChange={(e) => setForeground(e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent"
            />
            <input
              type="text"
              value={foreground}
              onChange={(e) => setForeground(e.target.value)}
              className="flex-1 h-8 px-2 bg-bg-base border border-border-default rounded-6 text-xs font-mono text-text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Background
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent"
            />
            <input
              type="text"
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              className="flex-1 h-8 px-2 bg-bg-base border border-border-default rounded-6 text-xs font-mono text-text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border-default">
        <div className="flex items-center gap-3">
          <div className={cn(
            'text-2xl font-bold',
            rating.pass ? 'text-success' : 'text-error'
          )}>
            {ratio.toFixed(2)}:1
          </div>
          <div className="text-xs">
            <p className={cn(
              'font-medium',
              rating.pass ? 'text-success' : 'text-error'
            )}>
              WCAG {rating.level}
            </p>
            <p className="text-text-tertiary">
              {rating.pass ? 'Pass' : 'Fail'}
            </p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-overlay hover:bg-bg-active rounded-6 text-xs font-medium text-text-primary interactive"
        >
          {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy CSS'}
        </button>
      </div>
    </div>
  )
}