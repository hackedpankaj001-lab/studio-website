"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Film, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { AnimatedSection, AnimatedContainer, AnimatedItem } from "@/components/animations"
import { PORTFOLIO_ITEMS } from "@/lib/data"
import { cn } from "@/lib/utils"

const categories = ["All", "Film", "Music Video", "Commercial", "Short Film", "Editing"]

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filteredProjects = activeFilter === "All" 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === activeFilter)

  const featuredProjects = PORTFOLIO_ITEMS.filter(item => item.featured)

  return (
    <>
      <PageHeader 
        title="Portfolio" 
        subtitle="A curated selection of work spanning film, music videos, commercials, and creative projects."
      />

      {/* Featured Projects Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Featured Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Selected Projects
            </h2>
          </AnimatedSection>

          <AnimatedContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <AnimatedItem key={project.id}>
                <div className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900 gradient-border">
                  {/* Placeholder thumbnail */}
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                    <Film className="w-16 h-16 text-zinc-700" />
                  </div>
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="inline-block px-2 py-0.5 mb-2 text-xs font-medium text-zinc-400 bg-white/10 rounded">
                      {project.type}
                    </span>
                    <h3 className="text-xl font-semibold text-white mb-1">{project.title}</h3>
                    <p className="text-sm text-zinc-400 mb-3">{project.year}</p>
                    <p className="text-sm text-zinc-300 line-clamp-2">{project.description}</p>
                  </div>

                  {/* Hover play button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-6 h-6 text-white fill-white" />
                    </div>
                  </div>

                  {/* Featured badge */}
                  <div className="absolute top-4 right-4 px-2 py-1 text-xs font-medium text-white bg-white/20 backdrop-blur-sm rounded">
                    Featured
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* All Projects Section */}
      <section className="py-16 lg:py-24 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              All Work
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Complete Portfolio
              </h2>
              
              {/* Filter buttons */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-full transition-all",
                      activeFilter === category
                        ? "bg-white text-black"
                        : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <AnimatedItem key={project.id}>
                <Link href="#" className="group block">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-zinc-900 gradient-border mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                      <Film className="w-10 h-10 text-zinc-700" />
                    </div>
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium text-sm">View Project</span>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-500 uppercase tracking-wider">{project.type}</span>
                  <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-zinc-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{project.year}</p>
                </Link>
              </AnimatedItem>
            ))}
          </AnimatedContainer>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-zinc-400">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Client Logos / Partners Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Trusted By
            </span>
            <h2 className="text-2xl font-bold text-white">
              Clients & Collaborators
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div 
                  key={i} 
                  className="aspect-[3/2] rounded-lg bg-white/5 flex items-center justify-center"
                >
                  <span className="text-zinc-600 text-sm font-medium">[LOGO {i}]</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Like What You See?
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
              Let&apos;s collaborate on your next project. I&apos;m always excited to work with new clients 
              and bring fresh creative visions to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
