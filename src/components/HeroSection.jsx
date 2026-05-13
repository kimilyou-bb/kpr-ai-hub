import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Sparkles } from 'lucide-react'

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden" style={{ background: '#070B14' }}>
      {/* Glow orbs */}
      <div className="hero-glow w-[520px] h-[520px] -top-40 -left-40" style={{ background: '#7C3AED' }} />
      <div className="hero-glow w-[420px] h-[420px] -top-20 right-0"   style={{ background: '#3B82F6' }} />
      <div className="hero-glow w-[320px] h-[320px] top-24 left-1/3"   style={{ background: '#06B6D4', opacity: 0.07 }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 lg:pt-28 lg:pb-36">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7"
            style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.32)' }}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">KPR 사내 AI 마켓플레이스</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            KPR <span className="gradient-text">AI HUB</span>
          </h1>

          {/* Subtitle — "사내" 제거 */}
          <p className="text-lg sm:text-xl lg:text-2xl text-slate-300 mb-4 font-medium leading-relaxed">
            직원들이 직접 만든 AI 에이전트를 탐색하고,
            <br className="hidden sm:block" />
            업무에 바로 활용해보세요.
          </p>

          {/* Description — 줄바꿈 추가 */}
          <p className="text-sm sm:text-base text-slate-500 mb-10 max-w-lg mx-auto leading-relaxed">
            기획, 제작, 분석, 조사, 관리 업무를 더 빠르게 만드는
            <br />
            KPR의 사내 AI 에이전트 마켓플레이스입니다.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/submit" className="w-full sm:w-auto">
              <button className="btn-primary flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-base font-semibold text-white w-full">
                에이전트 등록 요청하기
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <button className="btn-ghost flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-base font-semibold w-full sm:w-auto">
              에이전트 만드는 방법
              <Bot className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
