# Model Routing

Each skill uses the cheapest model that does its job well. Each skill's model and effort are set in
**one place only**:

- **Skills that run with an agent** (`context: fork` + `agent:`) → the agent file in `.claude/agents/`.
  The skill file has no `model:`/`effort:`. The same agent is used when another skill calls it
  through the Agent tool.
- **Everything else** (inline skills, and `run-tests`, which forks without an agent) → the skill's
  own frontmatter in `.claude/skills/<skill>/SKILL.md`.

| Skill | Runs | Model | Effort | maxTurns | Set in | Why |
|---|---|---|---|---|---|---|
| `qa-workflow` | inline | sonnet | low | — | skill | Reads state, recommends the next step |
| `analyze-requirements` | fork → `qa-analyst` | sonnet | medium | 20 | agent | Careful reading of long documents |
| `create-test-cases` | inline (HITL) | sonnet | medium | — | skill | Structured generation; asks before overwriting |
| `explore-live-app` | fork → `qa-explorer` | sonnet | medium | 30 | agent | Multi-step browser reasoning, drift judgement |
| `sync-test-cases` | inline (HITL) | sonnet | medium | — | skill | Diff summary + approval |
| `write-automation` | fork → `qa-automation-engineer` | **opus** | medium | 35 | agent | Code-generation quality matters most; one batch of 8 TCs per run keeps it inside the turn limit |
| `run-tests` | fork (general-purpose) | **haiku** | — | — | skill | Runs commands, summarises; keeps console output out of your chat |
| `triage-failures` | fork → `qa-triager` | sonnet | medium | 20 | agent | Flaky vs defect judgement, self-healing |
| `draft-bug-report` | inline | **haiku** | — | — | skill | Template formatting |
| `finalize-bug-report` | inline (HITL) + `qa-triager` for verification | sonnet | medium | 20 (agent) | skill + agent | Verification by subagent, approval gate inline |
| `export-test-cases` | inline | **haiku** | — | — | skill | Runs a script |

**Inline vs fork.** Subagents can't ask the user questions, so any skill with an approval gate runs
inline in your conversation. Long autonomous skills run in a forked subagent (`context: fork`) so
their file reads, test output and browser snapshots stay out of your main context.

**Turn limits.** `maxTurns` in the agent file caps a forked skill. If a subagent hits it before closing its stage, the parent session
resumes the same subagent type rather than finishing inline, and marks the stage `fail` if that does not work (written into
`explore-live-app`, `write-automation`, `run-tests` and `triage-failures`; the dashboard also auto-settles stale `RUNNING`
execution and triage stages, see ARCHITECTURE). `write-automation` is batch-scoped (`npm run tc:todo`, first 8 TCs) so one run
fits its 35 turns; `triage-failures` starts from `triage-prep` and probes before snapshotting to save tokens.

**Split skills.** `finalize-bug-report` needs both: it hands each draft's verification (test re-runs +
UI walk-through) to the `qa-triager` agent, receives a short verification record, and then runs the
approval gate inline with you.

## Changing the routing
- Use the **Set in** column: for `agent`, edit `model:` / `effort:` in `.claude/agents/<agent>.md`;
  for `skill`, edit them in `.claude/skills/<skill>/SKILL.md`. Don't add them in both places.
- Values: `haiku`, `sonnet`, `opus`, `inherit` (use your session's model), or a full model ID.
  Effort: `low`, `medium`, `high`, `xhigh`, `max` (the levels available depend on the model).
- To raise quality on hard apps: move `qa-explorer` or `qa-triager` to `opus`, or raise
  `qa-automation-engineer` to `effort: xhigh`.
