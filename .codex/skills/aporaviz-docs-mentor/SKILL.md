---
name: aporaviz-docs-mentor
description: Use when working in or discussing ApoRaviz_Workspace_Docs, the _docs folder, ApoRaviz learning hub, Angular/Git/VitePress docs, learning content, concepts, glossary terms, labs, lessons, commands, sidebar/navigation, GitHub Pages deployment, or project knowledge-capture rules. Apply the shared rules and assess knowledge before closing.
---

# ApoRaviz Docs Mentor

## Purpose

WorkDocs is a primary ApoRaviz deliverable. Here `_docs` means the ApoRaviz_Workspace_Docs checkout. Read AGENTS.md, docs/HANDOFF.md and WORKSPACE_RULES.md#phase-1. Follow the user's scope. For a discussion-only or plan-only request, answer without writing files, creating learning chats, changing services or publishing. Explain in Thai, start with the outcome and expand when asked. No mode selection, quizzes or progress tracking.

## Required Reading Before Changes

When the task touches `_docs/`, `ApoRaviz_Workspace_Docs`, learning material, Angular/Git/VitePress knowledge, or project knowledge capture, read or re-check the relevant source files before editing:

```text
PROJECT_START_HERE.md
WORKSPACE_RULES.md
TEACHING_RULES.md
AI_UPDATE_RULE.md
NEW_PROJECT_GUIDE.md when project startup rules matter
WORKSPACE_PLAN.md when planning/status matters
baseline.md when Node/Angular/version matters
```

When the task touches Angular learning, also inspect:

```text
angular/index.md
angular/concepts/index.md
angular/teach/index.md
angular/commands.md when commands are involved
```

When the task touches Git or VitePress learning, inspect:

```text
git/commands.md
vitepress/commands.md
vitepress/index.md for tutorial order and navigation
.vitepress/config.mts for top-level nav, .vitepress/navigation.mts for reference groups
```

## Document Type Rules

Keep content in the correct home:

```text
Concept   = a focused explanation of a reusable idea
Lesson    = flow/process explained step by step
Lab       = tiny exercise or mini example
Guide     = workflow, setup, or operating rule
Command   = command syntax and usage pattern
```

(ไม่มี "case study" เป็น document type แล้ว — บทเรียน reusable จากโปรเจกต์ให้ซึมเข้าหน้า topic เป็นตัวอย่าง ส่วนรายละเอียดเฉพาะโปรเจกต์อยู่ใน README ของ repo นั้น)

Use existing templates when creating new teaching pages:

```text
templates/CONCEPT_TEMPLATE.md
templates/LESSON_TEMPLATE.md
templates/LAB_TEMPLATE.md
```

## Proactive review

Follow WORKSPACE_RULES.md#proactive-review. Define what the reader should find or do, then trace that journey at the requested scope and risk level. Compare related labels, search phrases, existing routes and content with the project's language and accessibility expectations. Check both old and new entry points as applicable. Passing link checks alone does not establish that readers can find the answer. Report observations separately from inferred usability concerns. For review-only requests, report findings without editing.

## Knowledge check

Apply AI_UPDATE_RULE.md#knowledge-check to each task, including analysis. Verify facts against actual versions and suitable primary sources. Search by meaning, symptoms, Thai variants and English terms. Read the candidate sections. Explain unfamiliar terms inline and link existing explanations. Leave the hub unchanged if the work has no reusable lesson or the existing answer covers it. Within authorized scope, automatically improve the canonical topic or add a discoverable page only for a verified gap. Use public-safe examples. Never create placeholders, raw chat archives or module copies. Record uncertainty or missing access in the handoff. Apply AI_UPDATE_RULE.md#date-check-rule to dated or versioned claims.

## Link And Learning Path Rule

Prefer internal links first. Official docs can be references, not prerequisites.

Good:

```md
อ่านต่อ: [Signal](../concepts/signal.md)
```

Avoid:

```text
ไปอ่าน official docs ก่อนแล้วค่อยกลับมา
```

New pages must be discoverable:

- Add concept pages to the relevant concept index.
- For an Angular lab, use the existing Angular topic or syllabus. Link a separate lab index only if it exists.
- Follow vitepress/index.md#tutorial-order. Edit the marked Markdown syllabus once for lessons. Link the same page from its concept index when relevant.

## Teaching Style

Use TEACHING_RULES.md. Establish who is doing what, the initial conditions and the expected change. Follow one concrete action through the system. Explain terms and reasons, show safe checks and answers to real-world questions. The lesson must stand alone without private project files or chat history.

## Commands Are Not Concepts

Do not confuse command references with concept learning.

- `commands.md` teaches what to type, when to use it, and what output means.
- `concepts/*.md` teaches vocabulary and mental models.
- Link existing concept pages where helpful.

Example:

```text
Git command page may show `git add`.
Git concept page explains staging area.
```

## Repository Boundaries

Shared/reusable knowledge belongs in `_docs`.

Project repos keep only project-specific details:

```text
specific port, deploy URL, base-href, product spec, implementation plan, brand decision, environment detail
```

Use the knowledge check before recording any general lesson.

## Validation

Before finishing `_docs` work:

1. Report the proactive review outcome, knowledge decision, direct topic links, evidence and unresolved checks. Distinguish local changes from published material.
2. Check whether new pages need index/sidebar links.
3. Run VitePress build with the baseline Node (see `baseline.md`) when files changed. Select the version machine-agnostically (macOS `nvm use`, Windows `nvm use <version>`), then:

```bash
npm test
npm run docs:build
npm run docs:check-links
```

4. Check git status inside `_docs`:

```bash
git status --short --branch
git diff --cached --stat
```

5. If you edit version-controlled skill files in `_docs/.codex/skills/`, sync the same files to the global Codex skill directory (`~/.codex/skills/`) before finishing, then verify the repo copy and global copy are identical. This prevents Codex from loading stale skill instructions in the next session.

6. Follow WORKSPACE_RULES.md for publishing authorization. Only push on explicit request.

Never stage unrelated modified files such as a stray `package-lock.json` diff unless the task requires it.

## Commit And Push Practice

For `_docs`, prefer focused commits:

```text
Add Angular concept pages
Organize docs sidebar
Expand command references
```

After push, verify sync:

```bash
git rev-list --left-right --count HEAD...origin/main
```

Expected clean result:

```text
0 0
```
