import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { compile } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'

export interface AntiPattern {
  slug: string
  title: string
  hook: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  tags: string[]
  content: string
}

const CONTENT_DIR = path.join(process.cwd(), 'content')

export function getAntiPattern(hook: string, slug: string): AntiPattern | null {
  const filePath = path.join(CONTENT_DIR, hook, `${slug}.mdx`)

  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  return {
    slug,
    title: data.title,
    hook,
    severity: data.severity || 'medium',
    tags: data.tags || [],
    content,
  }
}

export async function compileMdx(source: string) {
  const compiled = await compile(source, {
    outputFormat: 'function-body',
    development: false,
  })
  const { Fragment, jsx, jsxs } = runtime
  const fn = new Function(String(compiled))
  const result = await fn({ Fragment, jsx, jsxs }) as { default: React.ComponentType<any> }
  return result.default
}

export function getAntiPatternsForHook(hook: string): AntiPattern[] {
  const hookDir = path.join(CONTENT_DIR, hook)

  if (!fs.existsSync(hookDir)) return []

  const files = fs.readdirSync(hookDir).filter(f => f.endsWith('.mdx'))

  return files.map(file => {
    const slug = file.replace('.mdx', '')
    return getAntiPattern(hook, slug)!
  }).filter(Boolean)
}

export function getAllHooks(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return fs.readdirSync(CONTENT_DIR).filter(f =>
    fs.statSync(path.join(CONTENT_DIR, f)).isDirectory()
  )
}

export function getAllAntiPatterns(): AntiPattern[] {
  const hooks = getAllHooks()
  return hooks.flatMap(hook => getAntiPatternsForHook(hook))
}
