# Model Routing

Each skill uses the cheapest model that does its job well. Each skill's model and effort are set in
**one place only**:

- **Skills that run with an agent** (`context: fork` + `agent:`) → the agent file in `.claude/agents/`.
  The skill file has no `model:`/`effort:`. The same agent is used when another skill calls it
  through the Agent tool.
- **Everything else** (inline skills, and `run-tests`, which forks without an agent) → the skill's
  own frontmatter in `.claude/skills/<skill>/SKILL.md`.

| Skill | Runs | Model | Effort | Set in | Why |
|---|---|---|---|---|---|
| `qa-workflow` | inline | sonnet | medium | skill | Reads state, recommends the next step |
| `analyze-requirements` | fork → `qa-analyst` | sonnet | high | agent | Careful reading of long documents |
| `create-test-cases` | inline (HITL) | sonnet | high | skill | Structured generation; asks before overwriting |
| `explore-live-app` | fork → `qa-explorer` | **opus** | high | agent | Multi-step browser reasoning, drift judgement |
| `sync-test-cases` | inline (HITL) | sonnet | high | skill | Diff summary + approval |
| `write-automation` | fork → `qa-automation-engineer` | **opus** | high | agent | Code-generation quality matters most |
| `run-tests` | fork (general-purpose) | **haiku** | — | skill | Runs commands, summarises; keeps console output out of your chat |
| `triage-failures` | fork → `qa-triager` | **opus** | medium | agent | Flaky vs defect judgement, self-healing |
| `draft-bug-report` | inline | **haiku** | — | skill | Template formatting |
| `finalize-bug-report` | inline (HITL) + `qa-triager` for verification | sonnet (gate) / opus (verify) | medium | skill + agent | Verification by subagent, approval gate inline |
| `export-test-cases` | inline | **haiku** | — | skill | Runs a script |

**Inline vs fork.** Subagents can't ask the user questions, so any skill with an approval gate runs
inline in your conversation. Long autonomous skills run in a forked subagent (`context: fork`) so
their file reads, test output and browser snapshots stay out of your main context.

**Split skills.** `finalize-bug-report` needs both: it hands each draft's verification (test re-runs +
UI walk-through) to the `qa-triager` agent, receives a short verification record, and then runs the
approval gate inline with you.

## Changing the routing
- Use the **Set in** column: for `agent`, edit `model:` / `effort:` in `.claude/agents/<agent>.md`;
  for `skill`, edit them in `.claude/skills/<skill>/SKILL.md`. Don't add them in both places.
- Values: `haiku`, `sonnet`, `opus`, `inherit` (use your session's model), or a full model ID.
  Effort: `low`, `medium`, `high`, `xhigh`, `max` (the levels available depend on the model).
- To save cost: move `qa-explorer` or `qa-triager` to `sonnet`. For maximum quality on hard
  apps: raise `qa-automation-engineer` to `effort: xhigh`.
