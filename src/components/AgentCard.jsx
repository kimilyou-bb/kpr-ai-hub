import { Heart, Zap } from 'lucide-react'
import { GRADIENT_THEMES } from '../data/agents'
import ThumbnailSVG from './ThumbnailSVG'

const BADGE_CONFIG = {
  HOT:     { bg: 'rgba(239,68,68,0.12)',  color: '#EF4444', border: 'rgba(239,68,68,0.25)',  text: '🔥 HOT' },
  NEW:     { bg: 'rgba(34,197,94,0.12)',  color: '#16A34A', border: 'rgba(34,197,94,0.25)',  text: '✨ NEW' },
  UPDATED: { bg: 'rgba(37,99,235,0.10)',  color: '#2563EB', border: 'rgba(37,99,235,0.22)',  text: '🔄 UPDATED' },
}

const CATEGORY_COLORS = {
  '기획 업무': { bg: 'rgba(124,58,237,0.10)', color: '#7C3AED', border: 'rgba(124,58,237,0.2)' },
  '제작 업무': { bg: 'rgba(219,39,119,0.10)', color: '#DB2777', border: 'rgba(219,39,119,0.2)' },
  '분석 업무': { bg: 'rgba(8,145,178,0.10)',  color: '#0891B2', border: 'rgba(8,145,178,0.2)'  },
  '조사 업무': { bg: 'rgba(37,99,235,0.10)',  color: '#2563EB', border: 'rgba(37,99,235,0.2)'  },
  '관리 업무': { bg: 'rgba(217,119,6,0.10)',  color: '#D97706', border: 'rgba(217,119,6,0.2)'  },
  '기타 업무': { bg: 'rgba(100,116,139,0.1)', color: '#64748B', border: 'rgba(100,116,139,0.2)'},
}

export default function AgentCard({ agent, onClick }) {
  const gradient = GRADIENT_THEMES[agent.thumbnailTheme] || GRADIENT_THEMES['purple-blue']
  const badge = agent.badge ? BADGE_CONFIG[agent.badge] : null
  const cat = CATEGORY_COLORS[agent.category] || CATEGORY_COLORS['기타 업무']

  return (
    <div
      onClick={() => onClick(agent)}
      className="cursor-pointer group rounded-2xl overflow-hidden"
      style={{
        background: '#FFFFFF',
        border: '1px solid #E8EDF5',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        transition: 'all 0.28s cubic-bezier(0.4,0,0.2,1)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.borderColor = '#C4B5FD'
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.10), 0 0 30px rgba(124,58,237,0.10)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.borderColor = '#E8EDF5'
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'
      }}
    >
      {/* Thumbnail — gradient bg + SVG mockup */}
      <div className="relative overflow-hidden" style={{ height: '170px', background: gradient }}>
        {/* SVG mockup */}
        <div className="absolute inset-0 flex items-center justify-center px-2 pt-2">
          <ThumbnailSVG type={agent.thumbnailType} />
        </div>

        {/* Subtle top vignette so badges are readable */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, transparent 40%)'
        }} />

        {/* Badge */}
        {badge && (
          <div className="absolute top-3 right-3">
            <span
              className="px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-sm"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.35)' }}
            >
              {badge.text}
            </span>
          </div>
        )}
      </div>

      {/* Card body — white */}
      <div className="p-5">
        {/* Category + title */}
        <div className="mb-3">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2"
            style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.border}` }}
          >
            {agent.category}
          </span>
          <h3
            className="font-bold text-[15px] leading-snug group-hover:text-purple-600 transition-colors line-clamp-1"
            style={{ color: '#0F172A' }}
          >
            {agent.title}
          </h3>
        </div>

        <p className="text-sm leading-relaxed line-clamp-2 mb-4" style={{ color: '#64748B', minHeight: '2.625rem' }}>
          {agent.description}
        </p>

        {/* Creator */}
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: gradient }}
          >
            {agent.creatorName.charAt(0)}
          </div>
          <div className="min-w-0">
            <span className="text-sm font-semibold" style={{ color: '#334155' }}>{agent.creatorName}</span>
            <span className="text-xs ml-1.5" style={{ color: '#94A3B8' }}>· {agent.creatorTeam}</span>
          </div>
        </div>

        {/* Stats footer */}
        <div
          className="flex items-center justify-between pt-3.5"
          style={{ borderTop: '1px solid #F1F5F9' }}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" style={{ color: '#94A3B8' }}>
              <Heart className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">{agent.likes.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5" style={{ color: '#94A3B8' }}>
              <Zap className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">{agent.uses.toLocaleString()}</span>
            </div>
          </div>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded"
            style={{ background: '#F8FAFC', color: '#94A3B8', border: '1px solid #E2E8F0' }}
          >
            {agent.version}
          </span>
        </div>
      </div>
    </div>
  )
}
