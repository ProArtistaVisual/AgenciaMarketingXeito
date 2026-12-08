import { Nav } from "../components/xeito/Nav"
import { Hero } from "../components/xeito/Hero"
import { Marquee } from "../components/xeito/Marquee"
import { Values } from "../components/xeito/Values"
import { About } from "../components/xeito/About"
import { Services } from "../components/xeito/Services"
import { Ecosystem } from "../components/xeito/Ecosystem"
import { Process } from "../components/xeito/Process"
import { Courses } from "../components/xeito/Courses"
import { Audit } from "../components/xeito/Audit"
import { Closing } from "../components/xeito/Closing"
import { Cursor } from "../components/xeito/Cursor"
import { ThemeToggle } from "../components/xeito/ThemeToggle"
import { MotionPrefsProvider, MotionToggle } from "../components/xeito/MotionPrefs"
import { ScrollSection } from "../components/xeito/ScrollSection"
import { CaseStudies } from "../components/xeito/CaseStudies"

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export default function Index() {
  return (
    <MotionPrefsProvider>
    <main className="min-h-screen overflow-x-clip scroll-smooth bg-background font-sans text-foreground" data-oid="ea6edd9669">
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <ScrollSection><Values /></ScrollSection>
      <ScrollSection><About /></ScrollSection>
      <ScrollSection><Services /></ScrollSection>
      <ScrollSection><Ecosystem /></ScrollSection>
      <ScrollSection><CaseStudies /></ScrollSection>
      <ScrollSection><Process /></ScrollSection>
      <ScrollSection><Courses /></ScrollSection>
      <ScrollSection><Audit /></ScrollSection>
      <ScrollSection><Closing /></ScrollSection>
      <ThemeToggle />
      <MotionToggle />
      <div aria-hidden="true" style={{ backgroundImage: GRAIN }} className="pointer-events-none fixed inset-0 z-[90] opacity-[0.06] mix-blend-overlay" data-oid="c991396a9c" data-oid-style-dynamic="backgroundImage" />
    </main>
    </MotionPrefsProvider>
  )
}
