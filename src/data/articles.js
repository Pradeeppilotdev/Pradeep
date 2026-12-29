// Published as static pages. Keep the examples alongside the project they explain.
export const articles = [
  {
    slug: 'finding-n-plus-one', project: 'scale-audit', topic: 'Static analysis',
    title: 'How I look for N+1 queries without running the app',
    summary: 'A loop is easy to spot. Deciding whether its database calls will hurt in production takes a little more work.',
    sections: [
      ['Count the trips', 'Imagine a pull request that adds the last order date to a customer list. The existing query returns 100 customers. The new code looks up the most recent order for each one. The page still works, the diff is small, and a fixture with two customers gives you very little reason to worry.', 'I start with a question I can answer from the code. If I double the number of customers, how many more trips to the database will the application make? In this case the count goes from 101 to 201.'],
      ['Look at the shape of the code', 'In Scale Audit I look for a database operation inside a loop. The useful part of the report is the file and line where the reader can check what happens on each iteration. For a concrete example, the query below depends on the current customer.', {code:`for (const customer of customers) {
  await db.order.findFirst({
    where: { customerId: customer.id },
    orderBy: { createdAt: 'desc' }
  })
}`}, 'Moving those calls into Promise.all can reduce elapsed time for one page while leaving the database with exactly the same number of requests. Under load, the pool still has to serve them all.'],
      ['Ask for less data', 'For this screen I only need the date. A grouped query that returns the maximum order timestamp per customer does the work close to the data. I can join the results by ID and leave a blank date for customers who have never ordered.', 'Before merging, I would check two edge cases. Does the grouped query apply the same tenant filter? And does the result preserve the original order of customers? A faster query that changes either answer is a regression.'],
      ['Know when to ignore a finding', 'A loop over two fixed regions may be fine. A helper that hides a query can escape a simple check. I use the static finding to decide where to look, then compare query counts and timings against representative data.']
    ]
  },
  {
    slug: 'shipping-a-cli', project: 'scale-audit', topic: 'Developer tools',
    title: 'What publishing Scale Audit taught me about CLI design',
    summary: 'A report for a developer and a result for a CI job have different jobs to do. One flag made that distinction concrete.',
    sections: [
      ['Start with the first ten seconds', 'A developer trying a tool for the first time has a small question. Is there anything here worth investigating? I want the first run to answer it without asking them to set up a database, supply credentials or boot the application.', {code:'npx @pradeeppilot/scale-audit .'}, 'A file path, a line and a reason are more useful at that point than a single project score. The reader should be able to open the code and disagree with the finding.'],
      ['Decide what should fail a build', 'A CI job needs an unambiguous result. Scale Audit lets the caller set a severity threshold. With --fail-on high, a high or critical finding returns exit code 2. A team can decide when to enforce that rule.', {code:'npx @pradeeppilot/scale-audit . --fail-on high'}, 'For an established repository the first report may describe years of existing issues. Blocking every new change until those are resolved makes the tool hard to adopt.'],
      ['Keep a baseline', 'A baseline records what the team has already seen. Matching the finding to its detector, file and source line allows the line number to move when someone adds an import. The trade-off is that two identical lines in the same file can match together. I would check the suppressed count when reviewing a big refactor.'],
      ['Read the numbers carefully', 'npm counted 3,476 downloads between October 15 and December 28, 2026. A developer trying the CLI once and a CI workflow installing it repeatedly can both move that number. I publish it as downloads because it cannot tell me how many teams use the tool.']
    ]
  },
  {
    slug: 'retrying-agent-payments', project: 'countersign', topic: 'AI agents',
    title: 'When an AI agent retries a paid invoice',
    summary: 'A payment succeeds, the worker crashes, and the receipt goes missing. Where should the retry decision live?',
    sections: [
      ['The gap between two writes', 'Picture a café paying a supplier for a week of deliveries. An agent submits the signed invoice. The transfer succeeds. Before the worker can save the receipt, it crashes. When it restarts, its local record still says the invoice is due.', 'From the worker’s point of view, a timeout and a completed transfer can look identical. Retrying is a sensible default for reading a document. For moving money the same default can be expensive.'],
      ['Give the bill a stable identity', 'In Countersign the vault checks the signed request and the service week. A second attempt for the same obligation has to pass the same check. A fresh job ID should never turn an old bill into a new one.', 'This is why I care about the business definition of a duplicate. The supplier can send a second copy of an invoice or an agent can make a new request. Neither event means another week of work took place.'],
      ['Show the human what happened', 'My work included making signed payments the default, preserving the café’s payment history and improving mobile invoice review. A person checking a retry needs to see the supplier, the period and the existing payment before taking action.'],
      ['Find the limit of the rule', 'One payment per service week is a good fit for this recurring bill. If the café orders two independent services from the same supplier in a week, the rule needs a more specific identifier. I would test a legitimate second invoice alongside the duplicate before extending that policy.']
    ]
  },
  {
    slug: 'interactive-ai-calculations', project: 'breakpoint', topic: 'Applied AI',
    title: 'Why the slider in Breakpoint never calls a language model',
    summary: 'A recommendation is easier to trust when you can move a slider and see exactly where it changes.',
    sections: [
      ['Give a ranking a breaking point', 'Imagine two services scored on price and reliability. Service A gets 90 for price and 60 for reliability. Service B gets 70 and 80. If someone tells me B is better, I want to know how much that answer depends on the weights.'],
      ['Make the arithmetic inspectable', 'Let w be the weight assigned to price, between zero and one. Reliability gets everything left over. These two lines capture the entire comparison.', {code:`A = 90 × w + 60 × (1 − w)
B = 70 × w + 80 × (1 − w)`}, 'At 40% price weight, A scores 72 and B scores 76. Give price half the weight and both score 75. At 60%, A wins 78 to 74. The useful answer is the crossover at 50%.'],
      ['Keep the evidence fixed', 'Breakpoint retrieves evidence and uses OpenUI to compose the controls. Once the inputs are on screen, moving a slider runs the calculation in the browser. A second model response could change the explanation, the evidence or both while the user is trying to isolate one variable.', 'Local arithmetic also means I can drag through dozens of values without queuing a network request for each one.'],
      ['Check the units first', 'A precise crossover can still mislead. A monthly price and an annual price need a common unit before they become comparable scores. If I cannot explain the normalization, I would rather show the raw figures than present a ranking with false precision.']
    ]
  },
  {
    slug: 'what-an-escrow-proof-proves', project: 'arczk', topic: 'Zero knowledge',
    title: 'What a proof can settle in an escrow contract',
    summary: 'ArcZK can check a commitment without revealing the output. Whether the buyer likes the result is a different question.',
    sections: [
      ['Write down the promise', 'Suppose an agent agrees to deliver a report. The buyer wants a public record of what was committed, but the contents should stay private. A hash can stand in for the output on a public ledger. The contract still needs a precise condition for releasing funds.'],
      ['Follow the inputs', 'In ArcZK the prover supplies the output and a private salt. The circuit computes a Poseidon hash and checks it against the registered commitment. The browser generates a Groth16 proof, which the contract can verify without receiving the private inputs.', 'That makes the statement narrow and testable. The prover knows inputs that satisfy the commitment check. The verifier does not need to read the report.'],
      ['Try a bad report', 'Imagine committing to a report that contains the wrong numbers. Its author can still supply the same output and salt later. The commitment check can succeed even though the buyer has a good reason to reject the work.'],
      ['Choose an acceptance rule', 'For a structured task, the parties could agree in advance on additional checks for required fields or numeric bounds. A judgement about clarity or originality may need a reviewer. The design question I start with now is which specific facts the contract can actually verify.']
    ]
  }
]

export function minutes(article) {
  const words = article.sections.flat().map(v => v.code || v).join(' ').split(/\s+/).length
  return Math.ceil(words / 200)
}
