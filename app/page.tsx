import HookCard from '@/components/HookCard'
import { getAllAntiPatterns } from '@/lib/mdx'
import { HOOK_DESCRIPTIONS } from '@/lib/hooks'

export default function Home() {
  const allPatterns = getAllAntiPatterns()
  const hookCounts = allPatterns.reduce((acc, p) => {
    acc[p.hook] = (acc[p.hook] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const hooks = Object.keys(HOOK_DESCRIPTIONS)

  return (
    <div>
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4">
          Learn React hooks <span className="text-footgun-bad">the hard way</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl">
          A community-driven reference of React hook anti-patterns.
          See what breaks, why it breaks, and how to fix it.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Hooks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hooks.map(hook => (
            <HookCard
              key={hook}
              hook={hook}
              count={hookCounts[hook] || 0}
              description={HOOK_DESCRIPTIONS[hook]}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
