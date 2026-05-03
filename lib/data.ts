// Brand placeholders
export const BRAND = {
  studioName: "[STUDIO NAME]",
  personName: "[PERSON NAME]",
  location: "[CITY / COUNTRY]",
  email: "[EMAIL]",
  phone: "[PHONE]",
  social: {
    instagram: "[INSTAGRAM]",
    twitter: "[TWITTER/X]",
    imdb: "[IMDB]",
    youtube: "[YOUTUBE]",
  },
}

// Navigation links
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
]

// Services data
export const SERVICES = [
  {
    id: "acting",
    title: "Acting",
    description: "Professional performance for film, television, and commercial projects. Bringing characters to life with authentic emotion and compelling presence.",
    icon: "Clapperboard",
  },
  {
    id: "directing",
    title: "Directing",
    description: "Visionary direction that transforms scripts into powerful visual stories. Guiding creative teams to deliver impactful narratives.",
    icon: "Video",
  },
  {
    id: "producing",
    title: "Producing",
    description: "End-to-end project management from concept to delivery. Handling budgets, scheduling, and crew coordination with precision.",
    icon: "Film",
  },
  {
    id: "scriptwriting",
    title: "Scriptwriting",
    description: "Crafting compelling narratives with authentic dialogue and structured storytelling that resonates with audiences.",
    icon: "FileText",
  },
  {
    id: "editing",
    title: "Video Editing",
    description: "Post-production excellence that brings footage together into cohesive, emotionally resonant final products.",
    icon: "Scissors",
  },
  {
    id: "music-videos",
    title: "Music Videos",
    description: "Creating visually stunning music videos that amplify artists' voices and connect with fans on a deeper level.",
    icon: "Music",
  },
  {
    id: "short-films",
    title: "Short Films",
    description: "Telling complete stories in condensed formats. Festival-ready productions that showcase creative vision.",
    icon: "Projector",
  },
  {
    id: "commercials",
    title: "Commercials",
    description: "High-impact brand storytelling that captures attention and drives results for businesses and products.",
    icon: "Megaphone",
  },
  {
    id: "consulting",
    title: "Creative Consulting",
    description: "Strategic creative guidance for projects at any stage. Helping clients find their vision and execute it flawlessly.",
    icon: "Lightbulb",
  },
]

// Portfolio data
export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Echoes of Tomorrow",
    type: "Short Film",
    year: "2024",
    category: "Short Film",
    description: "A contemplative sci-fi drama exploring themes of memory and human connection in a near-future world.",
    featured: true,
  },
  {
    id: 2,
    title: "Urban Rhythms",
    type: "Music Video",
    year: "2024",
    category: "Music Video",
    description: "A dynamic visual journey through city nightlife, blending street dance with neon-soaked cinematography.",
    featured: false,
  },
  {
    id: 3,
    title: "Artisan Coffee Co.",
    type: "Commercial",
    year: "2024",
    category: "Commercial",
    description: "Brand story highlighting the craft and passion behind specialty coffee roasting.",
    featured: false,
  },
  {
    id: 4,
    title: "Crossroads",
    type: "Short Film",
    year: "2023",
    category: "Short Film",
    description: "An intimate character study following two strangers whose lives intersect during a late-night diner encounter.",
    featured: false,
  },
  {
    id: 5,
    title: "Midnight Dreams",
    type: "Music Video",
    year: "2023",
    category: "Music Video",
    description: "Surreal visual storytelling complementing an indie-pop ballad with dreamlike imagery.",
    featured: true,
  },
  {
    id: 6,
    title: "Fitness First",
    type: "Commercial",
    year: "2023",
    category: "Commercial",
    description: "High-energy campaign showcasing transformation stories and community building.",
    featured: false,
  },
  {
    id: 7,
    title: "The Editor's Cut",
    type: "Film",
    year: "2023",
    category: "Film",
    description: "Feature-length documentary examining the art and craft of film editing through master editors.",
    featured: true,
  },
  {
    id: 8,
    title: "Solstice",
    type: "Film",
    year: "2022",
    category: "Film",
    description: "Independent drama following a family's summer reunion filled with unspoken tensions and quiet revelations.",
    featured: false,
  },
]

