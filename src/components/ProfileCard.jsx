'use client'

import './ProfileCard.css'

function followPointer(e) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const frame = e.currentTarget
  const rect = frame.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - .5
  const y = (e.clientY - rect.top) / rect.height - .5
  frame.style.setProperty('--pitch', `${-y * 12}deg`)
  frame.style.setProperty('--yaw', `${x * 14}deg`)
  frame.style.setProperty('--dx', `${x * 14}px`)
  frame.style.setProperty('--dy', `${y * 14}px`)
  frame.dataset.tracking = 'true'
}

function reset(e) {
  delete e.currentTarget.dataset.tracking
}

export default function ProfileCard({ name, title, avatarUrl }) {
  return (
    <div className="portrait" onPointerMove={followPointer} onPointerLeave={reset} onPointerCancel={reset}>
      <figure>
        <div className="portrait-orbit">
          <img src={avatarUrl} width="512" height="512" alt="" decoding="async" />
        </div>
        <figcaption>{name}<span>{title}</span></figcaption>
      </figure>
    </div>
  )
}
