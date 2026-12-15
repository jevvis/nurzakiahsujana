'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import cfg from '@/lib/print.json'

/**
 * Versi PDF (halaman /cetak). Berkas PDF dibuat dari halaman ini dengan `npm run pdf`,
 * lalu diunduh lewat tombol "PDF" di header. Situs utama tidak memuat komponen ini.
 * 9 halaman A4 lanskap: gelap, hijau, dan terang bergantian; huruf Oswald raksasa; motif gelombang.
 * Teks dari kamus yang sama dengan situs; nama, kontak, angka, dan jumlah foto dari lib/print.json.
 */
const INK = '#4a2f37'
const PAPER = '#fcf7f6'
const EM = '#cf8296'
const EMB = '#e39fb0'
const EMD = '#b0647a'
const EMX = '#5f3844'
const G = '#b0647a'
const MUTED = '#5c5c5c'
const OSW = 'var(--font-oswald), Impact, sans-serif'
const GREEN_BG = `linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`

const TOTAL = 9
const PH = '209.6mm' // tinggi halaman

const list = (n: number) => Array.from({ length: n }, (_, k) => k + 1)
const parts = (s: string) => s.split('|').map((x) => x.trim()).filter(Boolean)
const dash = (s: string) => s.replace(/\s—\s/g, ' – ')

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

type Tone = 'paper' | 'dark' | 'green'

function Page({ n, tone, foot, children }: { n: number; tone: Tone; foot?: string; children: ReactNode }) {
  const bg = tone === 'paper' ? PAPER : tone === 'dark' ? INK : GREEN_BG
  const waves = tone === 'paper' ? { c: INK, o: 0.06 } : tone === 'dark' ? { c: EM, o: 0.16 } : { c: '#edbac7', o: 0.14 }
  const footer = foot ?? (tone === 'paper' ? MUTED : tone === 'dark' ? '#8a8a8a' : '#edbac7')
  return (
    <section className="pd-page" style={{ background: bg, color: tone === 'paper' ? INK : '#fff' }}>
      <div className="pd-body">
        <Waves c={waves.c} o={waves.o} />
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>{cfg.namaLengkap.toUpperCase()}</span>
        <span>{String(n).padStart(2, '0')} / {TOTAL}</span>
      </footer>
    </section>
  )
}

const Bleed = ({ x, w, children, style }: { x: string; w: string; children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: '-13mm', width: w, height: PH, overflow: 'hidden', ...style }}>{children}</div>
)

