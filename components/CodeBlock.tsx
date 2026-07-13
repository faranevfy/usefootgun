'use client'

import { useState } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
  bad?: boolean
  good?: boolean
  title?: string
}

export default function CodeBlock({ code, language = 'tsx', bad, good, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const borderColor = bad ? 'border-footgun-bad' : good ? 'border-footgun-good' : 'border-gray-700'
  const label = bad ? 'Anti-Pattern' : good ? 'Fixed' : null
  const labelColor = bad ? 'bg-footgun-bad' : good ? 'bg-footgun-good' : ''

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`relative rounded-lg border-2 ${borderColor} overflow-hidden my-4`}>
      {label && (
        <div className={`${labelColor} text-white text-xs font-bold px-3 py-1 uppercase tracking-wider`}>
          {label}
        </div>
      )}
      {title && (
        <div className="bg-gray-800 text-gray-400 text-xs px-3 py-1 border-b border-gray-700">
          {title}
        </div>
      )}
      <div className="relative group">
        <pre className="bg-gray-900 p-4 overflow-x-auto">
          <code className={`language-${language} text-sm`}>{code}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded text-xs"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
