import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, Clapperboard, Video, Film, FileText, Scissors, Music, Projector, Megaphone, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { AnimatedSection, AnimatedContainer, AnimatedItem } from "@/components/animations"
import { SERVICES } from "@/lib/data"

export const metadata: Metadata = {
  title: "Services",
  description: "Professional creative services including acting, directing, producing, scriptwriting, video editing, music videos, short films, commercials, and creative consulting.",
}

const serviceIcons: { [key: string]: React.ReactNode } = {
  Clapperboard: <Clapperboard className="w-8 h-8" />,
  Video: <Video className="w-8 h-8" />,
  Film: <Film className="w-8 h-8" />,
  FileText: <FileText className="w-8 h-8" />,
  Scissors: <Scissors className="w-8 h-8" />,
  Music: <Music className="w-8 h-8" />,
  Projector: <Projector className="w-8 h-8" />,
  Megaphone: <Megaphone className="w-8 h-8" />,
  Lightbulb: <Lightbulb className="w-8 h-8" />,
}

const process = [
  {
    step: "01",
    title: "Discovery",
    description: "We start with a conversation about your vision, goals, and requirements. Understanding what you want to achieve is crucial to creating the right approach.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Together we develop a detailed plan including timelines, budgets, and creative direction. Every detail is mapped out before production begins.",
  },
  {
    step: "03",
    title: "Creation",
    description: "This is where the magic happens. I bring together the right talent, equipment, and resources to execute the vision with precision and creativity.",
  },
  {
    step: "04",
    title: "Delivery",
    description: "Final delivery includes all agreed-upon formats and revisions. I ensure you're completely satisfied with the finished product.",
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHeader 
        title="Services" 
        subtitle="Comprehensive creative services to bring your vision to life from concept to final delivery."
      />

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <AnimatedItem key={service.id}>
                <div className="h-full group p-8 rounded-2xl bg-card border border-border hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300">
                  <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-white/10 transition-all mb-6">
                    {serviceIcons[service.icon]}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-zinc-400 leading-relaxed mb-6">{service.description}</p>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-white transition-colors group/link"
                  >
                    Discuss This Service
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              The Process
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              A proven approach that ensures every project runs smoothly from start to finish.
            </p>
          </AnimatedSection>

          <AnimatedContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <AnimatedItem key={index}>
                <div className="h-full relative p-6 rounded-xl bg-card border border-border">
                  <span className="absolute top-6 right-6 text-4xl font-bold text-zinc-800">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400 mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-zinc-400 uppercase bg-white/5 rounded-full">
                Why Work Together
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                More Than Just a Service Provider
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">End-to-End Capability</h3>
                    <p className="text-zinc-400 text-sm">From initial concept through final delivery, I can handle every aspect of production or integrate seamlessly with your existing team.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Creative Problem Solving</h3>
                    <p className="text-zinc-400 text-sm">Challenges are inevitable in production. I bring a solutions-oriented mindset that keeps projects moving forward.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Transparent Communication</h3>
                    <p className="text-zinc-400 text-sm">You'll never wonder about the status of your project. Regular updates and clear communication are standard.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Quality Without Compromise</h3>
                    <p className="text-zinc-400 text-sm">Every project receives the same level of dedication and attention to detail, regardless of size or budget.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="text-xl font-semibold text-white mb-4">Ready to Start?</h3>
                <p className="text-zinc-400 mb-6">
                  Whether you have a fully developed concept or just a spark of an idea, 
                  I&apos;d love to hear about your project. Let&apos;s discuss how we can work together.
                </p>
                <div className="space-y-3">
                  <Button asChild className="w-full">
                    <Link href="/contact">
                      Book a Consultation
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/portfolio">View Past Work</Link>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
              Let&apos;s discuss how I can help bring your creative vision to life. 
              No obligation, just a conversation about possibilities.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Get a Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
