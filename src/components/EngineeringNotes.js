import DownloadHistory from './DownloadHistory'
// Kept server-side so detailed project notes never enter the homepage client bundle.
const notes = {
  breakpoint: [
    ['Question', 'Retrieved evidence', 'OpenUI controls', 'Local calculation'],
    'Where does the ranking flip?',
    'Imagine comparing two services on price and reliability. On a 100-point scale, A scores 90 and 60. B scores 70 and 80. Weight price at 40% and B wins 76 to 72. At 50% they tie. At 60% A wins 78 to 74. The slider exposes exactly where the recommendation changes.',
    'The model helps assemble the workspace. The browser keeps the evidence fixed while you explore the weights. A precise crossover still depends on the quality and comparability of those inputs.'
  ],
  'base-deployer': [
    ['Choose template', 'Sign transaction', 'Check bytecode', 'Index by wallet'],
    'What counts as a deployment?',
    'A wallet signature only tells the user that they approved a request. The more useful receipt is a contract address with deployed code that can be checked later. I tied the wallet history to that verification step.',
    'A bytecode check answers whether the expected code was deployed. Users still need to review the template and its permissions before signing.'
  ],
  ghostnet: [
    ['Wallet graph', 'Cluster traversal', 'Timing check', 'Telegram'],
    'How I read an alert',
    'Start with one wallet, follow its connections breadth-first and compare activity across the resulting cluster. Trading in a tight window is more interesting when related wallets move across markets.',
    'An announcement can prompt unrelated traders to act together. I treat the alert as a lead and use the wallet labels and trade context to decide what deserves a closer look.'
  ],
  groundtruth: [
    ['Location and budget', 'Market lookup', 'User review', 'Estimate'],
    'Why pause before estimating?',
    'A business owner may already have a storefront. Including rent by default could change the feasibility verdict. The confirmation step gives the owner a chance to correct the inputs before the agent totals the costs.',
    'A location-specific estimate is still sensitive to missing listings and changing prices. A useful report makes the assumptions easy to revisit.'
  ],
  countersign: [
    ['Signed invoice', 'Agent request', 'Vault checks', 'Payment'],
    'The retry that matters',
    'Suppose the transfer succeeds and the worker crashes before saving the receipt. A second request arrives for the same service week. The vault already knows that week has been paid, so a missing local receipt cannot authorize another transfer.',
    'The weekly rule fits recurring invoices. A supplier billing for two legitimate services in one week needs a more specific billing key.'
  ],
  arczk: [
    ['Output and salt', 'Poseidon hash', 'Browser proof', 'Contract verifier'],
    'What can the contract decide?',
    'The prover supplies the private output and salt. The circuit recomputes the commitment and constrains it to equal the public hash. A different output with the same salt will normally produce a different commitment and fail that check.',
    'A low-quality deliverable can still have a valid commitment. A buyer who needs a quality guarantee must specify additional acceptance criteria.'
  ],
  'onchain-roamers': [
    ['ESP32 event', 'Signed webhook', 'Fabric ledger', 'Chaincode'],
    'Where trust starts',
    'The device reports a physical event. The webhook carries its signed report into the ledger, where chaincode evaluates the payment condition. That split lets the payment rule change independently of device firmware.',
    'A signature authenticates the report. A faulty sensor can still report the wrong state, so physical calibration matters as much as ledger integrity.'
  ],
  chainguard: [
    ['UPI event', 'Five rules', 'Investigator', 'Analyst'],
    'Reading a spike in context',
    'An unusually large payment and a burst of small transfers have different risk profiles. The Investigator compares the activity with prior transactions so the Analyst can explain which signals drove the verdict.',
    'A legitimate purchase can look anomalous. Evaluating the system would require measuring false positives alongside detection rates and decision latency.'
  ],
  monadxp: [
    ['Testnet directory', '3D or list view', 'Favorites'],
    'Two ways to find an app',
    'The 3D view helps someone browse an unfamiliar ecosystem. A returning user looking for one app needs a shorter path, so I also built a list and favorites.',
    'The archive keeps inactive projects discoverable without sending visitors through a directory full of stale destinations.'
  ],
  johnwrizzkid: [
    ['Fund account', 'Select frames', 'Sponsored transaction', 'Debit balance'],
    'What does a full viewing cost?',
    'At 0.001 MON per frame, all 162 frames cost 0.162 MON on testnet. Sponsorship covers transaction gas while the viewing charge still comes out of the deposited balance.',
    'Batch viewing reduces repeated wallet interactions. Single steps keep individual frame advances visible to someone exploring the underlying transactions.'
  ]
}

export default function renderEngineeringNotes({ slug }) {
  if (slug === 'scale-audit') return <>
    <ol className="pipeline" aria-label="Data flow">{['TypeScript source','Syntax tree','Rule checks','CI report'].map(step=><li key={step}>{step}</li>)}</ol>
    <h2>From 101 queries to two</h2>
    <p>A reviewer can easily miss a database call tucked inside a loop. Consider a page that loads 100 users and displays their posts. One query loads the users, then the loop sends another 100.</p>
    <pre>{`const users = await db.user.findMany({ take: 100 })
for (const user of users) {
  user.posts = await db.post.findMany({
    where: { userId: user.id }
  })
}`}</pre>
    <p>Fetch the posts in one batch and group them by user ID in memory. This example assumes all users share the same access rules and the page has a bounded number of posts.</p>
    <pre>{`const ids = users.map(user => user.id)
const posts = await db.post.findMany({
  where: { userId: { in: ids } }
})
const byUser = Map.groupBy(posts, post => post.userId)
for (const user of users) {
  user.posts = byUser.get(user.id) ?? []
}`}</pre>
    <h2>What the check can miss</h2>
    <p>The detector looks for awaited database calls inside loops. A loop over two fixed values may be harmless. A helper that hides the database call can make the opposite problem harder to spot. I use the report to choose what to profile.</p>
    <h2>Checks on pull requests</h2>
    <p>A baseline suppresses existing findings so a team can focus on new ones. With <code>--fail-on high</code>, high or critical findings return exit code 2. The <a href="https://github.com/Pradeeppilotdev/Scale-audit/actions/runs/52037446234/job/160898098736">Node 22 CI job for a1aceac</a> passed the install and test steps on December 27, 2026.</p>
    <h2>How adoption developed</h2>
    <p>npm recorded 2,257 downloads in the launch month starting October 15, 624 in November and 595 from December 1–28, 2026. Repeat installs and CI runs can contribute to the total.</p>
    <DownloadHistory/>
  </>
  if (!notes[slug]) return null
  const [steps, title, example, constraint] = notes[slug]
  return <>
    <ol className="pipeline" aria-label="Data flow">{steps.map(step=><li key={step}>{step}</li>)}</ol>
    <h2>{title}</h2><p>{example}</p>
    <h2>Trade-off</h2><p>{constraint}</p>
    {slug === 'base-deployer' && <p>Open the <a href="https://base-one-tap-contract-deployer.vercel.app">app’s activity feed</a> to see recent deployments. A wallet can deploy more than once, so the feed and the user count measure different things.</p>}
  </>
}
