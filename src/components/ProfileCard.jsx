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
          <svg className="portrait-rocket" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path fillRule="evenodd" d="M12 1Q6 6 8.5 17h7Q18 6 12 1ZM12 7a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z" />
            <path d="M7 11Q3 14 4 20l3.5-3ZM17 11q4 3 3 9l-3.5-3ZM10 18.5h4L12 23Z" />
          </svg>
        </div>
        <figcaption>{name}<span>{title}</span></figcaption>
      </figure>
    </div>
  )
}
