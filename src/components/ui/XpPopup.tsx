import { useEffect, useState } from 'react'

interface Props {
  xp:     number
  onDone: () => void
}

export default function XpPopup({ xp, onDone }: Props) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); onDone() }, 2200)
    return () => clearTimeout(t)
  }, [onDone])

  if (!visible) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <div style={{ animation: 'xpFloat 2.2s ease-out forwards' }}>
        <div className="flex flex-col items-center gap-2">
          <div className="text-6xl">⭐</div>
          <div className="bg-brand-violet text-white font-bold text-2xl px-6 py-3 rounded-2xl shadow-lg shadow-brand-violet/40">
            +{xp} XP
          </div>
        </div>
      </div>
      <style>{`
        @keyframes xpFloat {
          0%   { opacity: 0; transform: scale(0.5) translateY(40px);  }
          20%  { opacity: 1; transform: scale(1.1) translateY(0px);   }
          70%  { opacity: 1; transform: scale(1)   translateY(-20px); }
          100% { opacity: 0; transform: scale(0.9) translateY(-60px); }
        }
      `}</style>
    </div>
  )
}