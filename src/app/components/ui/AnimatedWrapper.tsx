'use client'

import { ReactNode, useRef, useEffect, useState } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedWrapperProps {
  children: ReactNode
  animation?: 'fadeIn' | 'fadeInUp' | 'slideInRight' | 'slideInLeft'
  delay?: number
  className?: string
  amount?: number | 'some' | 'all'
}

export default function AnimatedWrapper({
  children,
  animation = 'fadeIn',
  delay = 0,
  className = '',
  amount = 0.1
}: AnimatedWrapperProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      const timer = setTimeout(() => {
        setHasAnimated(true)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [isInView, delay, hasAnimated])

  const animationClasses = {
    fadeIn: 'animate-fade-in',
    fadeInUp: 'animate-fade-in-up',
    slideInRight: 'animate-slide-in-right',
    slideInLeft: 'opacity-0 -translate-x-8'
  }

  const getAnimationStyle = () => {
    if (hasAnimated) {
      return `${animationClasses[animation]} ${className}`
    }
    return `opacity-0 ${className}`
  }

  return (
    <div
      ref={ref}
      className={getAnimationStyle()}
      style={
        hasAnimated && animation === 'slideInLeft'
          ? { animation: 'slideInRight 0.7s ease-out forwards' }
          : undefined
      }
    >
      {children}
    </div>
  )
}