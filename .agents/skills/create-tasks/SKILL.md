---
name: create-tasks
description: Use when generating or refining spec/tasks.md work items from the current spec/spec.md and spec/plan.md without implementing code. Produces detailed, scope-controlled T-N tasks for $start-task/$run-tasks, asks the user when spec or plan details are missing or ambiguous, and preserves the repo's spec-first workflow.
---

# Create Tasks

Generate a clear, ordered task queue in `spec/tasks.md` from the current specification and implementation plan.

Use this skill when the user asks to create, regenerate, expand, split, or improve tasks for the current spec system. Do not use it to change product behavior, change sequencing, or implement code.

## Workflow

1. Read `AGENTS.md`, `README.md`, `spec/spec.md`, `spec/plan.md`, and `spec/tasks.md`.
2. Inspect the existing queue:
   - If any task is **Doing**, stop and ask whether to preserve it unchanged before editing the queue.
   - If tasks are **Done**, preserve their IDs and state unless the user explicitly asks for a new queue.
   - If tasks are **Blocked**, preserve the blocker note unless the user explicitly resolves it.
   - Treat the text state after `State:` as authoritative even when an optional checkbox marker follows it.
3. Identify the task source:
   - Use `spec/plan.md` milestones, phases, sequencing, build constraints, done criteria, and out-of-scope items as the primary source for task order.
   - Use `spec/spec.md` behavior, validation, error handling, configuration, runtime constraints, success criteria, and non-goals to define task acceptance details.
   - Use repository files only to understand current implementation state and avoid duplicate tasks; do not infer new behavior from code.
4. Check for missing or ambiguous information before writing:
   - Ask the user if a task cannot be scoped to one implementation session.
   - Ask the user if sequencing between tasks is unclear.
   - Ask the user if acceptance criteria would require inventing behavior not present in `spec/spec.md`.
   - Ask the user if a milestone requires a capability not allowed by `spec/plan.md`.
   - Ask the user if the correct verification command is not discoverable from the repo.
5. Draft or update tasks:
   - Assign sequential T-N IDs after the highest existing T-N.
   - Keep existing T-N IDs stable for already-created tasks unless the user explicitly asks to regenerate them.
   - Set new task state to `State: Todo [ ]`.
   - Keep each task small enough for one `$start-task` invocation.
   - Order tasks so the app can remain runnable after each milestone when possible.
6. Write the updated task queue to `spec/tasks.md`.
7. Report the task IDs created or changed, any questions that were resolved, and any scope assumptions made.

## Task Detail Standard

Each task should give the implementing agent enough context to move quickly while staying inside scope.

Prefer task entries with these fields when the current `tasks.md` format allows it:

```markdown
### T-N — Short imperative title

State: Todo [ ]

Milestone: <milestone or phase from plan.md>

Goal: <one-sentence outcome>

Spec references:
- `spec/spec.md` section(s): <behavior/runtime facts this task must satisfy>
- `spec/plan.md` section(s): <phase/build constraints this task follows>

In scope:
- <specific work allowed>

Out of scope:
- <nearby tempting work that must not be done>

Acceptance checks:
- <observable outcome or testable condition>

Suggested verification:
- `<command>` or `<manual check>` if no command exists yet

Implementation notes:
- <only non-binding hints that speed implementation; no new behavior rules>
```

Use checkbox-style state markers consistently:

- `State: Todo [ ]`
- `State: Doing [~]`
- `State: Blocked [!]`
- `State: Done [x]`

Keep the textual state immediately after `State:` so `$start-task`, `$run-tasks`, and humans can still read the queue reliably.

If the existing `tasks.md` is a compact table and the user did not ask to reformat it, keep the table and put essential detail in the Notes column. If detail would become unreadable in a table, ask before converting the task list to expanded sections.

## Scoping Rules

- Do not add tasks for features outside `spec/spec.md` or `spec/plan.md`.
- Do not turn optional future milestones into immediate Todo tasks unless the plan says they are next or the user explicitly asks.
- Do not add authentication, payments, scraping, maps, mobile apps, multi-tenant SaaS behavior, autonomous agents, production marketplace behavior, AG-UI/CopilotKit, or AWS deployment unless the current plan explicitly allows that work at the selected phase.
- Do not combine unrelated layers into one task unless the plan requires a vertical slice and the combined work is still one-session sized.
- Do not split tasks so finely that `$start-task` would produce meaningless commits.
- Do not include implementation details that force a specific design unless `spec/plan.md` already requires that design.
- Do not duplicate behavior rules from `spec/spec.md`; reference them and summarize only what is needed for the task.

## Question Policy

Ask focused questions before editing when missing information would cause scope drift. Prefer one concise question at a time.

Good questions:

- "Should Milestone 0 include creating the initial Next.js app, or is the app already scaffolded and tasks should start from the current repo state?"
- "Should optional AWS deployment tasks stay out of `Todo` until the core demo is complete?"
- "What command should future agents use as the baseline verification command: `npm test`, `npm run lint`, `npm run typecheck`, or something else?"

Avoid asking questions when the answer is already in `spec/spec.md`, `spec/plan.md`, `AGENTS.md`, or `README.md`.

## Output Rules

- Update only `spec/tasks.md` unless the user explicitly asks to change the skill or supporting docs.
- Do not edit `spec/spec.md` or `spec/plan.md`; if task creation reveals drift or missing behavior, ask the user to use `$change-scope` or `$add-feature`.
- Do not implement code.
- Do not stage or commit changes unless the user explicitly asks.
- Preserve the Decisions table and any existing D-N entries.
- If no tasks can be created safely, leave files unchanged and explain what needs clarification.
