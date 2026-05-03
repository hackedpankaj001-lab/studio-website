"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Play, Clapperboard, Video, Film, FileText, Scissors, Music, Projector, Megaphone, Lightbulb, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection, AnimatedContainer, AnimatedItem, AnimatedScale } from "@/components/animations"
import { SectionHeader } from "@/components/section-header"
import { SERVICES, PORTFOLIO_ITEMS, TESTIMONIALS, STATS } from "@/lib/data"

const serviceIcons: { [key: string]: React.ReactNode } = {
  Clapperboard: <Clapperboard className="w-6 h-6" />,
  Video: <Video className="w-6 h-6" />,
  Film: <Film className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Scissors: <Scissors className="w-6 h-6" />,
  Music: <Music className="w-6 h-6" />,
  Projector: <Projector className="w-6 h-6" />,
  Megaphone: <Megaphone className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
}

export default function Home() {
  const featuredWork = PORTFOLIO_ITEMS.filter(item => item.featured).slice(0, 3)
  const previewServices = SERVICES.slice(0, 6)
  const previewTestimonials = TESTIMONIALS.slice(0, 3)

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full border border-white/10">
                Creative Studio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight"
            >
              Stories That
              <span className="block gradient-text">Move People</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-lg sm:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Professional filmmaking, acting, and creative production services. 
              Bringing your vision to life with cinematic quality and authentic storytelling.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button asChild size="lg" className="min-w-[160px]">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-w-[160px]">
                <Link href="/portfolio">
                  <Play className="mr-2 w-4 h-4" />
                  View Work
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-zinc-600 flex items-start justify-center p-1"
            >
              <div className="w-1.5 h-2.5 bg-zinc-400 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Featured Work" 
            subtitle="A selection of recent projects showcasing creative vision and technical excellence."
          />

          <AnimatedContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWork.map((project) => (
              <AnimatedItem key={project.id}>
                <Link href="/portfolio" className="group block">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900 gradient-border">
                    {/* Placeholder thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                      <Film className="w-12 h-12 text-zinc-700" />
                    </div>
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium flex items-center gap-2">
                        View Project <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">{project.type}</span>
                    <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-zinc-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">{project.year}</p>
                  </div>
                </Link>
              </AnimatedItem>
            ))}
          </AnimatedContainer>

          <AnimatedSection className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/portfolio">
                View All Work
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 lg:py-32 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Services" 
            subtitle="Comprehensive creative services tailored to bring your vision to life."
          />

          <AnimatedContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewServices.map((service) => (
              <AnimatedItem key={service.id}>
                <Link 
                  href="/services" 
                  className="group block p-6 rounded-xl bg-card border border-border hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-white/10 transition-all mb-4">
                    {serviceIcons[service.icon]}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{service.description.slice(0, 100)}...</p>
                </Link>
              </AnimatedItem>
            ))}
          </AnimatedContainer>

          <AnimatedSection className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/services">
                All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
                About
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Crafting Stories With Purpose
              </h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  With over eight years of experience in film and creative production, I bring a unique 
                  perspective to every project. My work spans narrative films, music videos, commercials, 
                  and branded content.
                </p>
                <p>
                  Based in [CITY / COUNTRY], I collaborate with clients worldwide to create content that 
                  resonates with audiences and achieves tangible results.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button asChild>
                  <Link href="/about">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="ghost">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedScale className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden gradient-border">
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl font-bold text-zinc-600">[P]</span>
                    </div>
                    <p className="text-zinc-600 text-sm">Photo Placeholder</p>
                  </div>
                </div>
              </div>
            </AnimatedScale>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContainer className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {STATS.map((stat, index) => (
              <AnimatedItem key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <p className="text-sm text-zinc-400">{stat.label}</p>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* Testimonials Preview Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Testimonials" 
            subtitle="What clients and collaborators say about working together."
          />

          <AnimatedContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewTestimonials.map((testimonial) => (
              <AnimatedItem key={testimonial.id}>
                <div className="h-full p-6 rounded-xl bg-card border border-border">
                  <Quote className="w-8 h-8 text-zinc-700 mb-4" />
                  <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                    &ldquo;{testimonial.content.slice(0, 150)}...&rdquo;
                  </p>
                  <div className="border-t border-white/5 pt-4">
                    <p className="text-white font-medium text-sm">{testimonial.name}</p>
                    <p className="text-zinc-500 text-xs">
                      {testimonial.role}{testimonial.company && `, ${testimonial.company}`}
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>

          <AnimatedSection className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/testimonials">
                Read More
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Let&apos;s Connect
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
              Whether you have a fully formed idea or just the spark of one, I&apos;d love to hear about it. 
              Let&apos;s discuss how we can bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="min-w-[180px]">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-w-[180px]">
                <Link href="mailto:[EMAIL]">Send an Email</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
