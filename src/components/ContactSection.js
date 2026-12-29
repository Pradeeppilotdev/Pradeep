'use client'
import { useState } from 'react'
import ShinyText from '@/components/ShinyText'

export default function ContactSection() {
  const [status,setStatus] = useState('Copy email')
  async function copy() {
    try {
      await navigator.clipboard.writeText('chandrapradeepr@gmail.com')
      setStatus('Copied ✓')
    } catch { setStatus('Select the email above to copy') }
    setTimeout(()=>setStatus('Copy email'),3000)
  }
  return (
    <div className="wrap" id="contact">
      <h2 className="section-label"><ShinyText text="Contact" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></h2>
      <div className="contact">
        <span className="mask"><span className="mask-inner"><a className="contact-big" href="mailto:chandrapradeepr@gmail.com">chandrapradeepr@gmail.com</a></span></span>
        <p className="contact-sub">Open to software engineering, AI and full-stack roles. Available remotely or anywhere in India.</p>
        <div className="contact-actions">
          <button className="pill" onClick={copy} aria-live="polite">{status}</button>
          <a href="/Chandrapradeep-R.pdf" className="pill" download>Résumé ↓</a>
        </div>
        <div className="contact-socials">
          <a href="https://www.linkedin.com/in/chandrapradeep-r-017033291/" target="_blank" rel="noopener"><svg aria-hidden="true" width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M4 3a2.25 2.25 0 1 0 0 4.5A2.25 2.25 0 0 0 4 3M2 9h4v13H2zm7 0h4v1.8C14 9.4 15.3 9 17 9c4 0 5 2.7 5 6v7h-4v-6c0-2-.3-3.5-2.3-3.5S13 14 13 16v6H9z"/></svg>LinkedIn</a>
          <a href="https://github.com/Pradeeppilotdev" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12 1a11 11 0 0 0-3.5 21.4v-3c-3 .7-3.7-1.3-3.7-1.3-.6-1.5-1.5-1.9-1.5-1.9 1.5-.3 2.2.9 2.2.9 1.2 1.8 2.7 1.1 3.1.8.1-.7.4-1.2.7-1.5-2.8-.3-5.6-1.4-5.6-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.5 1.3a12 12 0 0 1 7 0C18 3.7 19 4 19 4c.6 1.6.2 2.9.1 3.2.7.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.7-5.6 6 .5.4.8 1.2.8 2.3v3.7A11 11 0 0 0 12 1Z"/></svg>GitHub</a>
          <a href="https://x.com/pradeeppilot2k5" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M2 2h6l5.1 7L19 2h2.5l-7.3 8.5L22 22h-6l-5.7-7.8L3.6 22H1l8.1-9.4zM5.5 4l11.6 16h1.5L7 4z"/></svg>X</a>
          <a href="https://t.me/pradeeppilot" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M2 10.5 21 3q1.4-.6 1 1L19 20q-.2 1.5-1.6.6L11 16l7-9L8 14l-6-2q-2-.7 0-1.5"/></svg>Telegram</a>
        </div>
        <div className="footer-note">
          <span>© {new Date().getFullYear()} Chandrapradeep.</span>
        </div>
      </div>
    </div>
  )
}
