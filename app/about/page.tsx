import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Users, Clock, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { AnimatedSection, AnimatedContainer, AnimatedItem, AnimatedScale } from "@/components/animations"
import { TIMELINE } from "@/lib/data"

export const metadata: Metadata = {
  title: "About",
  description: "Learn about [PERSON NAME] - a creative professional with 8+ years of experience in filmmaking, acting, directing, and production.",
}

const skills = [
  { category: "Acting", items: ["Character Development", "Method Acting", "Voice & Movement", "On-Camera Performance", "Stage Presence"] },
  { category: "Direction", items: ["Visual Storytelling", "Actor Direction", "Shot Composition", "Pacing & Rhythm", "Creative Vision"] },
  { category: "Production", items: ["Project Management", "Budget Planning", "Crew Coordination", "Scheduling", "Resource Allocation"] },
  { category: "Technical", items: ["Video Editing", "Color Grading", "Sound Design", "Camera Operation", "Post-Production Workflow"] },
]

const values = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Authenticity",
    description: "Every story deserves to be told truthfully. I believe in creating work that resonates on a genuine emotional level.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Excellence",
    description: "Good enough is never enough. Each project receives the full dedication and attention it deserves.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Collaboration",
    description: "Great work happens when talented people come together. I value every voice in the creative process.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Reliability",
    description: "Deadlines matter. I pride myself on delivering exceptional work on time and on budget.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="About" 
        subtitle="A creative professional dedicated to the art of visual storytelling."
      />

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedScale className="order-2 lg:order-1">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden gradient-border bg-zinc-900">
                <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                      <span className="text-5xl font-bold text-zinc-600">[P]</span>
                    </div>
                    <p className="text-zinc-600 text-sm">Photo Placeholder</p>
                  </div>
                </div>
              </div>
            </AnimatedScale>

            <AnimatedSection className="order-1 lg:order-2">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
                The Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                From Passion to Profession
              </h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  My journey into filmmaking began with a simple belief: that everyone has a story worth telling. 
                  What started as a passionate hobby evolved into a professional career spanning over eight years 
                  and dozens of projects across film, commercial, and digital media.
                </p>
                <p>
                  Based in [CITY / COUNTRY], I&apos;ve had the privilege of working with a diverse range of clients—from 
                  independent artists and startups to established brands and production companies. Each collaboration 
                  has added a unique layer to my understanding of visual storytelling.
                </p>
                <p>
                  Today, I bring together acting, directing, producing, and technical expertise to offer comprehensive 
                  creative services. Whether leading a full production or contributing as a specialist, my goal remains 
                  constant: to create work that moves people.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 lg:py-24 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Mission & Vision
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Creating With Purpose
            </h2>
            <p className="text-lg text-zinc-400">
              To craft visual stories that resonate deeply, inspire action, and leave lasting impressions 
              on audiences worldwide.
            </p>
          </AnimatedSection>

          <AnimatedContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <AnimatedItem key={index}>
                <div className="h-full p-6 rounded-xl bg-card border border-border hover:border-white/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400 mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{value.description}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Skills & Specialties
            </h2>
          </AnimatedSection>

          <AnimatedContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <AnimatedItem key={index}>
                <div className="h-full p-6 rounded-xl bg-card border border-border">
                  <h3 className="text-lg font-semibold text-white mb-4 pb-4 border-b border-white/10">
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <li key={skillIndex} className="text-sm text-zinc-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 lg:py-24 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Timeline of Work
            </h2>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-white/10 lg:-translate-x-1/2" />

            <AnimatedContainer className="space-y-12">
              {TIMELINE.map((item, index) => (
                <AnimatedItem key={index}>
                  <div className={`relative flex items-start gap-8 lg:gap-0 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    {/* Timeline dot */}
                    <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-zinc-600 border-2 border-background lg:-translate-x-1/2 mt-1.5" />
                    
                    {/* Content */}
                    <div className={`ml-12 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                      <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold text-zinc-400 bg-white/5 rounded-full">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedContainer>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Let&apos;s Create Together
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
              Now that you know more about me, I&apos;d love to learn about you and your project. 
              Let&apos;s start a conversation about how we can bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/portfolio">View Work</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
