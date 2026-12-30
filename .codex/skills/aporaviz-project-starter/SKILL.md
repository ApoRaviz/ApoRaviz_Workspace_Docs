---
name: aporaviz-project-starter
description: Use when the user wants to create, scaffold, initialize, rename, plan, continue, maintain, refactor, document, or set up any ApoRaviz_* project/repository/app, or when a request mentions a project name starting with ApoRaviz_, an existing/new workspace project, repo startup, project docs, implementation plan, product spec, Angular project setup, Tailwind setup, GitHub Pages demo, reusable learning capture, or project-specific Codex skill. Check each project entry point and assess knowledge before finishing.
---

# ApoRaviz Project Starter

## Purpose

Use this skill to start, continue, or organize any repo whose name begins with `ApoRaviz_`. Treat these projects as children of the `ApoRaviz` workspace. Do not treat app work as isolated code work; keep project purpose, docs, and reusable-learning boundaries visible.

Core rule:

```text
ApoRaviz_Workspace_Docs = learning hub and source of truth
ApoRaviz_* project repo = app/product implementation plus project-specific docs
```

## Shared agreement for current and future projects

Apply `WORKSPACE_RULES.md#phase-1`, `WORKSPACE_RULES.md#proactive-review` and `AI_UPDATE_RULE.md#knowledge-check` from ApoRaviz_Workspace_Docs (the hub, abbreviated as _docs below). Start with the project AGENTS.md and docs/HANDOFF.md if available. Locate the hub beside the checkout or from the project's verified references. If unavailable, preserve local rules and report what is unverified. Never claim a remote copy matches local unpublished work.

For every existing or new ApoRaviz_* project, check the local AGENTS.md for the links required by `WORKSPACE_RULES.md#rule-check`, the project AI's duty to review the result and assess reusable knowledge before closing, and the local safety and acceptance rules. Preserve project-specific constraints. If a hook is missing, repair it when authorized or flag it in the summary. Use the same agreement for design, development, analysis and support. For discussion-only, plan-only or no-edit requests, write nothing. No new learning chats, Pages, quizzes or progress tracking. Answer in Thai with an overview first. Respect the scope of each phase and wait for explicit publication authority.

## Required Reading

Before creating a new `ApoRaviz_*` project, read from `_docs` / `ApoRaviz_Workspace_Docs`:

```text
PROJECT_START_HERE.md
NEW_PROJECT_GUIDE.md
WORKSPACE_RULES.md
AI_UPDATE_RULE.md
WORKSPACE_PLAN.md
```

If the project is Angular/frontend, also read:

```text
angular/index.md
angular/commands.md
angular/teach/angular-22-baseline.md
angular/teach/tailwind-css-v4.md
```

If the task may create teaching material, also read:

```text
TEACHING_RULES.md
```

When continuing an existing `ApoRaviz_*` project, at minimum inspect the project-local docs/skill plus the relevant `_docs` files:

```text
project AGENTS.md, README.md and docs/HANDOFF.md
project .codex/skills/*/SKILL.md if present
_docs/WORKSPACE_RULES.md
_docs/AI_UPDATE_RULE.md
_docs/TEACHING_RULES.md when reusable learning appears
```

## Startup Workflow

For a new `ApoRaviz_*` project, do this in order:

1. Confirm or infer the project name, user, problem, first usable flow and acceptance criteria.
2. Check `_docs/NEW_PROJECT_GUIDE.md` and `_docs/baseline.md` for the current baseline.
3. Decide what belongs in the project repo vs `_docs`.
4. Scaffold the repo/app only after the purpose and docs shape are clear.
5. Follow NEW_PROJECT_GUIDE.md and templates/project-bootstrap/index.md. Put HANDOFF.template.md in docs/HANDOFF.md. Use CLAUDE.md to reference AGENTS.md when applicable. Include .nvmrc for Node projects. Fill placeholders and check the README link to the handoff.
6. Run build/test when possible.
7. Verify the shared rule and validation links in the actual AGENTS.md, apply the proactive review and knowledge check below, and report what was verified.

## Default Project Docs

Use NEW_PROJECT_GUIDE.md for required files. Keep additional documents tied to project needs.

```text
AGENTS.md                = working agreement
docs/HANDOFF.md          = evidence and next checks
README.md                = required (what it does, how to run, status)
progress.md              = optional
docs/product-spec.md     = optional, when scope grows
docs/implementation-plan.md = optional, when there are multi-step plans
docs/commands.md         = optional, for repo-specific commands
docs/design-direction.md = optional, for UI apps
docs/architecture.md     = optional, when architecture is nontrivial
```

