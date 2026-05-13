import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle, Bot, Sparkles, Upload, X, ImageIcon } from 'lucide-react'
import { CATEGORIES } from '../data/agents'

const INITIAL_FORM = {
  title: '',
  category: '',
  shortDescription: '',
  intro: '',
  howToUse: '',
  tips: '',
  agentUrl: '',
  creatorName: '',
  creatorTeam: '',
  version: 'v1.0',
  updateContent: '',
}

export default function SubmitPage() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [thumbnail, setThumbnail] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM)
  const fileInputRef = useRef(null)

  const handleFileSelect = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setThumbnail({ file, url, name: file.name, size: (file.size / 1024).toFixed(0) })
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFileSelect(e.dataTransfer.files[0])
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(34,197,94,0.12)', border: '2px solid rgba(34,197,94,0.35)' }}
          >
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">등록 요청 완료!</h2>
          <p className="text-slate-400 text-base leading-relaxed mb-8">
            등록 요청이 완료되었습니다.
            <br />
            관리자 승인 후 KPR AI HUB에 배포됩니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/')}
              className="btn-primary px-8 py-3 rounded-xl text-base font-semibold text-white"
            >
              메인으로 돌아가기
            </button>
            <button
              onClick={() => { setSubmitted(false); setForm(INITIAL_FORM) }}
              className="btn-ghost px-8 py-3 rounded-xl text-base font-semibold"
            >
              추가 등록하기
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors mb-8 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        에이전트 목록으로
      </Link>

      {/* Page header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #3B82F6)' }}
          >
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">에이전트 등록 요청</h1>
            <p className="text-sm text-slate-500">직접 만든 AI 에이전트를 KPR AI HUB에 공유하세요</p>
          </div>
        </div>
        <div
          className="flex items-start gap-3 p-4 rounded-2xl"
          style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.18)' }}
        >
          <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
          <p className="text-slate-300 text-sm leading-relaxed">
            내가 만든 AI 에이전트를 KPR AI HUB에 등록해보세요.
            등록된 에이전트는 <span className="text-purple-300 font-medium">관리자 승인 후</span> 활용 페이지에 배포됩니다.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic info section */}
        <SectionHeader>기본 정보</SectionHeader>

        <Field label="에이전트 이름" required>
          <input
            type="text"
            required
            placeholder="예: 보도자료 검토 Agent"
            value={form.title}
            onChange={e => handleChange('title', e.target.value)}
            className="form-input"
          />
        </Field>

        <Field label="카테고리" required>
          <select
            required
            value={form.category}
            onChange={e => handleChange('category', e.target.value)}
            className="form-input"
          >
            <option value="" disabled>카테고리를 선택해주세요</option>
            {CATEGORIES.filter(c => c !== '전체').map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </Field>

        <Field label="한 줄 설명" required>
          <input
            type="text"
            required
            placeholder="에이전트의 핵심 기능을 한 문장으로 설명해주세요."
            value={form.shortDescription}
            onChange={e => handleChange('shortDescription', e.target.value)}
            className="form-input"
          />
        </Field>

        {/* Detail section */}
        <SectionHeader>상세 내용</SectionHeader>

        <Field label="상세 소개">
          <textarea
            rows={4}
            placeholder="에이전트의 기능과 특징을 자세히 설명해주세요."
            value={form.intro}
            onChange={e => handleChange('intro', e.target.value)}
            className="form-input resize-none"
          />
        </Field>

        <Field label="사용 방법">
          <textarea
            rows={4}
            placeholder="단계별 사용 방법을 작성해주세요. (예: 1. 브리프 입력 → 2. 옵션 선택 → ...)"
            value={form.howToUse}
            onChange={e => handleChange('howToUse', e.target.value)}
            className="form-input resize-none"
          />
        </Field>

        <Field label="이런 업무에 활용해보세요">
          <textarea
            rows={3}
            placeholder="어떤 업무 상황에서 특히 유용한지 알려주세요."
            value={form.tips}
            onChange={e => handleChange('tips', e.target.value)}
            className="form-input resize-none"
          />
        </Field>

        <Field label="에이전트 링크 URL" required>
          <input
            type="url"
            required
            placeholder="https://"
            value={form.agentUrl}
            onChange={e => handleChange('agentUrl', e.target.value)}
            className="form-input"
          />
        </Field>

        {/* Creator info */}
        <SectionHeader>제작자 정보</SectionHeader>

        <div className="grid grid-cols-2 gap-4">
          <Field label="제작자 이름" required>
            <input
              type="text"
              required
              placeholder="홍길동"
              value={form.creatorName}
              onChange={e => handleChange('creatorName', e.target.value)}
              className="form-input"
            />
          </Field>
          <Field label="제작자 소속" required>
            <input
              type="text"
              required
              placeholder="전략기획팀"
              value={form.creatorTeam}
              onChange={e => handleChange('creatorTeam', e.target.value)}
              className="form-input"
            />
          </Field>
        </div>

        {/* Version */}
        <SectionHeader>버전 정보</SectionHeader>

        <Field label="버전">
          <input
            type="text"
            placeholder="v1.0"
            value={form.version}
            onChange={e => handleChange('version', e.target.value)}
            className="form-input"
          />
        </Field>

        <Field label="업데이트 내용">
          <textarea
            rows={3}
            placeholder="이번 버전에서 변경된 내용을 작성해주세요."
            value={form.updateContent}
            onChange={e => handleChange('updateContent', e.target.value)}
            className="form-input resize-none"
          />
        </Field>

        {/* Thumbnail upload */}
        <SectionHeader>썸네일 이미지</SectionHeader>

        <Field label="썸네일 업로드">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => handleFileSelect(e.target.files[0])}
          />
          {thumbnail ? (
            <div className="relative rounded-2xl overflow-hidden" style={{ height: '180px' }}>
              <img src={thumbnail.url} alt="썸네일 미리보기" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white"
                  style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.35)' }}
                >
                  <Upload className="w-3.5 h-3.5" /> 교체
                </button>
                <button
                  type="button"
                  onClick={() => setThumbnail(null)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white"
                  style={{ background: 'rgba(239,68,68,0.5)', border: '1px solid rgba(239,68,68,0.5)' }}
                >
                  <X className="w-3.5 h-3.5" /> 삭제
                </button>
              </div>
              <div className="absolute bottom-0 inset-x-0 px-3 py-2"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}>
                <p className="text-xs text-white/80 truncate">{thumbnail.name} · {thumbnail.size}KB</p>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl cursor-pointer transition-all"
              style={{
                height: '160px',
                border: `2px dashed ${dragOver ? '#A78BFA' : 'rgba(255,255,255,0.12)'}`,
                background: dragOver ? 'rgba(139,92,246,0.08)' : 'rgba(255,255,255,0.03)',
              }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(139,92,246,0.12)' }}>
                <ImageIcon className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-300">클릭하거나 이미지를 드래그하세요</p>
                <p className="text-xs text-slate-600 mt-1">JPG, PNG, GIF, WEBP · 최대 10MB</p>
              </div>
            </div>
          )}
        </Field>

        {/* Submit */}
        <div className="pt-4">
          <p className="text-xs text-slate-600 text-center mb-4">관리자 승인 후 배포됩니다.</p>
          <button
            type="submit"
            className="btn-primary w-full py-4 rounded-2xl text-base font-semibold text-white"
          >
            등록 요청하기
          </button>
        </div>
      </form>
    </div>
  )
}

function SectionHeader({ children }) {
  return (
    <div className="pt-3">
      <h2
        className="text-xs font-bold uppercase tracking-widest pb-3"
        style={{ color: '#475569', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        {children}
      </h2>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">
        {label}
        {required && <span className="text-purple-400 ml-1">*</span>}
      </label>
      {children}
    </div>
  )
}
