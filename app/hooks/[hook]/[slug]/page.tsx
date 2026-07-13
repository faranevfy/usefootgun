import { notFound } from 'next/navigation'
import Badge from '@/components/Badge'
import MDXComponents from '@/components/MDXComponents'
import { getAntiPattern, getAntiPatternsForHook, getAllHooks, compileMdx } from '@/lib/mdx'

export function generateStaticParams() {
  const hooks = getAllHooks()
  return hooks.flatMap(hook =>
    getAntiPatternsForHook(hook).map(pattern => ({
      hook,
      slug: pattern.slug,
    }))
  )
}

export default async function AntiPatternPage({ params }: { params: Promise<{ hook: string; slug: string }> }) {
  const { hook, slug } = await params
  const pattern = getAntiPattern(hook, slug)

  if (!pattern) notFound()

  const severityColor = (s: string) => {
    if (s === 'critical') return 'red'
    if (s === 'high') return 'red'
    if (s === 'medium') return 'yellow'
    return 'green'
  }

  const MDXContent = await compileMdx(pattern.content)

  return (
    <article className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge color={severityColor(pattern.severity) as any}>
            {pattern.severity}
          </Badge>
          <span className="text-gray-500 text-sm font-mono">{pattern.hook}()</span>
        </div>
        <h1 className="text-3xl font-bold mb-4">{pattern.title}</h1>
        <div className="flex gap-2">
          {pattern.tags.map(tag => (
            <span key={tag} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="prose prose-invert prose-gray max-w-none">
        <MDXContent components={MDXComponents} />
      </div>
    </article>
  )
}
