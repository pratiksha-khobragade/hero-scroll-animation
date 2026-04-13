'use client'

import { useEffect, useRef } from 'react'
import styles from './HeroSection.module.css'

const STATS = [
  { value: '58%', label: 'Increase in pick up point use' },
  { value: '23%', label: 'Decreased in customer phone calls' },
  { value: '27%', label: 'Increase in delivery efficiency' },
  { value: '40%', label: 'Decreased operational overhead' },
]

const HEADLINE = 'W E L C O M E   I T Z F I Z Z'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const carRef = useRef(null)
  const lettersRef = useRef([])
  const statsRef = useRef([])
  const overlayRef = useRef(null)
  const taglineRef = useRef(null)

  useEffect(() => {
    let gsap, ScrollTrigger, ctx

    const init = async () => {
      const gsapModule = await import('gsap')
      const STModule = await import('gsap/ScrollTrigger')
      gsap = gsapModule.gsap
      ScrollTrigger = STModule.ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        /* ── 1. ENTRANCE ANIMATION ── */
        // Stagger headline letters from below
        gsap.fromTo(
          lettersRef.current,
          { yPercent: 120, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.03,
            delay: 0.2,
          }
        )

        // Car entrance: slides in from right + fade
        gsap.fromTo(
          carRef.current,
          { xPercent: 60, opacity: 0, scale: 0.85 },
          {
            xPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: 'expo.out',
            delay: 0.5,
          }
        )

        // Stats stagger in from bottom
        gsap.fromTo(
          statsRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.12,
            delay: 0.8,
          }
        )

        // Tagline
        gsap.fromTo(
          taglineRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 1.2 }
        )

        /* ── 2. SCROLL-DRIVEN CAR ANIMATION ── */
        // The car moves horizontally as user scrolls down through hero
        gsap.to(carRef.current, {
          xPercent: -55,
          scale: 0.78,
          rotate: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,   // smooth lag (seconds) for fluid feel
          },
        })

        // Headline fades and blurs slightly on scroll
        gsap.to(lettersRef.current, {
          opacity: 0,
          y: -60,
          stagger: { amount: 0.3, from: 'center' },
          ease: 'power2.in',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '30% top',
            end: '70% top',
            scrub: true,
          },
        })

        // Stats move up and out
        gsap.to(statsRef.current, {
          y: -80,
          opacity: 0,
          stagger: 0.08,
          ease: 'power2.in',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '40% top',
            end: '75% top',
            scrub: true,
          },
        })

        // Dark overlay deepens on scroll (cinematic)
        gsap.to(overlayRef.current, {
          opacity: 0.6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        /* ── 3. CAR SUBTLE HOVER PARALLAX (mouse) ── */
        const section = sectionRef.current
        const car = carRef.current
        let ticking = false

        const onMouseMove = (e) => {
          if (ticking) return
          ticking = true
          requestAnimationFrame(() => {
            const rect = section.getBoundingClientRect()
            const cx = (e.clientX - rect.left) / rect.width - 0.5
            const cy = (e.clientY - rect.top) / rect.height - 0.5
            gsap.to(car, {
              rotateY: cx * 6,
              rotateX: -cy * 4,
              duration: 0.6,
              ease: 'power2.out',
              overwrite: 'auto',
            })
            ticking = false
          })
        }

        const onMouseLeave = () => {
          gsap.to(car, {
            rotateY: 0,
            rotateX: 0,
            duration: 1,
            ease: 'elastic.out(1, 0.6)',
          })
        }

        section.addEventListener('mousemove', onMouseMove, { passive: true })
        section.addEventListener('mouseleave', onMouseLeave)

        return () => {
          section.removeEventListener('mousemove', onMouseMove)
          section.removeEventListener('mouseleave', onMouseLeave)
        }
      }, sectionRef)
    }

    init()

    return () => {
      ctx && ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className={styles.hero} aria-label="Hero section">

      {/* Noise grain overlay */}
      <div className={styles.grain} aria-hidden="true" />

      {/* Scroll-darkening overlay */}
      <div ref={overlayRef} className={styles.scrollOverlay} aria-hidden="true" />

      {/* Grid lines background */}
      <div className={styles.grid} aria-hidden="true" />

      {/* ── HEADLINE ── */}
      <div className={styles.headlineWrap} aria-label="Welcome ITZFIZZ">
        {HEADLINE.split('').map((char, i) => (
          <span
            key={i}
            ref={(el) => { lettersRef.current[i] = el }}
            className={styles.letter}
            aria-hidden="true"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>

      {/* ── CAR IMAGE ── */}
      <div className={styles.carWrap}>
        <div
          ref={carRef}
          className={styles.carInner}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* SVG car placeholder — top-view McLaren silhouette */}
          <CarSVG />
          {/* Reflection */}
          <div className={styles.carReflection} aria-hidden="true" />
        </div>
      </div>

      {/* ── STATS ── */}
      <div className={styles.statsGrid}>
        {STATS.map((stat, i) => (
          <div
            key={i}
            ref={(el) => { statsRef.current[i] = el }}
            className={styles.statItem}
          >
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>

      {/* ── TAGLINE ── */}
      <p ref={taglineRef} className={styles.tagline}>
        Performance Reimagined
      </p>

      {/* ── SCROLL CUE ── */}
      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>scroll</span>
      </div>

    </section>
  )
}

/* Inline top-view car SVG so no external image needed */
function CarSVG() {
  return (
    <svg
      viewBox="0 0 520 240"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.carSvg}
      aria-label="Top view car illustration"
    >
      {/* Shadow */}
      <ellipse cx="260" cy="230" rx="190" ry="14" fill="rgba(0,0,0,0.55)" />

      {/* Body */}
      <path
        d="M80 120 Q90 60 160 46 L260 40 L360 46 Q430 60 440 120 Q430 180 360 194 L260 200 L160 194 Q90 180 80 120Z"
        fill="#1c1c1c"
        stroke="#3a3a3a"
        strokeWidth="1.5"
      />

      {/* Hood highlight */}
      <path
        d="M160 46 Q210 38 260 37 Q310 38 360 46 L380 90 Q330 80 260 78 Q190 80 140 90Z"
        fill="#252525"
        stroke="none"
      />

      {/* Roof glass */}
      <path
        d="M185 100 Q220 90 260 88 Q300 90 335 100 L330 148 Q295 158 260 160 Q225 158 190 148Z"
        fill="#0d1a2e"
        stroke="#1e3a5f"
        strokeWidth="1"
      />

      {/* Roof highlight */}
      <path
        d="M200 105 Q240 98 280 99 L275 110 Q240 107 205 108Z"
        fill="rgba(255,255,255,0.06)"
      />

      {/* Center ridge */}
      <path
        d="M260 40 L260 200"
        stroke="#2a2a2a"
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {/* Front splitter */}
      <rect x="200" y="38" width="120" height="6" rx="3" fill="#e8ff47" opacity="0.9" />

      {/* Rear diffuser */}
      <rect x="200" y="196" width="120" height="6" rx="3" fill="#e8ff47" opacity="0.7" />

      {/* Headlights L */}
      <path d="M145 62 Q158 55 175 56 L178 70 Q163 68 148 72Z" fill="#e8ff47" opacity="0.85" />
      {/* Headlights R */}
      <path d="M375 62 Q362 55 345 56 L342 70 Q357 68 372 72Z" fill="#e8ff47" opacity="0.85" />

      {/* Taillights L */}
      <path d="M148 168 Q162 172 178 170 L175 184 Q158 185 146 178Z" fill="#ff3c3c" opacity="0.8" />
      {/* Taillights R */}
      <path d="M372 168 Q358 172 342 170 L345 184 Q362 185 374 178Z" fill="#ff3c3c" opacity="0.8" />

      {/* Wheels FL */}
      <ellipse cx="138" cy="82" rx="22" ry="14" fill="#111" stroke="#444" strokeWidth="1.5" />
      <ellipse cx="138" cy="82" rx="13" ry="8" fill="#1a1a1a" stroke="#555" strokeWidth="1" />
      <ellipse cx="138" cy="82" rx="5" ry="3" fill="#666" />
      {/* Wheels FR */}
      <ellipse cx="382" cy="82" rx="22" ry="14" fill="#111" stroke="#444" strokeWidth="1.5" />
      <ellipse cx="382" cy="82" rx="13" ry="8" fill="#1a1a1a" stroke="#555" strokeWidth="1" />
      <ellipse cx="382" cy="82" rx="5" ry="3" fill="#666" />
      {/* Wheels RL */}
      <ellipse cx="138" cy="158" rx="22" ry="14" fill="#111" stroke="#444" strokeWidth="1.5" />
      <ellipse cx="138" cy="158" rx="13" ry="8" fill="#1a1a1a" stroke="#555" strokeWidth="1" />
      <ellipse cx="138" cy="158" rx="5" ry="3" fill="#666" />
      {/* Wheels RR */}
      <ellipse cx="382" cy="158" rx="22" ry="14" fill="#111" stroke="#444" strokeWidth="1.5" />
      <ellipse cx="382" cy="158" rx="13" ry="8" fill="#1a1a1a" stroke="#555" strokeWidth="1" />
      <ellipse cx="382" cy="158" rx="5" ry="3" fill="#666" />

      {/* Accent stripe */}
      <path
        d="M180 78 Q220 74 260 73 Q300 74 340 78 L338 90 Q300 86 260 85 Q220 86 182 90Z"
        fill="rgba(232,255,71,0.08)"
      />

      {/* Brand dot */}
      <circle cx="260" cy="120" r="6" fill="none" stroke="#e8ff47" strokeWidth="1.5" opacity="0.6" />
    </svg>
  )
}
