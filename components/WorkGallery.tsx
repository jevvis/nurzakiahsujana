'use client'

import { useRef, useState } from 'react'
import TypewriterTitle from './TypewriterTitle'
import { useLanguage } from '@/contexts/LanguageContext'

export function InternshipImageStack({
  images,
  title,
  align,
}: {
  images: string[]
  title: string
  align: 'left' | 'right'
}) {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // kartu depan "dibuang" (terlempar + memudar), lalu muncul lagi di belakang tanpa menyapu melintasi kartu lain
  const [leavingIdx, setLeavingIdx] = useState<number | null>(null)
  const [resetIdx, setResetIdx] = useState<number | null>(null)
  const busy = useRef(false)

  const goTo = (target: number) => {
    if (images.length < 2 || busy.current || target === activeIndex) return
    busy.current = true
    const leaving = activeIndex
    setLeavingIdx(leaving)
    setActiveIndex(target)
    window.setTimeout(() => {
      setLeavingIdx(null)
      setResetIdx(leaving) // lompat ke posisi belakang tanpa transisi, masih transparan
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setResetIdx(null) // lalu muncul pelan di belakang
          busy.current = false
        })
      )
    }, 430)
  }
  const handleNext = () => goTo((activeIndex + 1) % images.length)

  const isRight = align === 'right'
  const xSign = isRight ? -1 : 1
  const rotSign = isRight ? -1 : 1

  return (
    <div className="w-full relative pt-7 pb-3 px-3 select-none">
      <div
        className={`relative w-full aspect-video group ${images.length > 1 ? 'cursor-pointer' : ''}`}
        onClick={handleNext}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {images.map((img, idx) => {
          const offset = (idx - activeIndex + images.length) % images.length

          let transformStyle = ''
          let zIndex = 0
          let opacity = 0
          let filter = 'brightness(1)'

          if (offset === 0) {
            transformStyle = 'translate(0px, 0px) rotate(0deg) scale(1)'
            zIndex = 20
            opacity = 1
            filter = 'brightness(1)'
          } else if (offset === 1) {
            const tx = isHovered ? xSign * 18 : xSign * 12
            const ty = isHovered ? -18 : -12
            const rot = isHovered ? rotSign * 4 : rotSign * 2.5
            transformStyle = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(0.97)`
            zIndex = 10
            opacity = 0.88
            filter = isHovered ? 'brightness(0.92)' : 'brightness(0.82)'
          } else if (offset === 2) {
            const tx = isHovered ? xSign * 34 : xSign * 24
            const ty = isHovered ? -34 : -24
            const rot = isHovered ? rotSign * 8 : rotSign * 5
            transformStyle = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(0.94)`
            zIndex = 5
            opacity = 0.72
            filter = isHovered ? 'brightness(0.82)' : 'brightness(0.68)'
          }

          // fase animasi per kartu: dibuang -> lompat ke belakang (tanpa transisi) -> normal
          let transition = 'transform 480ms cubic-bezier(0.25, 1, 0.5, 1), opacity 350ms ease, filter 350ms ease'
          if (idx === leavingIdx) {
            transformStyle = `translate(${-xSign * 150}px, -44px) rotate(${-rotSign * 15}deg) scale(0.9)`
            zIndex = 30
            opacity = 0
            filter = 'brightness(1)'
            transition = 'transform 430ms cubic-bezier(0.3, 0.7, 0.25, 1), opacity 320ms ease-in 70ms, filter 250ms ease'
          } else if (idx === resetIdx) {
            opacity = 0
            transition = 'none'
          }

          return (
            <div
              key={idx}
              className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-[var(--card-border)] bg-[var(--card-bg)] will-change-transform"
              style={{
                transform: transformStyle,
                zIndex,
                opacity,
                filter,
                transition,
              }}
            >
              <img
                src={img}
                alt={`${title} - ${t('ui.photo')} ${idx + 1}`}
                draggable={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          )
        })}

        {/* Floating pill: Click to shuffle next */}
        {images.length > 1 && (
          <div className="absolute top-4 right-4 z-40 pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 dark:bg-black/75 backdrop-blur-md border border-white/20 text-white text-[11px] font-medium shadow-lg">
              <span>{activeIndex + 1} / {images.length}</span>
              <span className="opacity-60">•</span>
              <span className="text-[10px] opacity-80 group-hover:opacity-100 flex items-center gap-1">
                {t('ui.changePhoto')}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        )}

        {/* Dots indicator at bottom */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-4 z-40 flex items-center gap-1.5 pointer-events-auto">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation()
                  goTo(i)
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-6 bg-emerald-500 shadow-md'
                    : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`${t('ui.viewPhoto')} ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Gallery({ prefix, sectionId, imageSets, showCta }: { prefix: string; sectionId: string; imageSets: string[][]; showCta: boolean }) {
  const { t } = useLanguage()

  const internships = imageSets.map((images, i) => ({
    number: `0${i + 1}`,
    role: t(`${prefix}.${i + 1}.role`),
    institution: t(`${prefix}.${i + 1}.inst`),
    location: t(`${prefix}.${i + 1}.loc`),
    period: t(`${prefix}.${i + 1}.period`),
    subtitle: t(`${prefix}.${i + 1}.sub`),
    description: t(`${prefix}.${i + 1}.desc`),
    tags: t(`${prefix}.${i + 1}.tags`).split('|'),
    images,
    align: (i % 2 === 0 ? 'right' : 'left') as 'right' | 'left',
  }))

  return (
    <section id={sectionId} className="relative py-24 px-4 md:px-8 overflow-hidden font-sans">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold font-sans">
              {t(`${prefix}.label`)}
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight font-sans">
              <TypewriterTitle text={t(`${prefix}.title`)} />
            </h2>
            <p className="text-[var(--muted)] text-sm md:text-base max-w-xl font-sans">
              {t(`${prefix}.subtitle`)}
            </p>
          </div>
          {showCta && (
          <a
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--foreground)] text-[var(--background)] text-xs font-semibold tracking-wider hover:opacity-90 transition-opacity shrink-0 w-max font-sans"
          >
            {t(`${prefix}.cta`)}
          </a>
          )}
        </div>

        {/* Alternating Story Cards with Animated Stacked Photos */}
        <div className="flex flex-col gap-16 lg:gap-20">
          {internships.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center ${
                item.align === 'left' ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Text Content */}
              <div className={`w-full ${item.images.length > 0 ? 'lg:w-1/2' : 'lg:w-full max-w-3xl mx-auto'} flex flex-col font-sans`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-sans font-bold px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    {item.number}
                  </span>
                  <span className="text-[11px] tracking-widest text-[var(--muted)] uppercase font-sans font-semibold">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-1 font-sans">
                  {item.institution}
                </h3>
                <h4 className="text-lg md:text-xl font-semibold text-emerald-500 mb-2 font-sans">
                  {item.role}
                </h4>
                <p className="text-xs md:text-sm font-semibold text-[var(--muted)] mb-5 font-sans">
                  {item.subtitle}{item.location && <> • <span className="opacity-75">{item.location}</span></>}
                </p>

                <ul className="text-[var(--muted)] text-sm leading-relaxed mb-6 font-sans flex flex-col gap-2.5">
                  {item.description.split('|').map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium px-3 py-1.5 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--foreground)] opacity-90 font-sans"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stacked Animated Photos (dilewati bila klien tidak mengirim foto untuk tempat magang ini) */}
              {item.images.length > 0 && (
                <div className="w-full lg:w-1/2">
                  <InternshipImageStack
                    images={item.images}
                    title={item.institution}
                    align={item.align}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function WorkGallery() {
  return (
    <Gallery
      prefix="work"
      sectionId="work"
      showCta={false}
      imageSets={[2, 1, 3, 2, 2, 2, 1, 0, 1].map((count, i) => Array.from({ length: count }, (_, m) => `/galeri/work-${i + 1}-${m + 1}.jpg`))}
    />
  )
}
