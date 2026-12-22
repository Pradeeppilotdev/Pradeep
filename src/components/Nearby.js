'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

const Profile = dynamic(() => import('./ProfileCard'))
const Graph = dynamic(() => import('./ContributionGraph'))

export default function Nearby({ profile = false, ...props }) {
  const slot = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      setReady(true)
      observer.disconnect()
    }, { rootMargin:'600px 0px' })
    observer.observe(slot.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={slot} className={profile ? 'profile-slot' : 'activity-slot'}>
    {ready && (profile ? <Profile {...props}/> : <Graph/>)}
  </div>
}
