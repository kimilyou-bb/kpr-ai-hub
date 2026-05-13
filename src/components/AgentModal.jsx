import { useState, useEffect } from 'react'
import { X, Heart, Zap, Play, ExternalLink } from 'lucide-react'
import { GRADIENT_THEMES } from '../data/agents'

const BADGE_CONFIG = {
  HOT:     { bg: 'rgba(239,68,68,0.10)',  color: '#DC2626', border: 'rgba(239,68,68,0.22)',  text: '🔥 HOT' },
  NEW:     { bg: 'rgba(34,197,94,0.10)',  color: '#16A34A', border: 'rgba(34,197,94,0.22)',  text: '✨ NEW' },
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

export default function AgentModal({ agent, onClose }) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(agent.likes)

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const badge    = agent.badge ? BADGE_CONFIG[agent.badge] : null
  const cat      = CATEGORY_COLORS[agent.category] || CATEGORY_COLORS['기타 업무']

  const handleLike = e => {
    e.stopPropagation()
    setLiked(prev => {
      setLikeCount(c => prev ? c - 1 : c + 1)
      return !prev
    })
  }

  const handleRun = () => {
    alert(`"${agent.title}" 에이전트를 실행합니다.\n\n(데모 버전: 실제 배포 시 에이전트 링크로 이동합니다.)`)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(15,23,42,0.72)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 32px 72px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.1)',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close btn */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all z-10"
          style={{ background: 'rgba(15,23,42,0.08)' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(15,23,42,0.15)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(15,23,42,0.08)')}
        >
          <X className="w-4 h-4" style={{ color: '#475569' }} />
        </button>

        {/* Scrollable white body */}
        <div className="overflow-y-auto flex-1 px-6 pb-6 pt-6">
          {/* Header */}
          <div className="mb-5">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.border}` }}>
                {agent.category}
              </span>
              {badge && (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ background: badge.bg, color: badge.color, border: `1px solid ${badge.border}` }}>
                  {badge.text}
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>{agent.title}</h2>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#7C3AED,#3B82F6)' }}>
                {agent.creatorName.charAt(0)}
              </div>
              <span className="text-sm font-semibold" style={{ color: '#334155' }}>{agent.creatorName}</span>
              <span style={{ color: '#CBD5E1' }}>·</span>
              <span className="text-sm" style={{ color: '#94A3B8' }}>{agent.creatorTeam}</span>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-2 p-4 rounded-2xl mb-6"
            style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
            <button
              onClick={handleLike}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm font-medium flex-shrink-0"
              style={{
                background: liked ? 'rgba(219,39,119,0.08)' : '#FFFFFF',
                border: liked ? '1px solid rgba(219,39,119,0.3)' : '1px solid #E2E8F0',
                color: liked ? '#DB2777' : '#64748B',
              }}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
              {likeCount.toLocaleString()}
            </button>
            <div className="flex items-center gap-2 text-sm flex-shrink-0" style={{ color: '#64748B' }}>
              <Zap className="w-4 h-4 text-blue-500" />
              <span>{agent.uses.toLocaleString()} 사용</span>
            </div>
            <div className="ml-auto flex items-center gap-2 flex-shrink-0">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg"
                style={{ background: '#EDE9FE', color: '#7C3AED' }}>
                {agent.version}
              </span>
              <span className="text-xs whitespace-nowrap" style={{ color: '#94A3B8' }}>{agent.updatedAt}</span>
            </div>
          </div>

          {/* Intro */}
          <LightSection title="에이전트 소개">
            <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{agent.intro}</p>
          </LightSection>

          {/* How to use */}
          <LightSection title="사용 방법">
            <div className="rounded-2xl p-4 space-y-1.5"
              style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
              {agent.howToUse.split('\n').map((step, i) => (
                <p key={i} className="text-sm leading-relaxed" style={{ color: '#475569' }}>{step}</p>
              ))}
            </div>
          </LightSection>

          {/* Tips */}
          <LightSection title="💡 이런 업무에 활용해보세요">
            <div className="rounded-2xl p-4"
              style={{ background: '#F5F3FF', border: '1px solid #DDD6FE' }}>
              <p className="text-sm leading-relaxed" style={{ color: '#5B21B6' }}>{agent.tips}</p>
            </div>
          </LightSection>

          {/* Update logs */}
          <LightSection title="업데이트 로그">
            <div className="space-y-1">
              {agent.updateLogs.map((log, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center pt-1.5">
                    <div className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: i === 0 ? '#7C3AED' : '#CBD5E1' }} />
                    {i < agent.updateLogs.length - 1 && (
                      <div className="w-px flex-1 mt-1.5" style={{ background: '#E2E8F0' }} />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold"
                        style={{ color: i === 0 ? '#7C3AED' : '#94A3B8' }}>
                        {log.version}
                      </span>
                      <span style={{ color: '#CBD5E1' }}>·</span>
                      <span className="text-xs" style={{ color: '#94A3B8' }}>{log.date}</span>
                    </div>
                    <ul className="space-y-0.5">
                      {log.changes.map((change, j) => (
                        <li key={j} className="text-xs flex items-start gap-1.5" style={{ color: '#64748B' }}>
                          <span style={{ color: '#CBD5E1' }}>–</span>
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </LightSection>

          {/* Agent URL */}
          <div className="flex items-center gap-3 p-3 rounded-xl mb-5"
            style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
            <ExternalLink className="w-4 h-4 flex-shrink-0" style={{ color: '#94A3B8' }} />
            <span className="text-xs truncate" style={{ color: '#94A3B8' }}>{agent.agentUrl}</span>
          </div>

          {/* Run button */}
          <button
            onClick={handleRun}
            className="btn-primary w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl text-base font-semibold text-white"
          >
            <Play className="w-5 h-5 fill-current" />
            에이전트 실행하기
          </button>
        </div>
      </div>
    </div>
  )
}

function LightSection({ title, children }) {
  return (
    <div className="mb-5">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#94A3B8' }}>
        {title}
      </h3>
      {children}
    </div>
  )
}
