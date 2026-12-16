import { HomeContainer } from './styles'
import { Header } from '../../components/Header'
import { Intro } from '../../components/Intro'
import { Projects } from '../../components/Projects'
import { About } from '../../components/About'
import { Blog } from '../../components/Blog'
import { Contact } from '../../components/Contact'
import { Footer } from '../../components/Footer'

export function Home() {
  return (
    <>
      <Header />
      <HomeContainer id="conteudo" tabIndex={-1}>
        <Intro />
        <Projects />
        <About />
        <Blog />
        <Contact />
      </HomeContainer>
      <Footer />
    </>
  )
}
