import { Footer } from '../components/layout/Footer'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageScroll } from '../hooks/usePageScroll'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Experience } from '../sections/Experience'
import { Expertise } from '../sections/Expertise'
import { Hero } from '../sections/Hero'
import { Process } from '../sections/Process'
import { Skills } from '../sections/Skills'
import { WorkShowcase } from '../sections/work/WorkShowcase'

export default function Home() {
  usePageScroll()
  useDocumentTitle()

  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <WorkShowcase />
        <Process />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
