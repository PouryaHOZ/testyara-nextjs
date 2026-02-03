'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export function ZoomIn({ children }:{children: React.ReactNode}) {
    const sectionRef = useRef(null);
    useEffect(() => {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%', // When 80% of viewport enters
              end: 'bottom 20%', // When 20% of viewport leaves
              toggleActions: 'play none none none', // Play animation on enter
            },
          }
        );
      }, []);
    return (<div ref={sectionRef}>{children}</div>);
}

export function FadeIn({ children }:{children: React.ReactNode}) {
    const sectionRef = useRef(null);
    useEffect(() => {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%', // When 80% of viewport enters
              end: 'bottom 20%', // When 20% of viewport leaves
              toggleActions: 'play none none none', // Play animation on enter
            },
          }
        );
      }, []);
    return (<div ref={sectionRef}>{children}</div>);
}
