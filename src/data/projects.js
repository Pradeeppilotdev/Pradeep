export const projects = [
  {
    name: 'Breakpoint',
    walkthrough: '/breakpoint.mp4',
    context: 'AI · OpenUI hackathon',
    tagline: 'How far can you change an assumption before the answer flips?',
    desc: 'Ask a comparison question, inspect the evidence, then move a slider to change a cutoff or weight. The browser recalculates the result immediately.',
    highlight: 'OpenUI builds the controls. Code computes the numbers, so changing a weight never requires another model call.',
    tags: ['OpenUI', 'Data analysis', 'AI'],
    links: [
      { label: '64s walkthrough', url: 'https://github.com/Pradeeppilotdev/stats-workspace/blob/main/docs/demo.mp4' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/stats-workspace' },
    ],
  },
  {
    name: 'Scale Audit',
    command: 'npx @pradeeppilot/scale-audit .',
    context: 'Developer tools · npm',
    tagline: 'Catch the query that turns one request into a hundred.',
    desc: 'A CLI and GitHub Action that scan Node.js and TypeScript code for performance risks before a pull request lands.',
    highlight: 'Static checks flag N+1 queries, unbounded reads and missing timeouts without running the application.',
    tags: ['Node.js', 'TypeScript', 'GitHub Actions', 'Static analysis'],
    links: [
      { label: 'npm package', url: 'https://www.npmjs.com/package/@pradeeppilot/scale-audit' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/Scale-audit' },
    ],
  },
  {
    name: 'ArcZK',
    context: 'Live · Arc testnet',
    isLive: true,
    media: { poster: '/arczk-preview.png', video: '/arczkscreenrecord.mp4' },
    poster: '/arczk-preview.png',
    tagline: 'Money only settles once the work is provably done.',
    desc: "A ZK-gated USDC escrow protocol on Circle's Arc testnet. Work is verified with a Groth16 proof before funds settle — no trusted third party checking the output.",
    highlight: '4 Solidity contracts + a Circom circuit with Poseidon hashing, proved entirely in-browser via snarkjs.',
    tags: ['Solidity', 'Circom / ZK-SNARKs', 'snarkjs', 'React · wagmi'],
    links: [
      { label: 'Live app', url: 'https://arczk.vercel.app' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/ArcProof' },
    ],
  },
  {
    name: 'Countersign',
    context: 'AI agents · NEAR testnet',
    tagline: 'An agent can retry a failed job without paying the same bill twice.',
    desc: 'An AI agent requests payment. A Rust contract checks the supplier signature, payee and spending limit before releasing funds.',
    highlight: 'The vault enforces one signed payment per service week, even if the worker crashes after payment and retries.',
    tags: ['Rust', 'NEAR', 'MCP', 'AI agents'],
    links: [
      { label: 'Project page', url: 'https://pradeeppilotdev.github.io/countersign/' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/countersign' },
    ],
  },
  {
    name: 'OnChain Roamers',
    context: 'Side project · IoT + Hyperledger',
    media: {
      images: [
        '/onchainroamers0.jpeg',
        '/onchainroamers1.jpeg',
        '/onchainroamers2.jpeg',
        '/onchainroamers3.jpeg',
      ],
    },
    poster: '/onchainroamers0.jpeg',
    tagline: 'IoT devices that pay automatically when checkpoints are met.',
    desc: 'A Hyperledger Fabric network wired to ESP32 IoT hardware — devices report status on-chain via a webhook pipeline, and payments release automatically once conditions are verified, no manual settlement step.',
    highlight: 'ESP32 devices push signed status updates through a webhook layer into a permissioned Hyperledger Fabric ledger deployed on Azure, with a chaincode-triggered payment release once each checkpoint is confirmed on-chain.',
    tags: ['Hyperledger Fabric', 'ESP32 / IoT', 'Azure', 'Webhooks'],
    links: [
      { label: 'Live app', url: 'https://onchainroamers.tech' },
    ],
  },
  {
    name: 'Base Deployer',
    context: 'Side project · Base',
    media: {
      images: [
        '/base1.png',
        '/base2.png',
        '/base3.png',
        '/base4.png',
        '/base5.png',
        '/base6.png',
        '/base7.png',
      ],
    },
    poster: '/base1.png',
    tagline: 'Deploy a smart contract to Base in one tap.',
    desc: 'Deploy a smart contract to Base in a single tap, then track its wallet health from the same dashboard — built to strip friction out of shipping on-chain.',
    highlight: '50+ real users deploy live contracts on Base — pick a template, sign once, and an automated pipeline verifies the bytecode on-chain, indexes the contract into a wallet health dashboard, and turns it into a shareable on-chain resume entry.',
    tags: ['Base (L2)', 'Solidity'],
    links: [
      { label: 'Live app', url: 'https://base-one-tap-contract-deployer.vercel.app' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/base-one-tap-contract-deployer' },
    ],
  },
  {
    name: 'GhostNet',
    context: '2nd place · Nansen CLI',
    media: {
      images: ['/ghostnetai.jpeg', '/ghostnetai1.jpeg', '/ghostnetai2.jpeg'],
    },
    poster: '/ghostnetai.jpeg',
    tagline: 'Get pinged the moment coordinated wallets move money.',
    desc: 'A cross-market smart-money coordination detector — traces wallet clusters moving in sync across Hyperliquid perps, then pushes real-time alerts to Telegram.',
    highlight: 'BFS traversal across wallet clusters flags synchronized moves across Hyperliquid perps, cross-referenced against Nansen smart-money labels, with alerts pushed to Telegram in real time.',
    tags: ['Hyperliquid API', 'Nansen labels', 'Telegram bot'],
    links: [
      { label: 'Live app', url: 'https://ghostnetai.xyz' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/HackoBot' },
    ],
  },
  {
    name: 'ChainGuard',
    context: 'Cognizant Technoverse',
    media: {
      images: [
        '/chainguard.png',
        '/chainguard1.png',
        '/chainguard2.png',
        '/chainguard3.png',
      ],
    },
    poster: '/chainguard.png',
    tagline: 'Blocks UPI fraud before the money settles.',
    desc: 'A pre-settlement UPI fraud risk scorer. An Investigator agent and an Analyst agent run every transaction through five weighted rules before it settles, not after.',
    highlight: 'A Mastra-orchestrated two-agent pipeline scores every incoming UPI transaction before settlement — an Investigator agent flags velocity and spike anomalies against transaction history, then an Analyst agent (Groq, Llama-3.3-70B) reasons over those scores to return a real-time fraud verdict.',
    tags: ['Mastra multi-agent', 'TypeScript', 'Groq / Llama 3.3'],
    links: [
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/ChainGuard' },
    ],
  },
  {
    name: 'MonadXP',
    context: 'Monad testnet',
    media: {
      images: ['/MonadXP1.png', '/MonadXP2.png', '/MonadXP3.png', '/MonadXP4.png'],
    },
    poster: '/MonadXP1.png',
    tagline: 'A single hub for discovering everything live on Monad testnet.',
    desc: 'A dashboard that tracks dApps deployed across Monad testnet — organized by DeFi, NFTs, and Games, with a dedicated Archive section for projects that have gone dark. Built with a teammate (Manisai); I owned the interactive discovery layer.',
    highlight: 'Built the 3D discovery visualizer for browsing apps by interest, the tipping tool, list view + favorites system, and sound design — the entire community module was mine end to end.',
    tags: ['React / TypeScript', 'Vite', '3D visualizer'],
    links: [
      { label: 'Live app', url: 'https://monad-xp.vercel.app' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/MonadXP' },
    ],
  },
  {
    name: 'JohnWRizzKid',
    context: 'Monad testnet',
    media: {
      images: ['/johnwrizz0.png', '/johnwrizz1.png', '/johnwrizz2.jpeg', '/johnwrizz3.jpeg'],
    },
    poster: '/johnwrizz0.png',
    tagline: 'Every frame flip is a real on-chain transaction, not just a UI state change.',
    desc: 'An interactive 162-frame viewer where each frame advance triggers a gasless on-chain transaction — user deposits MON, then batch-views or steps through frames one at a time, with withdrawal support built in. Wired into Monad Games ID for cross-app identity and leaderboards.',
    highlight: 'Privy handles the embedded wallet and account abstraction layer (sponsoring gas via ERC-4337), integrated with Monad Games ID, while a Solidity contract deducts 0.001 MON per frame viewed on Monad testnet.',
    tags: ['Next.js', 'Privy AA', 'Solidity + OpenZeppelin'],
    links: [
      { label: 'Live app', url: 'https://johnwrizzkid.vercel.app' },
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/johnwrizzkid' },
    ],
  },
  {
    name: 'GroundTruth',
    context: 'Google ADK',
    media: {
      images: ['/groundtruth1.png', '/groundtruth2.png', '/groundtruth3.png', '/groundtruth4.png', '/groundtruth5.png'],
    },
    poster: '/groundtruth1.png',
    tagline: 'Feasibility reports grounded in live market data, not assumptions.',
    desc: 'A Google ADK multi-tool agent takes a user&apos;s startup idea, target location, and funding range, then fetches real-time cost and existing-business data for that location. Instead of a single prompt-response, this is a multi-turn agent that gathers structured inputs, pulls live market data, checks back with the user at key decision points (human-in-the-loop) rather than assuming, and compiles everything into a final feasibility report.',
    highlight: 'Multi-tool orchestration in Google ADK: gathers structured inputs, fetches real-time cost and existing-business data, holds for human-in-the-loop confirmation before finalizing assumptions, and outputs a setup-cost estimate against the user&apos;s stated requirements.',
    tags: ['Google ADK', 'Python', 'Human-in-the-loop'],
    links: [
      { label: 'Source', url: 'https://github.com/Pradeeppilotdev/GroundTruth' },
    ],
  },
].map((project, i) => ({ ...project, index: String(i + 1).padStart(2, '0') }))

export const FEATURED_COUNT = 3
export const MORE_COUNT = 6
export const featuredProjects = projects.slice(0, FEATURED_COUNT)
export const moreProjects = projects.slice(FEATURED_COUNT, MORE_COUNT)
