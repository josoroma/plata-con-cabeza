---
name: check-conventions
description: Run formatting, lint, type and test checks for the book app and fix what they report by moving code to where the conventions say it belongs.
when_to_use: Before finishing any change to the app, when lint or type errors appear, or when asked to check or enforce the project conventions.
argument-hint: '[path]'
---

# Check conventions

Scope: `$ARGUMENTS` (default: the whole app).

## Run

```bash
npm run format
```

```bash
npm run check
```

`check` runs Prettier in check mode, ESLint with the local `conventions` plugin, `tsc --noEmit` and Vitest.

## Fix by moving code, not by silencing

Never add `eslint-disable`, `@ts-ignore`, `@ts-expect-error` or `any` to pass. Each `conventions/*` error names where the code should go:

| Error                                                                                        | Fix                                                                                                   |
| -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `conventions/component-shape`: state, handler, calculation or inline function in a component | Move it to a hook in the nearest `hooks/` folder and return bound handlers and ready-to-render values |
| `component-shape`: inline props type                                                         | Declare `<Name>Props` in the route's `types.ts` (or `lib/<area>/types.ts` for the shared kit)         |
| `component-shape`: more than one component in a file                                         | One file per component; name each file after its export                                               |
| `component-shape`: hook not imported from `hooks/`                                           | Wrap the library hook in a `use-*.ts` file                                                            |
| `conventions/hook-shape`: helper beside the hook                                             | Move the helper to `utils.ts`                                                                         |
| `conventions/module-shape` in `constants.ts`: function or lower-case export                  | Functions go to `utils.ts`; constants are `UPPER_SNAKE`                                               |
| `module-shape` in `utils.ts`: `function` declaration or non-function export                  | Use `export const name = (...) => ...`; data goes to `constants.ts`                                   |
| `module-shape` in `types.ts`: runtime export                                                 | Types only; values go to `constants.ts`                                                               |
| `module-shape` in `schema.ts` / `actions.ts` / `atoms.ts`                                    | Follow the naming in `.claude/rules/architecture.md`                                                  |
| `conventions/default-exports`                                                                | Named export; only Next special files export default, as a named const                                |
| `conventions/relative-imports`                                                               | Use the `@/` alias                                                                                    |
| `conventions/file-names`                                                                     | kebab-case; in `app/**` only Next files and the six module files outside `components/` and `hooks/`   |

Type errors after moving code usually mean a function is being passed from a server component to a client one. Pass data and a `ValueFormat` name instead.

## Things lint cannot see

Review these by reading the diff:

- Types used by three or more routes belong in `lib/`; fewer than that, they stay with the route.
- `'use client'` only on files that need it.
- No `Math.random()`, `Date.now()` or `new Date()` in render paths.
- Numbers formatted through `lib/format`, colours through theme tokens.
- `QUIZ` never imported into a client file.
- Real-world figures cited (`.claude/rules/sources.md`).

If a convention blocks something reasonable, stop and say so. Changing `eslint/conventions.mjs` is a decision for the user, not a fix.
