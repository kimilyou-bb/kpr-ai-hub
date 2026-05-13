import { useState, useMemo } from 'react'
import HeroSection from '../components/HeroSection'
import SearchFilter from '../components/SearchFilter'
import AgentCard from '../components/AgentCard'
import AgentModal from '../components/AgentModal'
import { agents } from '../data/agents'
import { Bot, Sparkles } from 'lucide-react'

const newThisMonth = agents.filter(a => a.badge === 'NEW').length

const STATS = [
  { icon: Bot,      label: '등록 에이전트',    getValue: (n) => `${n}개`              },
  { icon: Sparkles, label: '이번 달 신규 등록', getValue: ()  => `${newThisMonth}개`  },
]

export default function HomePage() {
  const [search, setSearch]       = useState('')
  const [category, setCategory]   = useState('전체')
  const [sort, setSort]           = useState('popular')
  const [selectedAgent, setSelectedAgent] = useState(null)

  const filtered = useMemo(() => {
    let result = [...agents]
    if (category !== '전체') result = result.filter(a => a.category === category)
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.creatorName.toLowerCase().includes(q) ||
        a.creatorTeam.toLowerCase().includes(q)
      )
    }
    if (sort === 'popular') result.sort((a, b) => b.likes - a.likes)
    else if (sort === 'latest') result.sort((a, b) => b.id - a.id)
    else if (sort === 'updated') {
      result.sort((a, b) => {
        const toDate = s => new Date(s.replace(/\./g, '-'))
        return toDate(b.updatedAt) - toDate(a.updatedAt)
      })
    }
    return result
  }, [search, category, sort])

  return (
    <>
      {/* ── Dark hero ─────────────────────────────────── */}
      <HeroSection />

      {/* ── White section ─────────────────────────────── */}
      <div style={{ background: '#F4F6FB', minHeight: '60vh' }}>
        {/* Floating stats card — overlaps the dark hero */}
        <div className="max-w-3xl mx-auto px-4" style={{ marginTop: '-56px', position: 'relative', zIndex: 10 }}>
          <div
            className="rounded-2xl px-6 py-5"
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(139,92,246,0.15)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.14), 0 0 0 1px rgba(139,92,246,0.08)',
            }}
          >
            <div className="grid grid-cols-2 divide-x" style={{ divideColor: '#F1F5F9' }}>
              {STATS.map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1 px-4"
                  style={{ borderRight: i < STATS.length - 1 ? '1px solid #F1F5F9' : 'none' }}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg,#EDE9FE,#DBEAFE)' }}
                    >
                      <stat.icon className="w-3.5 h-3.5 text-purple-600" />
                    </div>
                    <span className="text-xl font-black" style={{ color: '#0F172A' }}>
                      {stat.getValue(agents.length)}
                    </span>
                  </div>
                  <span className="text-xs font-medium" style={{ color: '#94A3B8' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div id="agents-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <SearchFilter
            search={search}     onSearch={setSearch}
            category={category} onCategory={setCategory}
            sort={sort}         onSort={setSort}
          />

          {/* Result count */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm" style={{ color: '#94A3B8' }}>
              총 <span className="font-semibold" style={{ color: '#334155' }}>{filtered.length}</span>개의 에이전트
            </span>
            {(search || category !== '전체') && (
              <button
                onClick={() => { setSearch(''); setCategory('전체') }}
                className="text-xs font-medium px-2.5 py-1 rounded-full transition-all"
                style={{ background: '#EDE9FE', color: '#7C3AED' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#DDD6FE')}
                onMouseLeave={e => (e.currentTarget.style.background = '#EDE9FE')}
              >
                필터 초기화
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((agent, i) => (
                <div key={agent.id} className="fade-in-up" style={{ animationDelay: `${i * 0.04}s` }}>
                  <AgentCard agent={agent} onClick={setSelectedAgent} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg font-medium mb-2" style={{ color: '#475569' }}>검색 결과가 없습니다</p>
              <p className="text-sm" style={{ color: '#94A3B8' }}>다른 키워드나 카테고리로 검색해보세요</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedAgent && (
        <AgentModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
      )}
    </>
  )
}
