import { HomeContainer } from './styles'
import { Header } from '../../components/Header'
import { Intro } from '../../components/Intro'
import { Projects } from '../../components/Projects'
import { About } from '../../components/About'
import { Blog } from '../../components/Blog'
import { Contact } from '../../components/Contact'
import { Footer } from '../../components/Footer'
import { getIntroVariant } from '../../utils/introVariant'

// Temporário, para a revisão local: a versão da abertura vem de ?intro=a|b|c.
const introVariant = getIntroVariant()

export function Home() {
  return (
    <>
      <Header />
      <HomeContainer id="conteudo" tabIndex={-1}>
        <Intro variant={introVariant} />
        <Projects compactTop={introVariant === 'a'} />
        <About showPhoto={introVariant !== 'c'} />
        <Blog />
        <Contact />
      </HomeContainer>
      <Footer />
    </>
  )
}
