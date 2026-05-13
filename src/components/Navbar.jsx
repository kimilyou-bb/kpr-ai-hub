import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Plus, LayoutGrid } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav
      style={{
        background: 'rgba(7, 11, 20, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
      }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #3B82F6)' }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight leading-none">
              KPR <span className="gradient-text">AI HUB</span>
            </span>
          </Link>

          {/* Center nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={
                location.pathname === '/'
                  ? { background: 'rgba(139, 92, 246, 0.12)', color: '#A78BFA' }
                  : { color: '#94A3B8' }
              }
            >
              <LayoutGrid className="w-4 h-4" />
              에이전트 탐색
            </Link>
          </div>

          {/* CTA */}
          <Link to="/submit">
            <button className="btn-primary flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">에이전트 등록</span>
              <span className="sm:hidden">등록</span>
            </button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