// Testimonials data
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Marketing Director",
    company: "Bloom Agency",
    content: "Working with [STUDIO NAME] was transformative for our brand. The attention to detail and creative vision exceeded every expectation. They understood our story and elevated it beyond what we imagined possible.",
    project: "Commercial Campaign",
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Independent Artist",
    company: "",
    content: "The music video they created captured the essence of my song perfectly. Professional, collaborative, and incredibly talented. I couldn't have asked for a better creative partner.",
    project: "Music Video",
  },
  {
    id: 3,
    name: "Elena Vasquez",
    role: "Film Producer",
    company: "Vista Pictures",
    content: "In a world of compromise, [STUDIO NAME] delivers excellence. Their producing skills kept our independent film on budget while never sacrificing creative quality. A rare combination.",
    project: "Feature Film",
  },
  {
    id: 4,
    name: "James Morrison",
    role: "Creative Director",
    company: "Atlas Studios",
    content: "I've collaborated with many creatives over the years, but few match this level of dedication. The script they developed for our series pilot was sharp, original, and production-ready.",
    project: "Script Development",
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Founder",
    company: "Narrative Co.",
    content: "From our first conversation, I knew we were in good hands. They listened, asked the right questions, and delivered a brand film that genuinely moves people.",
    project: "Brand Film",
  },
  {
    id: 6,
    name: "David Park",
    role: "Festival Programmer",
    company: "IndieScreen Festival",
    content: "Their short film stood out in a competitive field for its emotional depth and technical craft. A filmmaker who understands both the art and business of storytelling.",
    project: "Festival Submission",
  },
]

// FAQ data
export const FAQ = [
  {
    question: "What types of projects do you take on?",
    answer: "I work on a range of projects including narrative films, music videos, commercials, branded content, and creative consulting. Whether you're an independent artist or a company looking for professional content, I'd love to discuss your vision.",
  },
  {
    question: "How far in advance should I book?",
    answer: "Ideally 2-4 weeks for smaller projects, and 1-3 months for larger productions. However, I'm always open to discussing rush projects if the timeline allows for quality work.",
  },
  {
    question: "Do you work with clients outside [CITY]?",
    answer: "Absolutely. While based in [CITY], I work with clients nationally and internationally. Many projects can be managed remotely, and I'm available for travel when needed.",
  },
  {
    question: "What's your pricing structure?",
    answer: "Each project is unique, so I provide custom quotes based on scope, timeline, and requirements. I offer transparent pricing with no hidden fees. Let's discuss your budget and find a solution that works.",
  },
  {
    question: "Can you handle the entire production process?",
    answer: "Yes, I can manage projects from concept through final delivery. This includes pre-production planning, production coordination, post-production, and final formatting for your intended platforms.",
  },
]

// Stats data
export const STATS = [
  { value: "50+", label: "Projects Completed" },
  { value: "8+", label: "Years Experience" },
  { value: "25+", label: "Happy Clients" },
  { value: "15+", label: "Awards & Features" },
]

// Timeline data
export const TIMELINE = [
  {
    year: "2024",
    title: "Expanding Horizons",
    description: "Venturing into feature-length productions and international collaborations. Building a body of work that pushes creative boundaries.",
  },
  {
    year: "2022",
    title: "Studio Launch",
    description: "Established [STUDIO NAME] to bring a focused, personal approach to creative work. Building a reputation for quality and reliability.",
  },
  {
    year: "2020",
    title: "Creative Breakthrough",
    description: "A pivotal project gained recognition, opening doors to larger opportunities and confirming the power of authentic storytelling.",
  },
  {
    year: "2018",
    title: "Industry Foundation",
    description: "Started building expertise through smaller projects, learning the craft, and developing a network of talented collaborators.",
  },
  {
    year: "2016",
    title: "The Beginning",
    description: "First steps into professional creative work, driven by a passion for film and a desire to tell meaningful stories.",
  },
]
