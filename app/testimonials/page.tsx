import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Quote, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { AnimatedSection, AnimatedContainer, AnimatedItem } from "@/components/animations"
import { TESTIMONIALS } from "@/lib/data"

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read what clients and collaborators say about working with [STUDIO NAME].",
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader 
        title="Testimonials" 
        subtitle="Trusted by creators, artists, and brands who value quality and creative vision."
      />

      {/* Featured Testimonial */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative max-w-4xl mx-auto p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10">
              <Quote className="absolute top-6 left-6 w-12 h-12 text-zinc-800" />
              
              <div className="relative">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                
                <blockquote className="text-xl sm:text-2xl text-white leading-relaxed mb-8">
                  &ldquo;{TESTIMONIALS[0].content}&rdquo;
                </blockquote>
                
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="text-lg font-semibold text-zinc-400">
                      {TESTIMONIALS[0].name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{TESTIMONIALS[0].name}</p>
                    <p className="text-sm text-zinc-400">
                      {TESTIMONIALS[0].role}{TESTIMONIALS[0].company && `, ${TESTIMONIALS[0].company}`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-16 lg:py-24 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              Client Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              What People Say
            </h2>
          </AnimatedSection>

          <AnimatedContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <AnimatedItem key={testimonial.id}>
                <div className="h-full p-6 rounded-xl bg-card border border-border hover:border-white/10 transition-all duration-300">
                  <Quote className="w-8 h-8 text-zinc-700 mb-4" />
                  
                  <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  
                  <div className="border-t border-white/5 pt-4">
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-zinc-500 text-sm">
                      {testimonial.role}{testimonial.company && `, ${testimonial.company}`}
                    </p>
                    <span className="inline-block mt-2 px-2 py-0.5 text-xs text-zinc-500 bg-white/5 rounded">
                      {testimonial.project}
                    </span>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "100%", label: "Client Satisfaction" },
              { value: "25+", label: "Repeat Clients" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "0", label: "Missed Deadlines" },
            ].map((stat, index) => (
              <AnimatedItem key={index}>
                <div className="p-6">
                  <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-zinc-400">{stat.label}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Join the List of Satisfied Clients
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
              Every great project starts with a conversation. Let&apos;s discuss how we can 
              create something exceptional together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
