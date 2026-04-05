'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Copy, Check } from 'lucide-react'

interface CopyLinkButtonProps {
  token: string
}

export function CopyLinkButton({ token }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false)
  const [link, setLink] = useState('')

  useEffect(() => {
    // Generate the link using the current browser origin
    setLink(`${window.location.origin}/anamnese/${token}`)
  }, [token])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <Button onClick={handleCopy} className="w-full" variant={copied ? 'secondary' : 'default'}>
      {copied ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Link copiado!
        </>
      ) : (
        <>
          <Copy className="mr-2 h-4 w-4" />
          Copiar link
        </>
      )}
    </Button>
  )
}
