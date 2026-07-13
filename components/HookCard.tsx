import Link from 'next/link'

interface HookCardProps {
  hook: string
  count: number
  description: string
}

export default function HookCard({ hook, count, description }: HookCardProps) {
  return (
    <Link
      href={`/hooks/${hook}`}
      className="block p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-gray-500 hover:bg-gray-800 transition-all group"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-mono font-bold text-white group-hover:text-footgun-bad transition-colors">
          {hook}()
        </h3>
        <span className="text-xs bg-footgun-bad/20 text-footgun-bad px-2 py-1 rounded-full">
          {count} traps
        </span>
      </div>
      <p className="text-gray-400 text-sm">{description}</p>
    </Link>
  )
}
