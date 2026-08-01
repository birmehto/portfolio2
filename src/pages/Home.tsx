import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Skills } from '../components/sections/Skills'
import { Contact } from '../components/sections/Contact'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle('Bir Mehto | Flutter Developer')
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </main>
  )
}
