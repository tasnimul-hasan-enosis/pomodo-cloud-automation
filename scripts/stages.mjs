// Single source of truth for workflow stages (used by progress CLI, dashboard, status line).
//
// Model / run mode are NOT stored here — the dashboard reads them from the skill and agent
// frontmatter (.claude/skills/<skill>/SKILL.md, .claude/agents/<agent>.md) so they never drift.
//
//   skills[].gate  → the skill has a human-in-the-loop approval gate (runs inline)
//   badges         → shown on the dashboard stage card: 'fork' | 'mcp' | 'gate'
//   caption        → 2-3 word micro-caption shown under the stage label in the pipeline bar
//   inputs/outputs → folders shown in the dashboard stage inspector
//   artifacts      → [dir, filename regex] pairs the dashboard lists as generated files
//                    (a trailing '/*' on dir scans one level of sub-folders, e.g. co-located bug folders)
export const STAGES = [
  {
    id: 'requirements',
    num: 1,
    label: 'Analyze Requirements',
    short: 'Requirements',
    caption: 'Extract REQ-IDs',
    icon: '📄',
    svg: 'doc',
    skills: [{ name: 'analyze-requirements' }],
    badges: ['fork'],
    description:
      'Reads client requirement documents, extracts atomic REQ-IDs, derives functional / negative / edge scenarios, cross-checks the web-app coverage checklist and flags ambiguities as Q-NNN questions.',
    inputs: ['qa/requirements/', 'checklists/web-app-coverage-checklist.md'],
    outputs: ['qa/analysis/'],
    artifacts: [['qa/analysis', /\.analysis\.md$/]],
  },
  {
    id: 'test-cases',
    num: 2,
    label: 'Create Test Cases',
    short: 'Test Cases',
    caption: 'Generate & export',
    icon: '🧪',
    svg: 'list',
    skills: [{ name: 'create-test-cases', gate: true }],
    badges: ['gate'],
    description:
      'Generates grouped, traceable test cases (NN-AREA-SUB-NN) from the analysis using the team template, then exports CSV + a REQ→TC traceability matrix. Asks before overwriting existing files.',
    inputs: ['qa/analysis/', 'templates/test-case.template.md'],
    outputs: ['qa/test-cases/', 'qa/test-cases/_export/'],
    artifacts: [
      ['qa/test-cases', /\.md$/],
      ['qa/test-cases/_export', /\.csv$/],
    ],
  },
  {
    id: 'exploration',
    num: 3,
    label: 'Explore Live App (MCP)',
    short: 'Explore App',
    caption: 'Audit & draft bugs',
    icon: '🧭',
    svg: 'compass',
    skills: [{ name: 'explore-live-app' }],
    badges: ['mcp', 'fork'],
    description:
      'Drives the deployed app in a real Chrome via Playwright MCP, records verified accessibility-tree locators per page, writes a drift report and proposed test-case updates, logs UX observations, and drafts clear functional / validation / security defects as bug drafts immediately (60–94% confidence).',
    inputs: ['qa/test-cases/', 'qa/analysis/', 'BASE_URL (live app)'],
    outputs: [
      'qa/exploration/',
      'qa/observations/',
      'qa/test-cases/*.proposed.md',
      'qa/bugs/drafts/',
    ],
    artifacts: [
      ['qa/exploration', /\.md$/],
      ['qa/exploration/screenshots', /\.(png|jpe?g)$/],
      ['qa/test-cases', /\.proposed\.md$/],
      ['qa/observations', /\.md$/],
      // early bug drafts from exploration (basename match inside each co-located bug folder)
      ['qa/bugs/drafts/*', /^BUG-DRAFT-\d+\.md$/],
    ],
  },
  {
    id: 'sync',
    num: 4,
    label: 'Sync Test Cases',
    short: 'Sync',
    caption: 'Apply approved drift',
    icon: '🔄',
    svg: 'sync',
    skills: [{ name: 'sync-test-cases', gate: true }],
    badges: ['gate'],
    description:
      'Shows the QA engineer a change summary for every *.proposed.md file and applies approved drift to the real test cases. Nothing changes without explicit approval.',
    inputs: ['qa/test-cases/*.proposed.md', 'qa/exploration/drift-report-*.md'],
    outputs: ['qa/test-cases/'],
    artifacts: [['qa/test-cases', /\.test-cases\.md$/]],
  },
  {
    id: 'automation',
    num: 5,
    label: 'Write POM Automation',
    short: 'Automation',
    caption: 'Write POM tests',
    icon: '🤖',
    svg: 'code',
    skills: [{ name: 'write-automation' }],
    badges: ['fork', 'mcp'],
    description:
      'Writes Playwright + TypeScript automation with the Page Object Model — reusable components, page objects and one tagged, TC-annotated test per test case — using only verified locators.',
    inputs: ['qa/test-cases/', 'qa/exploration/*.locators.md'],
    outputs: ['src/pages/', 'src/components/', 'tests/features/'],
    artifacts: [
      ['tests/features', /\.spec\.ts$/],
      ['src/pages', /\.page\.ts$/],
      ['src/components', /\.component\.ts$/],
    ],
  },
  {
    id: 'execution',
    num: 6,
    label: 'Run Tests',
    short: 'Run Tests',
    caption: 'Run test suite',
    icon: '▶️',
    svg: 'play',
    skills: [{ name: 'run-tests' }],
    badges: ['fork'],
    description:
      'Runs the Playwright suite (smoke / regression / @tag / full), converts failure videos to MP4 and summarises the run from the execution log.',
    inputs: ['tests/', 'playwright.config.ts'],
    outputs: ['qa/execution/', 'playwright-report/', 'test-results/'],
    artifacts: [['qa/execution', /\.(md|json)$/]],
  },
  {
    id: 'triage',
    num: 7,
    label: 'Triage Failures',
    short: 'Triage',
    caption: 'Classify failures',
    icon: '🩺',
    svg: 'pulse',
    skills: [{ name: 'triage-failures' }],
    badges: ['fork', 'mcp'],
    description:
      'Classifies each failure (selector / timing / data / environment / drift / defect), self-heals automation code when the app is fine, and drafts bug reports for genuine defects.',
    inputs: ['qa/execution/last-run.json', 'test-results/'],
    outputs: ['src/', 'qa/execution/execution-log.md', 'qa/bugs/drafts/'],
    artifacts: [
      ['qa/execution', /execution-log\.md$/],
      ['qa/bugs/drafts/*', /^BUG-DRAFT-\d+\.md$/],
    ],
  },
  {
    id: 'bug-report',
    num: 8,
    label: 'Bug Reports',
    short: 'Bug Reports',
    caption: 'Draft & verify',
    icon: '🐞',
    svg: 'bug',
    skills: [{ name: 'draft-bug-report' }, { name: 'finalize-bug-report', gate: true }],
    badges: ['gate', 'mcp'],
    description:
      'Drafts JIRA-ready bug reports with screenshot + MP4 evidence (or completes drafts already created by exploration / triage), verifies each draft (test re-run + verbatim UI walk-through via the qa-triager agent) and moves it to verified only after QA approval.',
    inputs: ['qa/bugs/drafts/'],
    outputs: ['qa/bugs/verified/', 'qa/execution/traceability-matrix.md'],
    artifacts: [
      // 'dir/*' = one level of co-located bug folders (<TC>__BUG-NNN-<module>-<slug>/BUG-NNN.md)
      ['qa/bugs/drafts/*', /^BUG-DRAFT-\d+\.md$/],
      ['qa/bugs/verified/*', /^BUG-\d+\.md$/],
    ],
  },
];

export const STAGE_IDS = STAGES.map((s) => s.id);