// judul raksasa ala hero situs: SVG supaya gradien memudar tercetak bersih dan lebarnya pas
function Giant({ text, id, em, fade = 0.92 }: { text: string; id: string; em: number; fade?: number }) {
  const W = 1000
  const cap = em * 0.76
  const H = Math.round(cap + em * 0.1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }} role="presentation">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={EMB} />
          <stop offset="0.38" stopColor={EMB} />
          <stop offset={fade} stopColor={EMB} stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y={cap + em * 0.04} textLength={W} lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`} style={{ fontFamily: OSW, fontWeight: 700, fontSize: em }}>{text}</text>
    </svg>
  )
}

const Outline = ({ children, size, color = '#fff', style }: { children: ReactNode; size: string; color?: string; style?: CSSProperties }) => (
  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: size, lineHeight: 1, color: 'transparent', WebkitTextStroke: `0.35mm ${color}`, ...style }}>{children}</span>
)

const Photo = ({ src, w, h, pos = 'center', fit = 'cover', style }: { src: string; w: string; h: string; pos?: string; fit?: 'cover' | 'contain'; style?: CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w, height: h, objectFit: fit, objectPosition: pos, display: 'block', flex: 'none', ...style }} />
)

const Label = ({ children, c = G }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)

const Title = ({ children, size = '28pt' }: { children: ReactNode; size?: string }) => (
  <h2 style={{ fontFamily: OSW, fontSize: size, fontWeight: 700, lineHeight: 1.04, textTransform: 'uppercase', marginTop: 3 }}>{children}</h2>
)

// kepala halaman: label + judul di kiri, keterangan di kanan
function Head({ label, title, sub, tone }: { label: string; title: string; sub?: string; tone: Tone }) {
  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '10mm' }}>
      <div>
        <Label c={tone === 'paper' ? G : EMB}>{label}</Label>
        <Title>{title}</Title>
      </div>
      {sub ? <p style={{ fontSize: '9pt', lineHeight: 1.5, maxWidth: '105mm', textAlign: 'right', color: tone === 'paper' ? '#444' : '#fbeaee', marginBottom: 2 }}>{sub}</p> : null}
    </div>
  )
}

// poin deskripsi; awalan "Bidang:" ditebalkan
function Bullets({ text, size, color }: { text: string; size: string; color: string }) {
  return (
    <ul style={{ marginTop: 6, paddingLeft: 11, fontSize: size, lineHeight: 1.46, listStyle: 'square', color }}>
      {parts(text).map((p) => {
        const cut = p.indexOf(': ')
        const lead = cut > 0 && cut < 40 ? p.slice(0, cut + 1) : ''
        return (
          <li key={p} style={{ marginBottom: 3 }}>
            {lead ? <b>{lead}</b> : null}{lead ? p.slice(lead.length) : p}
          </li>
        )
      })}
    </ul>
  )
}

export default function PrintDocument() {
  const { t } = useLanguage()
  const gpa = (i: number) => t(`education.${i}.gpa`).split('/')[0].trim()

  return (
    <div className="print-doc">
      {/* 1. Sampul */}
      <Page n={1} tone="dark">
        <div style={{ position: 'absolute', left: '50%', bottom: '-30mm', width: '170mm', height: '170mm', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(207,130,150,.62) 0%, rgba(207,130,150,.18) 48%, rgba(207,130,150,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <p style={{ position: 'absolute', top: 0, left: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: EMB }}>{t('hero.based1')} · {t('hero.based2')}</p>
          <p style={{ position: 'absolute', top: 0, right: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: '#bdbdbd' }}>{cfg.tahun}</p>
          <div style={{ position: 'absolute', top: '9mm', left: 0, right: 0 }}><Giant text="PORTFOLIO" id="gpf" em={222} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: '3mm', transform: 'translateX(-50%)', height: '142mm', width: 'auto' }} />
          <div style={{ position: 'absolute', left: 0, bottom: '9mm', width: '88mm' }}>
            <p style={{ fontSize: '11pt', color: '#bdbdbd' }}>{t('hero.hey')}</p>
            <p style={{ fontFamily: OSW, fontSize: '31pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 2 }}>{cfg.namaBaris.map((b) => <span key={b} style={{ display: 'block' }}>{b}</span>)}</p>
            <p style={{ fontFamily: OSW, fontSize: '14pt', letterSpacing: '0.08em', fontWeight: 600, color: EMB, marginTop: 4 }}>{cfg.gelar}</p>
            <p style={{ fontSize: '9.4pt', lineHeight: 1.5, marginTop: 8, maxWidth: '80mm', color: '#e5e5e5' }}>{t('hero.tagline')}</p>
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: '9mm', width: '80mm', textAlign: 'right' }}>
            <p style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 600, lineHeight: 1.1, textTransform: 'uppercase', color: EMB }}>{t('hero.role1')}</p>
            <p style={{ fontSize: '9.4pt', color: '#e5e5e5', marginTop: 5 }}>{t('hero.role2')}</p>
            <p style={{ fontSize: '8.6pt', color: '#a3a3a3', marginTop: 9, lineHeight: 1.6 }}>{t('hero.badge.major')}<br />{t('hero.badge.medal')}<br />{t('hero.badge.event')}</p>
          </div>
        </div>
      </Page>

      {/* 2. Tentang */}
      <Page n={2} tone="paper" foot={INK}>
        <Bleed x="-14mm" w="126mm" style={{ background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 100%)` }}>
          <svg viewBox="0 0 400 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }} fill="none" stroke="#fff"><path d="M-20 120C120 60 180 220 420 150" strokeWidth="2" /><path d="M-20 300C120 240 180 400 420 330" strokeWidth="2" /><path d="M-20 480C120 420 180 580 420 510" strokeWidth="2" /></svg>
        </Bleed>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '98mm 1fr', gap: '22mm', height: '100%' }}>
          <div style={{ color: '#fff' }}>
            <Label c={INK}>{t('about.label')}</Label>
            <Title size="30pt">{t('about.title')}</Title>
            <p style={{ fontSize: '10.4pt', lineHeight: 1.66, marginTop: 14, textAlign: 'justify', color: '#f0fdf4' }}>{t('about.bio1')}</p>
            <p style={{ fontSize: '12.5pt', fontStyle: 'italic', lineHeight: 1.45, marginTop: 14, padding: '3mm 0 0', borderTop: '1px solid rgba(255,255,255,.55)' }}>{t('about.quote')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
              {Object.entries(cfg.angka).map(([k, v]) => (
                <div key={k} style={{ background: INK, color: '#fff', borderRadius: '5mm', padding: '5mm 6mm' }}>
                  <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: EMB }}>{v}</p>
                  <p style={{ fontSize: 7.4, letterSpacing: '0.12em', fontWeight: 800, marginTop: 6 }}>{t(`metric.${k}`)}</p>
                  <p style={{ fontSize: '8pt', color: '#a3a3a3', marginTop: 2, lineHeight: 1.35 }}>{t(`metric.${k}.sub`)}</p>
                </div>
              ))}
            </div>
            <div>
              <Label>{t('trait.card.label')}</Label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '7mm', rowGap: '4mm', marginTop: 6 }}>
                {list(4).map((i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '8mm 1fr', gap: '2mm' }}>
                    <span style={{ width: '8mm', height: '8mm', borderRadius: '50%', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '11pt', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>
                    <div>
                      <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.1 }}>{t(`trait.${i}.title`)}</p>
                      <p style={{ fontSize: '8.4pt', lineHeight: 1.45, color: '#333', marginTop: 2 }}>{t(`trait.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: INK, color: '#fff', borderRadius: 99, padding: '3mm 6mm', display: 'flex', gap: '5mm', alignItems: 'center' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, width: '20mm' }}>{t('about.current.label')}</p>
              {list(3).map((i) => <p key={i} style={{ fontSize: '8.4pt', lineHeight: 1.3, flex: 1 }}><b>{t(`about.current.${i}.title`)}</b></p>)}
            </div>
          </div>
        </div>
      </Page>

      {/* 3. Pendidikan: foto utuh, tidak ditutup teks */}
      <Page n={3} tone="dark">
        <div style={{ position: 'relative' }}>
          <Head tone="dark" label={t('education.label')} title={t('education.title')} />
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cfg.pendidikan}, 1fr)`, gap: '12mm', marginTop: '6mm' }}>
            {list(cfg.pendidikan).map((i) => (
              <div key={i}>
                <div style={{ display: 'flex', gap: '8mm', alignItems: 'flex-end' }}>
                  <div style={{ position: 'relative', flex: 'none' }}>
                    <div style={{ position: 'absolute', left: '3mm', top: '3mm', right: '-3mm', bottom: '-3mm', background: EM, borderRadius: '5mm' }} />
                    <Photo src={`/galeri/edu-${i}-1.jpg`} w="75mm" h="100mm" style={{ position: 'relative', borderRadius: '5mm' }} />
                  </div>
                  <div style={{ paddingBottom: '1mm' }}>
                    <div style={{ width: '27mm', height: '27mm', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-8deg)' }}>
                      <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '19pt', lineHeight: 1 }}>{gpa(i)}</span>
                      <span style={{ fontSize: 6, letterSpacing: '0.14em', fontWeight: 800, marginTop: 2 }}>{t('education.gpa.label')}</span>
                    </div>
                    <div style={{ marginTop: '9mm' }}>
                      {t(`education.${i}.period`).split(' — ').map((y, k) => (
                        <Outline key={y} size="46pt" color={k === 0 ? EMB : '#fff'} style={{ display: 'block' }}>{y}</Outline>
                      ))}
                    </div>
                  </div>
                </div>
                <h3 style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 700, lineHeight: 1.05, textTransform: 'uppercase', marginTop: '8mm' }}>{t(`education.${i}.program`)}</h3>
                <p style={{ fontSize: '9.4pt', fontWeight: 700, color: EMB, marginTop: 3 }}>{t(`education.${i}.institution`)}</p>
                <p style={{ fontSize: '8.8pt', lineHeight: 1.5, marginTop: 5, color: '#e5e5e5' }}>{t(`education.${i}.desc`)}</p>
                <Bullets text={list(4).map((h) => t(`education.${i}.h${h}`)).join('|')} size="8.4pt" color="#d4d4d4" />
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* 4–6. Praktik klinis, tiga per halaman */}
      {[0, 1, 2].map((hal) => (
      <Page key={hal} n={4 + hal} tone="paper">
        <div style={{ position: 'relative' }}>
          <Head tone="paper" label={t('work.label')} title={t('work.title')} sub={t('work.subtitle')} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8mm', marginTop: '7mm' }}>
            {cfg.praktik.slice(hal * 3, hal * 3 + 3).map((photos, k) => {
              const i = hal * 3 + k + 1
              return (
                <div key={i}>
                  <div style={{ position: 'relative', display: 'flex', gap: '3mm' }}>
                    {photos === 0 ? (
                      <div style={{ width: '100%', height: '58mm', borderRadius: '4mm', background: GREEN_BG, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '23pt', color: '#fff', textTransform: 'uppercase', textAlign: 'center', padding: '0 6mm', lineHeight: 1.15 }}>{t(`work.${i}.sub`)}</span>
                      </div>
                    ) : null}
                    {photos === 1 ? <Photo src={`/galeri/work-${i}-1.jpg`} w="100%" h="58mm" style={{ borderRadius: '4mm' }} /> : null}
                    {photos === 2 ? (
                      <div style={{ width: '100%', display: 'grid', gridTemplateRows: '28mm 28mm', gap: '2mm' }}>
                        {[1, 2].map((m) => <Photo key={m} src={`/galeri/work-${i}-${m}.jpg`} w="100%" h="28mm" style={{ borderRadius: '3mm' }} />)}
                      </div>
                    ) : null}
                    {photos >= 3 ? (
                      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '34mm 22mm', gap: '2mm' }}>
                        <Photo src={`/galeri/work-${i}-1.jpg`} w="100%" h="34mm" style={{ borderRadius: '3mm', gridColumn: '1 / -1' }} />
                        {[2, 3].map((m) => <Photo key={m} src={`/galeri/work-${i}-${m}.jpg`} w="100%" h="22mm" style={{ borderRadius: '3mm' }} />)}
                      </div>
                    ) : null}
                    <span style={{ position: 'absolute', left: '3mm', top: '3mm', background: INK, color: '#fff', fontFamily: OSW, fontWeight: 600, fontSize: '12pt', padding: '0.8mm 3.6mm', borderRadius: 99 }}>{String(i).padStart(2, '0')}</span>
                  </div>
                  <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 600, color: G, marginTop: 10 }}>{dash(t(`work.${i}.period`))}</p>
                  <h3 style={{ fontFamily: OSW, fontSize: '16pt', fontWeight: 700, lineHeight: 1.1, textTransform: 'uppercase', marginTop: 3 }}>{t(`work.${i}.inst`)}</h3>
                  <p style={{ fontSize: '8.6pt', fontWeight: 700, color: MUTED, marginTop: 3, lineHeight: 1.35 }}>{t(`work.${i}.sub`)}</p>
                  <Bullets text={t(`work.${i}.desc`)} size="9.3pt" color="#222" />
                  <p style={{ fontSize: '7.8pt', fontWeight: 700, color: G, marginTop: 5, lineHeight: 1.5 }}>{parts(t(`work.${i}.tags`)).join('  ·  ')}</p>
                </div>
              )
            })}
          </div>
        </div>
      </Page>
      ))}

      {/* 7. Sertifikat */}
      <Page n={7} tone="paper">
        <div style={{ position: 'relative' }}>
          <Head tone="paper" label={t('awards.label')} title={t('awards.title')} sub={t('awards.sub')} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6mm 9mm', marginTop: '8mm' }}>
            {list(cfg.sertifikat).map((i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '4mm', borderLeft: `2mm solid ${EM}`, padding: '5mm 6mm' }}>
                {cfg.sertifikatBergambar.includes(i) ? <Photo src={`/galeri/cert-${i}.jpg`} w="30mm" h="21mm" fit="contain" style={{ float: 'right', marginLeft: '4mm', background: '#fff' }} /> : null}
                <p style={{ fontSize: 7, letterSpacing: '0.18em', fontWeight: 800, color: G }}>{t(`award.${i}.cat`)} · {t(`award.${i}.year`)}</p>
                <h3 style={{ fontFamily: OSW, fontSize: '13pt', fontWeight: 700, lineHeight: 1.18, textTransform: 'uppercase', marginTop: 4 }}>{t(`award.${i}.title`)}</h3>
                <p style={{ fontSize: '8.6pt', fontWeight: 700, color: MUTED, marginTop: 3 }}>{t(`award.${i}.issuer`)}</p>
              </div>
            ))}
            <figure style={{ display: 'flex', gap: '5mm', alignItems: 'center' }}>
              <Photo src="/galeri/pelatihan.jpg" w="44mm" h="33mm" style={{ borderRadius: '4mm' }} />
              <figcaption style={{ fontSize: '9pt', fontWeight: 700, color: G }}>{t('awards.photo')}</figcaption>
            </figure>
          </div>
        </div>
      </Page>

      {/* 8. Kemampuan & bidang praktik */}
      <Page n={8} tone="paper">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '122mm 1fr', gap: '12mm', height: '100%' }}>
          <div style={{ background: INK, color: '#fff', borderRadius: '6mm', padding: '9mm' }}>
            <Label c={EMB}>{t('skills.label')}</Label>
            <Title>{t('skills.title')}</Title>
            <p style={{ fontSize: '12.5pt', lineHeight: 1.5, marginTop: 10, fontWeight: 600, color: '#fcf7f6' }}>{t('skills.desc')}</p>
            {list(2).map((i) => (
              <div key={i} style={{ marginTop: '13mm' }}>
                <p style={{ fontSize: 8.2, letterSpacing: '0.18em', fontWeight: 800, color: EMB }}>{t(`skills.card${i}.tag`)}</p>
                <p style={{ fontSize: '10.4pt', lineHeight: 1.5, marginTop: 6, color: '#bdbdbd' }}>{t(`skills.card${i}.desc`)}</p>
                <p style={{ fontSize: '11.6pt', lineHeight: 1.9, marginTop: 8, fontWeight: 700 }}>
                  {parts(t(`skills.card${i}.tags`)).map((s, k) => <span key={s}>{k ? <span style={{ color: EM }}>  /  </span> : null}{s}</span>)}
                </p>
              </div>
            ))}
          </div>
          <div>
            <Label>{t('personal.soft.label')}</Label>
            <Title size="24pt">{t('personal.soft.title')}</Title>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6mm 7mm', marginTop: '6mm' }}>
              {list(cfg.kemampuanPersonal).map((i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <Outline size="28pt" color={EM} style={{ position: 'absolute', right: 0, top: '-2mm' }}>{String(i).padStart(2, '0')}</Outline>
                  <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.2, maxWidth: '46mm', minHeight: '11mm' }}>{t(`personal.soft.${i}.t`)}</p>
                  <p style={{ fontSize: '8.6pt', lineHeight: 1.46, color: '#333', borderTop: `2px solid ${EM}`, paddingTop: 3 }}>{t(`personal.soft.${i}.d`)}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '8mm', background: EM, color: INK, borderRadius: '5mm', padding: '5mm 7mm' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800 }}>{t('personal.hard.label')}</p>
              {list(cfg.bidangPraktik).map((i) => (
                <div key={i} style={{ marginTop: 6 }}>
                  <p style={{ fontFamily: OSW, fontSize: '12.5pt', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.15 }}>{t(`personal.sw.${i}.n`)}</p>
                  <p style={{ fontSize: '8.2pt', fontWeight: 600, marginTop: 1 }}>{t(`personal.sw.${i}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* 9. Kontak */}
      <Page n={9} tone="dark">
        <div style={{ position: 'absolute', right: '-10mm', bottom: '-34mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(207,130,150,.6) 0%, rgba(207,130,150,.16) 50%, rgba(207,130,150,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <Label c={EMB}>{t('contact.label')}</Label>
          <div style={{ width: '236mm', marginTop: 6 }}><Giant text={t('contact.title').toUpperCase()} id="gct" em={165} fade={1} /></div>
          <p style={{ fontSize: '11.5pt', lineHeight: 1.5, marginTop: 10, maxWidth: '128mm', fontWeight: 700 }}>{t('contact.tagline')}</p>
          <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 6, maxWidth: '128mm', color: '#cfcfcf' }}>{t('contact.subtitle')}</p>
          <div style={{ marginTop: '9mm', width: '132mm', display: 'grid', gap: '3mm' }}>
            {[
              ['EMAIL', cfg.email],
              ['WHATSAPP', cfg.telepon],
              ['LINKEDIN', cfg.linkedin],
              [t('contact.location'), t('contact.location.v')],
            ].filter(([, v]) => v).map(([k, v], idx) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '28mm 1fr', alignItems: 'center', border: `1px solid ${EM}`, borderRadius: 99, padding: '2.6mm 6mm', background: idx === 0 ? EM : 'rgba(255,255,255,.04)', color: idx === 0 ? INK : '#fff' }}>
                <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{k}</p>
                <a href={k === 'EMAIL' ? `mailto:${cfg.email}` : k === 'WHATSAPP' ? `https://wa.me/${cfg.telepon.replace(/\D/g, '')}` : k === 'LINKEDIN' ? `https://www.${cfg.linkedin}` : undefined} style={{ fontSize: '12pt', fontWeight: 700, color: 'inherit', textDecoration: 'none' }}>{v}</a>
              </div>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', right: '14mm', bottom: 0, height: '138mm', width: 'auto' }} />
        </div>
      </Page>
    </div>
  )
}
