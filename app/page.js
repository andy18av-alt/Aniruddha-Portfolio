import fs from 'node:fs'
import path from 'node:path'
import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import CaseRoom from '@/components/sections/CaseRoom'
import About from '@/components/sections/About'
import Leadership from '@/components/sections/Leadership'
import ExpertiseAI from '@/components/sections/ExpertiseAI'
import Products from '@/components/sections/Products'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Testimonials from '@/components/sections/Testimonials'
import BeyondWork from '@/components/sections/BeyondWork'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import SectionRail from '@/components/sections/SectionRail'

// True when the file is in /public at build time (the page is built statically).
const hasPublicFile = (name) => {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', name))
  } catch {
    return false
  }
}

export default function App() {
  const hasResume = hasPublicFile('Aniruddha_Vanshiv_Resume.pdf')
  const hasCaptions = hasPublicFile('Executive_Welcome_Aniruddha_Vanshiv.vtt')

  const hasFamilyPhoto = hasPublicFile('beyond-family.jpg')

  return (
    <main className="relative bg-[#0a0a0a] text-neutral-100 selection:bg-white/20">
      <Nav />
      <SectionRail />
      <Hero hasResume={hasResume} />
      <CaseRoom />
      <About hasCaptions={hasCaptions} />
      <Leadership />
      <ExpertiseAI />
      <Products />
      <Experience />
      <Education />
      <Testimonials />
      <BeyondWork hasPhoto={hasFamilyPhoto} />
      <Contact hasResume={hasResume} />
      <Footer />
    </main>
  );
}
