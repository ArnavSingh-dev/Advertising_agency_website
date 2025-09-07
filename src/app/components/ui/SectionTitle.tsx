import { ReactNode } from 'react'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
}

export default function SectionTitle({ title, subtitle, align = 'center', className = '' }: SectionTitleProps) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  return (
    <div className={`${alignmentClasses[align]} ${className}`}>
      {subtitle && (
        <p className="text-secondary-600 font-semibold text-lg mb-2 animate-fade-in">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
        {title}
      </h2>
      <div className={`w-20 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full ${align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''} animate-slide-in-right`}></div>
    </div>
  )
}