Project docs should store project-specific details:

```text
port, deploy URL, base-href, output folder, product requirement, UI decision, environment detail, repo-specific command
```

Evaluate reusable knowledge for `_docs` using the knowledge check below. Examples include

```text
Angular concept, Git concept, VitePress concept, Tailwind pattern, command pattern, reusable workflow, teaching lab, lesson, glossary term
```

## Default Frontend Stack

For frontend projects in this workspace, default to:

```text
Angular latest stable
Node = per _docs/baseline.md
TypeScript strict
Tailwind CSS latest stable
Standalone components
Angular Router
Angular signals
SSR/prerender when appropriate for public/demo apps
npm package manager
```

Use exact versions from `_docs/baseline.md` and command patterns from `_docs/angular/commands.md`. Do not rely on stale remembered versions.

## Angular Project Creation

When scaffolding an Angular app, prefer the workspace pattern:

```bash
# เลือก Node version ก่อน (machine-agnostic): macOS `nvm use`, Windows `nvm use <version>`
npx -y @angular/cli@<current-baseline> new ApoRaviz_ProjectName --routing --style css --ssr --skip-git --package-manager npm
```

อย่า hardcode path เต็มของ Node (เช่น `/Users/.../v24.16.0/bin`) เพราะ PC กับ Mac path ต่างกัน — ใช้ `.nvmrc` + `nvm use` เป็นความจริงเดียว

Then verify:

```bash
npm run build
npm test -- --watch=false
```

If exact Angular version may have changed, verify from `_docs/angular/commands.md` or official Angular docs before generating.

## Proactive review

Use WORKSPACE_RULES.md#proactive-review before delivery. Agree on or infer an observable success criterion up front. At the requested scope and risk level, check the real user or caller outcome, affected existing behavior and a plausible false success. Use project-specific rules. For reviews without changes, stay read-only. Distinguish unmet criteria, checks that lack evidence, optional improvements and owner decisions. Recheck authorized fixes and preserve owner acceptance gates.

## Knowledge check

The AI handling the task owns the decision before every close, including analysis. Follow AI_UPDATE_RULE.md#knowledge-check. If there is no reusable lesson, leave the hub unchanged. Otherwise compare the question, context, version and outcome with existing answers. Link a complete answer. Within permitted scope, automatically improve the original or add a new topic only for verified public-safe gaps. Keep project evidence and private details local. Use TEACHING_RULES.md and check dates. If WorkDocs changes, follow `docs/HANDOFF.md#ตรวจเมื่อแก้ไข` from the WorkDocs root and verify the affected pages. Return links, distinguish local and published status and state pending access or evidence.

## Project-Specific Skill

Create or update a project-specific skill only when the project has rules Codex must remember across chats, such as domain rules, file ownership, product constraints, tone/design rules, business rules, or repeated workflows.

Possible location:

```text
.codex/skills/<project-name>/SKILL.md
```

Only create this when it adds real value. Do not create a skill just because a project exists.

Do not duplicate global workspace rules in every project skill. Project skills should contain only project-specific rules and should point back to this global rule for reusable learning capture.

Good reasons to create a project skill:

```text
Portfolio tone/design/section ownership
Rules for earning and redeeming loyalty rewards at a point of sale
custom deploy workflow that repeats often
strict file ownership or architecture rule
```

Weak reasons:

```text
project exists
project uses Angular
project should update _docs when reusable learning appears
```

## Git And Push Practice

Follow WORKSPACE_RULES.md for publishing authorization. For a new repo, when asked to commit, review each path first.

```bash
git init
git status --short --branch
git add AGENTS.md README.md docs/HANDOFF.md
# Include CLAUDE.md and .nvmrc if present and reviewed.
git commit -m "Initialize project docs"
```

Do not commit unrelated changes. If `_docs` also changed, treat it as a separate repo and separate commit.

## Completion Checklist

Before saying project setup is done:

- Project purpose and first usable flow are written down.
- Required docs exist or the user explicitly postponed them.
- Project-specific stack rules are preserved. For new work, verify the baseline and any justified exceptions.
- Build/test ran or the reason is stated.
- Report the project entry point, proactive review outcome, knowledge decision and any missing evidence.
- New command terms link to concept pages when appropriate.
- Git status is checked.
- Any push requested by the user is completed and sync verified.
