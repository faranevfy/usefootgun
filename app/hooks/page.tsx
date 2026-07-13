import HookCard from '@/components/HookCard'
import { getAllAntiPatterns } from '@/lib/mdx'
import { HOOK_DESCRIPTIONS } from '@/lib/hooks'

export default function HooksPage() {
  const allPatterns = getAllAntiPatterns()
  const hookCounts = allPatterns.reduce((acc, p) => {
    acc[p.hook] = (acc[p.hook] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">All Hooks</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.keys(HOOK_DESCRIPTIONS).map(hook => (
          <HookCard
            key={hook}
            hook={hook}
            count={hookCounts[hook] || 0}
            description={HOOK_DESCRIPTIONS[hook]}
          />
        ))}
      </div>
    </div>
  )
}
