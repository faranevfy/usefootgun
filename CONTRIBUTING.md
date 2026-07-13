# Contributing to useFootgun

Thanks for helping developers avoid React hook traps!

## How to Add an Anti-Pattern

### 1. Fork & Clone

```bash
git clone https://github.com/yourusername/usefootgun.git
cd usefootgun
npm install
```

### 2. Create Your Content File

Add a new `.mdx` file in `content/<hook>/`:

```
content/
  useEffect/
    your-anti-pattern.mdx   <-- add here
  useState/
    ...
```

### 3. Use the Template

Copy this into your file:

```mdx
---
title: "Your Anti-Pattern Title"
hook: useEffect
severity: high
tags: [tag1, tag2]
---

## The Anti-Pattern

<CodeBlock
  bad
  title="Descriptive title"
  code={`// broken code here`}
/>

## Why It Breaks

Explain what goes wrong and why.

## The Fix

<CodeBlock
  good
  title="Descriptive title"
  code={`// fixed code here`}
/>

## Key Takeaway

One-line summary of the lesson.
```

### 4. Preview Locally

```bash
npm run dev
```

Visit `http://localhost:3000` and navigate to your anti-pattern.

### 5. Submit a PR

```bash
git checkout -b add-useeffect-your-pattern
git add .
git commit -m "add: your anti-pattern title"
git push origin add-useeffect-your-pattern
```

## Content Guidelines

- **Keep it focused**: One anti-pattern per file
- **Show, don't tell**: Code examples > paragraphs
- **Both sides**: Always show the broken code AND the fix
- **Real-world**: Use realistic examples, not `foo`/`bar`
- **Explain WHY**: Don't just say "this is bad" — explain the mechanism

## Severity Levels

| Level | When to Use |
|-------|-------------|
| `critical` | Silent bugs, data loss, security issues |
| `high` | Broken behavior, confusing errors |
| `medium` | Performance issues, subtle gotchas |
| `low` | Code style, minor inefficiencies |

## Adding a New Hook

If the hook doesn't exist yet:

1. Create `content/<hookName>/` directory
2. Add the hook description in `lib/hooks.ts`
3. Add at least one anti-pattern

## MDX Components

### CodeBlock

```tsx
<CodeBlock
  bad          // red border, "Anti-Pattern" label
  good         // green border, "Fixed" label
  title="..."  // optional title bar
  code={`...`}
  language="tsx" // default: tsx
/>
```

### Badge

```tsx
<Badge color="red">critical</Badge>
<Badge color="yellow">medium</Badge>
<Badge color="green">low</Badge>
```

## Questions?

Open an issue or start a discussion!
