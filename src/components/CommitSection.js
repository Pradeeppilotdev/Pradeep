import ShinyText from '@/components/ShinyText'
import Nearby from './Nearby'

export default function CommitSection() {
  return (
    <div className="wrap" id="commits">
      <h2 className="section-label">
        <ShinyText text="GitHub activity" speed={2.5} color="var(--muted)" shineColor="var(--ink)" />
      </h2>
      <div className="about">
        <Nearby />
      </div>
    </div>
  )
}