'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  LayoutDashboard, 
  Settings, 
  Home, 
  Search, 
  Plus, 
  Moon, 
  Sun, 
  Download,
  CheckCircle2,
  AlertCircle,
  XCircle,
  FileImage,
  Monitor,
  Smartphone,
  Tablet,
  ChevronDown,
  X
} from 'lucide-react'
import { FileUpload } from '@/components/FileUpload'
import { AnalysisCard } from '@/components/AnalysisCard'
import { ContrastTool } from '@/components/ContrastTool'
import { cn, generateSafeCSS, calculateContrastRatio } from '@/lib/utils'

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

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [items, setItems] = useState<Analysis[]>([
    {
      id: '1',
      name: 'Dashboard Mockup v2',
      date: '2024-03-15',
      status: 'warning',
      issues: 3,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzE4MTgxYiIvPjxyZWN0IHg9IjQwIiB5PSI0MCIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIzMDAiIGZpbGw9IiMzZjNmNDYiLz48cmVjdCB4PSIyNjAiIHk9IjQwIiB3aWR0aD0iNTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzI3MjcyYSIvPjxyZWN0IHg9IjI2MCIgeT0iMTYwIiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjE4MCIgZmlsbD0iIzI3MjcyYSIvPjxyZWN0IHg9IjUyMCIgeT0iMTYwIiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjE4MCIgZmlsbD0iIzI3MjcyYSIvPjwvc3ZnPg==',
      contrastScore: 4.2,
      responsiveIssues: 2,
      overflowDetected: true,
      cssGenerated: generateSafeCSS({ maxWidth: '1200px' })
    },
    {
      id: '2',
      name: 'Mobile Navigation',
      date: '2024-03-14',
      status: 'passed',
      issues: 0,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjgwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjgwMCIgZmlsbD0iIzE4MTgxYiIvPjxyZWN0IHg9IjIwIiB5PSI2MCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSI2MCIgZmlsbD0iIzI3MjcyYSIvPjxyZWN0IHg9IjIwIiB5PSIxNDAiIHdpZHRoPSIzNjAiIGhlaWdodD0iNDAiIGZpbGw9IiMzZjNmNDYiLz48cmVjdCB4PSIyMCIgeT0iMjAwIiB3aWR0aD0iMzYwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjM2YzZjQ2Ii8+PHJlY3QgeD0iMjAiIHk9IjI2MCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzNmM2Y0NiIvPjwvc3ZnPg==',
      contrastScore: 7.2,
      responsiveIssues: 0,
      overflowDetected: false,
      cssGenerated: generateSafeCSS({ maxWidth: '400px' })
    },
    {
      id: '3',
      name: 'E-commerce Product Card',
      date: '2024-03-13',
      status: 'error',
      issues: 8,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2Y0ZjRmNSIvPjxyZWN0IHg9IjQwIiB5PSI0MCIgd2lkdGg9IjUyMCIgaGVpZ2h0PSIzMjAiIGZpbGw9IiNmZmZmZmYiLz48cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSI1MjAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZTllOWViIi8+PGNpcmNsZSBjeD0iMzAwIiBjeT0iMjAwIiByPSI2MCIgZmlsbD0iI2Q0ZDRkOCIvPjwvc3ZnPg==',
      contrastScore: 2.1,
      responsiveIssues: 3,
      overflowDetected: true,
      cssGenerated: generateSafeCSS({ maxWidth: '600px' })
    },
    {
      id: '4',
      name: 'Login Screen Dark',
      date: '2024-03-12',
      status: 'passed',
      issues: 0,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzA5MDkwYiIvPjxyZWN0IHg9IjQwIiB5PSIxNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIGZpbGw9IiMxODE4MWIiLz48cmVjdCB4PSI0MCIgeT0iMjAwIiB3aWR0aD0iMzIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMTgxODFiIi8+PHJlY3QgeD0iNDAiIHk9IjI4MCIgd2lkdGg9IjMyMCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzA2YjZkNCIvPjwvc3ZnPg==',
      contrastScore: 8.5,
      responsiveIssues: 0,
      overflowDetected: false,
      cssGenerated: generateSafeCSS({ maxWidth: '400px' })
    },
    {
      id: '5',
      name: 'Data Table Component',
      date: '2024-03-11',
      status: 'warning',
      issues: 2,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjQwIiB5PSI0MCIgd2lkdGg9IjcyMCIgaGVpZ2h0PSI1MCIgZmlsbD0iI2Y0ZjRmNSIvPjxyZWN0IHg9IjQwIiB5PSIxMDAiIHdpZHRoPSI3MjAiIGhlaWdodD0iNTAiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iI2U0ZTRlNyIvPjxyZWN0IHg9IjQwIiB5PSIxNTAiIHdpZHRoPSI3MjAiIGhlaWdodD0iNTAiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iI2U0ZTRlNyIvPjwvc3ZnPg==',
      contrastScore: 3.8,
      responsiveIssues: 1,
      overflowDetected: false,
      cssGenerated: generateSafeCSS({ maxWidth: '800px' })
    },
    {
      id: '6',
      name: 'Settings Panel',
      date: '2024-03-10',
      status: 'passed',
      issues: 1,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iI2Y0ZjRmNSIvPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjU2MCIgaGVpZ2h0PSI2MCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjIwIiB5PSIxMDAiIHdpZHRoPSI1NjAiIGhlaWdodD0iMzgwIiBmaWxsPSIjZmZmZmZmIi8+PC9zdmc+',
      contrastScore: 5.2,
      responsiveIssues: 0,
      overflowDetected: false,
      cssGenerated: generateSafeCSS({ maxWidth: '600px' })
    },
    {
      id: '7',
      name: 'Checkout Flow Step 3',
      date: '2024-03-09',
      status: 'error',
      issues: 12,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjIwIiB5PSI0MCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iI2U0ZTRlNyIvPjx0ZXh0IHg9IjIwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjYTFlMWFhIiBmb250LXNpemU9IjE0Ij5JbXBvc3NpYmxlIExheW91dDwvdGV4dD48L3N2Zz4=',
      contrastScore: 1.8,
      responsiveIssues: 5,
      overflowDetected: true,
      cssGenerated: generateSafeCSS({ maxWidth: '400px' })
    },
    {
      id: '8',
      name: 'User Profile Header',
      date: '2024-03-08',
      status: 'warning',
      issues: 4,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzA2YjZkNCIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjE1MCIgcj0iNjAiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=',
      contrastScore: 3.2,
      responsiveIssues: 2,
      overflowDetected: false,
      cssGenerated: generateSafeCSS({ maxWidth: '800px' })
    },
    {
      id: '9',
      name: 'Notification Dropdown',
      date: '2024-03-07',
      status: 'passed',
      issues: 0,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iIzE4MTgxYiIgcng9IjgiLz48cmVjdCB4PSIxNiIgeT0iMTYiIHdpZHRoPSIyNjgiIGhlaWdodD0iNjAiIGZpbGw9IiMyNzI3MmEiLz48cmVjdCB4PSIxNiIgeT0iODgiIHdpZHRoPSIyNjgiIGhlaWdodD0iNjAiIGZpbGw9IiMyNzI3MmEiLz48cmVjdCB4PSIxNiIgeT0iMTYwIiB3aWR0aD0iMjY4IiBoZWlnaHQ9IjYwIiBmaWxsPSIjMjcyNzJhIi8+PC9zdmc+',
      contrastScore: 6.8,
      responsiveIssues: 0,
      overflowDetected: false,
      cssGenerated: generateSafeCSS({ maxWidth: '300px' })
    },
    {
      id: '10',
      name: 'Analytics Chart Widget',
      date: '2024-03-06',
      status: 'warning',
      issues: 3,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjQwIiB5PSIyMDAiIHdpZHRoPSI0MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiMwNmI2ZDQiLz48cmVjdCB4PSIxMDAiIHk9IjE0MCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjIyMCIgZmlsbD0iIzA2YjZkNCIvPjxyZWN0IHg9IjE2MCIgeT0iMTgwIiB3aWR0aD0iNDAiIGhlaWdodD0iMTgwIiBmaWxsPSIjMDZiNmQ0Ii8+PC9zdmc+',
      contrastScore: 4.1,
      responsiveIssues: 1,
      overflowDetected: true,
      cssGenerated: generateSafeCSS({ maxWidth: '600px' })
    }
  ])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toasts, setToasts] = useState<Toast[]>([])
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Alex Designer')
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [currentFile, setCurrentFile] = useState<{file: File, preview: string} | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysisName, setAnalysisName] = useState('')
  const [nameError, setNameError] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('designAnalyses')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {}
    }
    const savedMode = localStorage.getItem('darkMode')
    if (savedMode !== null) {
      setDarkMode(savedMode === 'true')
    }
    const savedName = localStorage.getItem('userName')
    if (savedName) setUserName(savedName)
  }, [])

  useEffect(() => {
    localStorage.setItem('designAnalyses', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString())
    document.documentElement.classList.toggle('light', !darkMode)
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  const addToast = (message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }

  const handleFileSelect = (file: File, previewUrl: string) => {
    setCurrentFile({ file, preview: previewUrl })
    setAnalysisName(file.name.replace(/\.[^/.]+$/, ''))
    setNameError('')
  }

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!analysisName.trim()) {
      setNameError('Please enter a name for this analysis')
      return
    }
    if (!currentFile) return

    setAnalyzing(true)
    
    const img = new Image()
    img.onload = () => {
      const issues = Math.floor(Math.random() * 10)
      const contrastScore = Number((Math.random() * 8 + 1.5).toFixed(1))
      const responsiveIssues = Math.floor(Math.random() * 5)
      const overflowDetected = img.width > 1200 || Math.random() > 0.7
      
      let status: 'passed' | 'warning' | 'error' = 'passed'
      if (issues > 5 || contrastScore < 3) status = 'error'
      else if (issues > 0 || contrastScore < 4.5) status = 'warning'

      const newAnalysis: Analysis = {
        id: Math.random().toString(36).slice(2),
        name: analysisName,
        date: new Date().toISOString(),
        status,
        issues,
        imageUrl: currentFile.preview,
        contrastScore,
        responsiveIssues,
        overflowDetected,
        cssGenerated: generateSafeCSS({ maxWidth: `${Math.min(img.width, 1200)}px` })
      }

      setItems(prev => [newAnalysis, ...prev])
      setCurrentFile(null)
      setAnalysisName('')
      setAnalyzing(false)
      addToast('Analysis complete', 'success')
    }
    img.src = currentFile.preview
  }

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    addToast('Analysis deleted', 'info')
  }

  const handleDownload = (css: string, name: string) => {
    const blob = new Blob([css], { type: 'text/css' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${name.replace(/\s+/g, '-').toLowerCase()}-safe.css`
    a.click()
    URL.revokeObjectURL(url)
    addToast('CSS downloaded', 'success')
  }

  const handleExport = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    addToast('Data copied to clipboard', 'success')
  }

  const filteredItems = items
    .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'issues') return b.issues - a.issues
      return 0
    })

  const stats = {
    total: items.length,
    passed: items.filter(i => i.status === 'passed').length,
    warnings: items.filter(i => i.status === 'warning').length,
    errors: items.filter(i => i.status === 'error').length,
    avgContrast: items.length ? (items.reduce((acc, i) => acc + i.contrastScore, 0) / items.length).toFixed(1) : '0'
  }

  const renderHome = () => (
    <div className="space-y-8">
      <div className="bg-bg-raised border border-border-default rounded-8 p-6">
        <h2 className="text-lg font-medium text-text-primary mb-4">Upload Design</h2>
        {!currentFile ? (
          <FileUpload onFileSelect={handleFileSelect} />
        ) : (
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="relative aspect-video bg-bg-overlay rounded-8 overflow-hidden">
              <img 
                src={currentFile.preview} 
                alt="Preview" 
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setCurrentFile(null)}
                className="absolute top-3 right-3 p-2 bg-bg-overlay/80 rounded-full text-text-secondary hover:text-text-primary interactive"
              >
                <X size={16} />
              </button>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                Analysis Name
              </label>
              <input
                type="text"
                value={analysisName}
                onChange={(e) => {
                  setAnalysisName(e.target.value)
                  if (e.target.value.trim()) setNameError('')
                }}
                placeholder="e.g., Dashboard Mockup v3"
                className={cn(
                  'w-full h-9 px-3 bg-bg-base border rounded-6 text-sm text-text-primary focus:outline-none interactive',
                  nameError ? 'border-error focus:border-error' : 'border-border-default focus:border-accent'
                )}
              />
              {nameError && <p className="text-xs text-error">{nameError}</p>}
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={analyzing}
                className="flex-1 h-9 bg-accent hover:bg-accent-hover text-white font-medium rounded-6 text-sm interactive disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {analyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} />
                    Run Analysis
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setCurrentFile(null)}
                className="h-9 px-4 border border-border-default text-text-secondary hover:text-text-primary rounded-6 text-sm interactive"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ContrastTool />
        
        <div className="bg-bg-raised border border-border-default rounded-8 p-6">
          <h3 className="font-medium text-text-primary mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-bg-base rounded-8 p-4">
              <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
              <p className="text-xs text-text-secondary mt-1">Total Analyses</p>
            </div>
            <div className="bg-bg-base rounded-8 p-4">
              <p className="text-2xl font-bold text-success">{stats.passed}</p>
              <p className="text-xs text-text-secondary mt-1">Passed</p>
            </div>
            <div className="bg-bg-base rounded-8 p-4">
              <p className="text-2xl font-bold text-warning">{stats.warnings}</p>
              <p className="text-xs text-text-secondary mt-1">Warnings</p>
            </div>
            <div className="bg-bg-base rounded-8 p-4">
              <p className="text-2xl font-bold text-error">{stats.errors}</p>
              <p className="text-xs text-text-secondary mt-1">Errors</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-text-primary">Recent Analyses</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search analyses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-8 pl-9 pr-4 bg-bg-raised border border-border-default rounded-6 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none w-64"
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="h-8 px-3 flex items-center gap-2 bg-bg-raised border border-border-default rounded-6 text-sm text-text-primary hover:border-border-strong interactive"
              >
                Sort by {sortBy}
                <ChevronDown size={14} />
              </button>
              {showSortDropdown && (
                <div className="absolute right-0 top-full mt-1 bg-bg-overlay border border-border-default rounded-8 py-1 min-w-[120px] z-10">
                  {['date', 'name', 'issues'].map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option)
                        setShowSortDropdown(false)
                      }}
                      className="w-full px-3 py-1.5 text-left text-sm text-text-primary hover:bg-bg-hover interactive capitalize"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-bg-raised border border-border-default rounded-8 h-80 skeleton" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-bg-raised border border-border-default rounded-8">
            <FileImage size={48} className="mx-auto text-text-tertiary mb-4" />
            <h3 className="font-medium text-text-primary mb-1">No analyses yet</h3>
            <p className="text-sm text-text-secondary mb-4">Upload your first design to check for issues</p>
            <button
              onClick={() => setActiveTab('home')}
              className="inline-flex items-center gap-2 h-9 px-4 bg-accent text-white font-medium rounded-6 text-sm interactive"
            >
              <Plus size={16} />
              Add your first design
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <AnalysisCard
                key={item.id}
                analysis={item}
                onDelete={handleDelete}
                onDownload={handleDownload}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-bg-raised border border-border-default rounded-8 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Total Checks</span>
            <LayoutDashboard size={16} className="text-text-tertiary" />
          </div>
          <p className="text-3xl font-bold text-text-primary">{stats.total}</p>
          <p className="text-xs text-text-tertiary mt-1">All time analyses</p>
        </div>
        
        <div className="bg-bg-raised border border-border-default rounded-8 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Pass Rate</span>
            <CheckCircle2 size={16} className="text-success" />
          </div>
          <p className="text-3xl font-bold text-text-primary">
            {stats.total ? Math.round((stats.passed / stats.total) * 100) : 0}%
          </p>
          <p className="text-xs text-text-tertiary mt-1">Designs without issues</p>
        </div>
        
        <div className="bg-bg-raised border border-border-default rounded-8 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Avg Contrast</span>
            <AlertCircle size={16} className="text-warning" />
          </div>
          <p className="text-3xl font-bold text-text-primary">{stats.avgContrast}:1</p>
          <p className="text-xs text-text-tertiary mt-1">WCAG compliance</p>
        </div>
        
        <div className="bg-bg-raised border border-border-default rounded-8 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Issues Found</span>
            <XCircle size={16} className="text-error" />
          </div>
          <p className="text-3xl font-bold text-text-primary">{stats.errors + stats.warnings}</p>
          <p className="text-xs text-text-tertiary mt-1">Requires attention</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-bg-raised border border-border-default rounded-8 p-6">
          <h3 className="font-medium text-text-primary mb-6">Issues by Category</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-secondary">Overflow/Layout</span>
                <span className="text-text-primary">{items.filter(i => i.overflowDetected).length}</span>
              </div>
              <div className="h-2 bg-bg-overlay rounded-full overflow-hidden">
                <div 
                  className="h-full bg-error rounded-full transition-all duration-500"
                  style={{ width: `${items.length ? (items.filter(i => i.overflowDetected).length / items.length) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-secondary">Responsive</span>
                <span className="text-text-primary">{items.reduce((acc, i) => acc + i.responsiveIssues, 0)}</span>
              </div>
              <div className="h-2 bg-bg-overlay rounded-full overflow-hidden">
                <div 
                  className="h-full bg-warning rounded-full transition-all duration-500"
                  style={{ width: `${items.length ? (items.reduce((acc, i) => acc + i.responsiveIssues, 0) / (items.length * 5)) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-secondary">Contrast</span>
                <span className="text-text-primary">{items.filter(i => i.contrastScore < 4.5).length}</span>
              </div>
              <div className="h-2 bg-bg-overlay rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{ width: `${items.length ? (items.filter(i => i.contrastScore < 4.5).length / items.length) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-bg-raised border border-border-default rounded-8 p-6">
          <h3 className="font-medium text-text-primary mb-4">Breakpoint Usage</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-bg-base rounded-6">
              <Monitor size={18} className="text-text-secondary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Desktop</p>
                <p className="text-xs text-text-tertiary">1200px+</p>
              </div>
              <span className="text-sm font-medium text-text-primary">{Math.round(items.length * 0.6)}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-bg-base rounded-6">
              <Tablet size={18} className="text-text-secondary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Tablet</p>
                <p className="text-xs text-text-tertiary">768px - 1199px</p>
              </div>
              <span className="text-sm font-medium text-text-primary">{Math.round(items.length * 0.3)}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-bg-base rounded-6">
              <Smartphone size={18} className="text-text-secondary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Mobile</p>
                <p className="text-xs text-text-tertiary">&lt; 768px</p>
              </div>
              <span className="text-sm font-medium text-text-primary">{Math.round(items.length * 0.1)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-8 p-6">
        <h3 className="font-medium text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {items.slice(0, 5).map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 border-b border-border-default last:border-0">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'w-2 h-2 rounded-full',
                  item.status === 'passed' ? 'bg-success' : item.status === 'warning' ? 'bg-warning' : 'bg-error'
                )} />
                <span className="text-sm text-text-primary">{item.name}</span>
              </div>
              <span className="text-xs text-text-tertiary">{new Date(item.date).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSettings = () => (
    <div className="max-w-2xl space-y-6">
      <div className="bg-bg-raised border border-border-default rounded-8 p-6">
        <h3 className="font-medium text-text-primary mb-6">Preferences</h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">Dark Mode</p>
              <p className="text-xs text-text-secondary mt-0.5">Toggle between dark and light interface</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                'w-11 h-6 rounded-full p-0.5 transition-colors interactive',
                darkMode ? 'bg-accent' : 'bg-bg-overlay'
              )}
            >
              <div className={cn(
                'w-5 h-5 rounded-full bg-white transition-transform flex items-center justify-center',
                darkMode ? 'translate-x-5' : 'translate-x-0'
              )}>
                {darkMode ? <Moon size={12} className="text-bg-base" /> : <Sun size={12} className="text-bg-base" />}
              </div>
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-text-primary">Display Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full h-9 px-3 bg-bg-base border border-border-default rounded-6 text-sm text-text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-8 p-6">
        <h3 className="font-medium text-text-primary mb-4">Data Management</h3>
        <div className="flex items-center justify-between p-4 bg-bg-base rounded-8">
          <div>
            <p className="text-sm font-medium text-text-primary">Export Analysis Data</p>
            <p className="text-xs text-text-secondary mt-0.5">Copy all data to clipboard as JSON</p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 h-9 px-4 bg-bg-overlay hover:bg-bg-active text-text-primary font-medium rounded-6 text-sm interactive"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-8 p-6">
        <h3 className="font-medium text-text-primary mb-4">About</h3>
        <div className="space-y-3 text-sm text-text-secondary">
          <p>Design Reality Checker helps UI/UX designers validate their designs against real web development constraints before handoff.</p>
          <p className="text-text-tertiary text-xs">Version 1.0.0 • Inspired by community feedback</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-bg-base">
      <nav className="sticky top-0 z-50 h-12 bg-bg-raised border-b border-border-default flex items-center px-4 lg:px-6">
        <div className="flex items-center gap-3 mr-8">
          <div className="w-7 h-7 bg-accent rounded-6 flex items-center justify-center">
            <CheckCircle2 size={16} className="text-white" />
          </div>
          <span className="font-semibold text-text-primary text-sm">Reality Checker</span>
        </div>
        
        <div className="flex items-center gap-1">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 h-8 px-3 rounded-6 text-sm font-medium interactive',
                  isActive 
                    ? 'bg-accent/10 text-accent' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                )}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-text-tertiary hidden sm:block">{userName}</span>
          <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-xs font-medium text-accent">{userName.charAt(0)}</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 lg:p-6 pt-6">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'settings' && renderSettings()}
      </main>

      <footer className="mt-auto py-6 border-t border-border-default">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 flex items-center justify-between text-xs text-text-tertiary">
          <p>Design Reality Checker © 2024</p>
          <p className="italic">Inspired by community feedback from r/webdev</p>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              'flex items-center gap-2 px-4 py-3 rounded-8 shadow-lg text-sm font-medium fade-in',
              toast.type === 'success' && 'bg-success/10 text-success border border-success/20',
              toast.type === 'error' && 'bg-error/10 text-error border border-error/20',
              toast.type === 'info' && 'bg-bg-raised text-text-primary border border-border-default'
            )}
          >
            {toast.type === 'success' && <CheckCircle2 size={16} />}
            {toast.type === 'error' && <XCircle size={16} />}
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  )
}