import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react'
import { CATEGORIES, SORT_OPTIONS } from '../data/agents'

export default function SearchFilter({ search, onSearch, category, onCategory, sort, onSort }) {
  return (
    <div className="mb-8">
      {/* Search bar */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none" style={{ color: '#94A3B8' }} />
        <input
          type="text"
          placeholder="에이전트 이름, 용도, 제작자를 검색해보세요."
          value={search}
          onChange={e => onSearch(e.target.value)}
          className="w-full pl-12 pr-10 py-4 text-base outline-none transition-all"
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '16px',
            color: '#0F172A',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = '#A78BFA'
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(167,139,250,0.15)'
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = '#E2E8F0'
            e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)'
          }}
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm transition-colors"
            style={{ color: '#94A3B8' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#475569')}
            onMouseLeave={e => (e.currentTarget.style.color = '#94A3B8')}
          >
            ✕
          </button>
        )}
      </div>

      {/* ── Mobile: 드롭다운 2개 나란히 ── */}
      <div className="flex gap-2 sm:hidden">
        <div className="relative flex-1">
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: '#94A3B8' }} />
          <select
            value={category}
            onChange={e => onCategory(e.target.value)}
            className="w-full appearance-none pl-4 pr-9 py-3 text-sm font-medium rounded-2xl outline-none cursor-pointer"
            style={{
              background: category !== '전체'
                ? 'linear-gradient(135deg,#7C3AED,#3B82F6)'
                : '#FFFFFF',
              color: category !== '전체' ? '#FFFFFF' : '#475569',
              border: category !== '전체' ? 'none' : '1.5px solid #E2E8F0',
              boxShadow: category !== '전체' ? '0 4px 14px rgba(124,58,237,0.3)' : 'none',
            }}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="relative flex-shrink-0">
          <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: '#94A3B8' }} />
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: '#94A3B8' }} />
          <select
            value={sort}
            onChange={e => onSort(e.target.value)}
            className="appearance-none pl-9 pr-8 py-3 text-sm rounded-2xl outline-none cursor-pointer"
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              color: '#475569',
            }}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Desktop: 스크롤 필 + 정렬 ── */}
      <div className="hidden sm:flex items-center gap-3">
        <div
          className="flex-1 flex gap-2 overflow-x-auto"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            paddingLeft: '2px',
            paddingRight: '2px',
          }}
        >
          {CATEGORIES.map(cat => {
            const active = category === cat
            return (
              <button
                key={cat}
                onClick={() => onCategory(cat)}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  background: active ? 'linear-gradient(135deg, #7C3AED, #3B82F6)' : '#FFFFFF',
                  color:      active ? '#FFFFFF' : '#64748B',
                  border:     active ? 'none' : '1.5px solid #E2E8F0',
                  boxShadow:  active ? '0 4px 14px rgba(124,58,237,0.3)' : 'none',
                  fontWeight: active ? '600' : '500',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl flex-shrink-0"
          style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0' }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: '#94A3B8' }} />
          <select
            value={sort}
            onChange={e => onSort(e.target.value)}
            className="text-sm outline-none cursor-pointer bg-transparent"
            style={{ color: '#475569' }}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
