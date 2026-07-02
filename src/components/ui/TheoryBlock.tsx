import type { TheoryBlock as TBlock } from '../../lib/lessons'

export default function TheoryBlock({ block }: { block: TBlock }) {
  if (block.type === 'text') {
    return (
      <p className="text-white/70 text-sm leading-relaxed">{block.content}</p>
    )
  }

  if (block.type === 'code') {
    return (
      <div className="bg-[#1a1830] border border-white/10 rounded-xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60"   />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"/>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <span className="text-white/20 text-xs ml-1">{block.language ?? 'code'}</span>
        </div>
        <pre className="p-4 text-sm text-white/80 font-mono overflow-x-auto leading-relaxed">
          <code>{block.content}</code>
        </pre>
      </div>
    )
  }

  if (block.type === 'tip') {
    return (
      <div className="flex gap-3 bg-brand-mint/10 border border-brand-mint/20 rounded-xl p-4">
        <span className="text-lg flex-shrink-0">💡</span>
        <p className="text-sm text-brand-mint/90 leading-relaxed">{block.content}</p>
      </div>
    )
  }

  if (block.type === 'warning') {
    return (
      <div className="flex gap-3 bg-brand-amber/10 border border-brand-amber/20 rounded-xl p-4">
        <span className="text-lg flex-shrink-0">⚠️</span>
        <p className="text-sm text-brand-amber/90 leading-relaxed">{block.content}</p>
      </div>
    )
  }

  return null
}