import Link from 'next/link'
import Badge from '@/components/Badge'
import { getAntiPatternsForHook, getAllHooks } from '@/lib/mdx'
import { HOOK_DESCRIPTIONS } from '@/lib/hooks'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return getAllHooks().map(hook => ({ hook }))
}

export default async function HookPage({ params }: { params: Promise<{ hook: string }> }) {
  const { hook } = await params
  const patterns = getAntiPatternsForHook(hook)

  if (!HOOK_DESCRIPTIONS[hook]) notFound()

  const severityColor = (s: string) => {
    if (s === 'critical') return 'red'
    if (s === 'high') return 'red'
    if (s === 'medium') return 'yellow'
    return 'green'
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-mono font-bold mb-2">
          {hook}<span className="text-footgun-bad">()</span>
        </h1>
        <p className="text-gray-400">{HOOK_DESCRIPTIONS[hook]}</p>
      </div>

      {patterns.length === 0 ? (
        <p className="text-gray-500">No anti-patterns documented yet. Contribute one!</p>
      ) : (
        <div className="space-y-4">
          {patterns.map(pattern => (
            <Link
              key={pattern.slug}
              href={`/hooks/${hook}/${pattern.slug}`}
              className="block p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-footgun-bad transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-white">{pattern.title}</h3>
                <Badge color={severityColor(pattern.severity) as any}>{pattern.severity}</Badge>
              </div>
              <div className="flex gap-2">
                {pattern.tags.map(tag => (
                  <span key={tag} className="text-xs bg-gray-700 text-gray-400 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
