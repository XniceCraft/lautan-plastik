import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function usePageMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.js-intro', {
        autoAlpha: 0,
        y: 28,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.09,
      })

      gsap.from('.js-pellets', {
        autoAlpha: 0,
        y: 60,
        duration: 1.4,
        ease: 'power2.out',
      })

      gsap.to('.js-pellets', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.js-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.set('.js-reveal', { autoAlpha: 0, y: 28 })
      ScrollTrigger.batch('.js-reveal', {
        start: 'top 88%',
        once: true,
        onEnter: (elements) =>
          gsap.to(elements, {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.1,
            overwrite: true,
          }),
      })

      document.fonts.ready.then(() => ScrollTrigger.refresh())
    })
  }, [])
}
