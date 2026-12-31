'use client'
import { useEffect, useRef, useState } from 'react'

export default function CopyButton({text, label='Copy code'}) {
  const [status,setStatus] = useState('')
  const timer = useRef(null)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied ✓')
    } catch {
      setStatus('Copy failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(()=>setStatus(''),2000)
  }
  return <button type="button" onClick={copy} aria-live="polite">{status && typeof label !== 'string' ? <><span className="sr-only">{status}</span><b aria-hidden="true">{status==='Copied ✓'?'✓':'!'}</b></> : status || label}</button>
}
