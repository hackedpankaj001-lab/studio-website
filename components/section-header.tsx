"use client"

import { AnimatedSection } from "./animations"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeader({ title, subtitle, centered = true, className = "" }: SectionHeaderProps) {
  return (
    <AnimatedSection className={`mb-12 lg:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
        {title}
      </span>
      {subtitle && (
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  )
}
