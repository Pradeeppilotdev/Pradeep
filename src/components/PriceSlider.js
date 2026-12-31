'use client'

import { useState } from 'react'

export default function PriceSlider() {
  const [price,setPrice] = useState(40)
  const a = 60 + 30 * price / 100
  const b = 80 - 10 * price / 100
  return <div className="price-example">
    <p>Compare two services on price and reliability. The remaining weight goes to reliability.</p>
    <label>Price weight · {price}%
      <input type="range" min="0" max="100" step="5" value={price}
        aria-valuetext={price+'% price, '+(100-price)+'% reliability'}
        onChange={e=>setPrice(Number(e.target.value))}/>
    </label>
    <output>A {a} · B {b} — {a===b ? 'Tie' : a>b ? 'A leads' : 'B leads'}</output>
  </div>
}
