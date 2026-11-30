import { Footer } from '../components/layout/Footer'
import { Container, Section } from '../components/layout/Section'
import { MaskLines } from '../components/motion/SplitText'
import { FrameLabel } from '../components/ui/Annotations'
import { Button } from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageScroll } from '../hooks/usePageScroll'

export default function NotFound() {
  usePageScroll()
  useDocumentTitle('Page not found')

  return (
    <>
      <main id="main">
        <Section tone="paper" className="flex min-h-[80svh] items-center pb-20 pt-32">
          <Container>
            <FrameLabel>404 / Missing frame</FrameLabel>
            <MaskLines
              as="h1"
              onMount
              lines={['This page isn’t', 'in the file.']}
              className="mt-6 text-h1 font-bold"
            />
            <p className="mt-6 max-w-md text-muted">The link may be broken, or the page may have moved.</p>
            <Button to="/" className="mt-10">
              Back to home
            </Button>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
