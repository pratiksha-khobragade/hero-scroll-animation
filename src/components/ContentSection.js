'use client'

import { useEffect, useRef } from 'react'
import styles from './ContentSection.module.css'

const FEATURES = [
  {
    number: '01',
    title: 'Precision Delivery',
    description: 'Every route optimised through real-time data. Zero compromises on timing.',
  },
  {
    number: '02',
    title: 'Smart Pick-up',
    description: 'Network of strategically located pick-up points, reducing last-mile friction.',
  },
  {
    number: '03',
    title: 'Live Tracking',
    description: 'Sub-second location updates. Your customers always know exactly where things stand.',
  },
]

export default function ContentSection() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])
  const headingRef = useRef(null)

  useEffect(() => {
    let ctx

    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        gsap.fromTo(
          headingRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )

        gsap.fromTo(
          cardsRef.current,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: cardsRef.current[0],
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }, sectionRef)
    }

    init()
    return () => ctx && ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.content}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>What we do</p>
        <h2 ref={headingRef} className={styles.heading}>
          Built for speed.<br />Designed for scale.
        </h2>

        <div className={styles.cards}>
          {FEATURES.map((f, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className={styles.card}
            >
              <span className={styles.cardNumber}>{f.number}</span>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={styles.cta}>
          <div className={styles.ctaLine} />
          <p className={styles.ctaText}>ITZFIZZ — Redefining last-mile logistics</p>
          <div className={styles.ctaLine} />
        </div>
      </div>
    </section>
  )
}
