import { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
  hoverEffect?: boolean
}

export default function Card({ children, className = '', hoverEffect = false, ...rest }: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-md overflow-hidden ${hoverEffect ? 'hover-lift transition-all duration-300' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}