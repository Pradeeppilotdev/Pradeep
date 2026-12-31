export const weeks = [
  ['Oct 15', 1105], ['Oct 22', 936], ['Oct 29', 297], ['Nov 5', 62],
  ['Nov 12', 48], ['Nov 19', 379], ['Nov 26', 60], ['Dec 3', 269],
  ['Dec 10', 209], ['Dec 17', 56]
]

export default function DownloadHistory() {
  return <figure className="history-chart">
    <figcaption>Weekly npm downloads · Oct 15 – Dec 23, 2026</figcaption>
    <ol>{weeks.map(([start,count])=><li key={start}>
      <span>{start}</span>
      <i aria-hidden="true" style={{width:count/weeks[0][1]*100+'%'}}/>
      <b>{count.toLocaleString('en-US')}</b>
    </li>)}</ol>
    <div className="work-links">
      <a download href="/scale-audit-downloads.csv">Daily data ↓</a>
      <a href="https://api.npmjs.org/downloads/range/2026-10-15:2026-12-28/@pradeeppilot%2Fscale-audit">npm source ↗</a>
    </div>
  </figure>
}
