import { useEffect, useState } from 'react'

const day = 86400000
const iso = ms => new Date(ms).toISOString().slice(0, 10)
const snapshot = { count: 3476, through: '2026-12-28' }

async function npmTotal() {
  const yesterday = Math.floor(Date.now() / day) * day - day
  const through = iso(yesterday)
  if (through <= snapshot.through) return snapshot
  let count = 0
  for (let start = Date.parse('2026-10-15'); start <= yesterday; start += 365 * day) {
    const end = iso(Math.min(yesterday, start + 364 * day))
    const range = iso(start) + ':' + end
    const res = await fetch('https://api.npmjs.org/downloads/point/' + range + '/@pradeeppilot%2Fscale-audit')
    if (!res.ok) return snapshot
    const data = await res.json()
    if (data.start !== iso(start) || data.end !== end || !Number.isSafeInteger(data.downloads)) return snapshot
    count += data.downloads
  }
  return { count, through }
}

let request
export default function useDownloads(enabled = true) {
  const [total, setTotal] = useState(snapshot)
  useEffect(() => {
    if (!enabled) return
    request ??= npmTotal().catch(() => snapshot)
    request.then(setTotal)
  }, [enabled])
  return total
}
