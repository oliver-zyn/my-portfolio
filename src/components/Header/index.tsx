import { useEffect, useState } from 'react'
import { HeaderContainer, Logo, SkipLink } from './styles'

const navItems = [
  { href: '#projects', label: 'Projetos' },
  { href: '#about', label: 'Sobre' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contato' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <SkipLink href="#conteudo">Pular para o conteúdo</SkipLink>

      <HeaderContainer $scrolled={isScrolled}>
        <div className="inner">
          <Logo href="#top" aria-label="Oliver Mayer, voltar ao início">
            <span aria-hidden>{'{'}</span> oliver <span aria-hidden>{'}'}</span>
          </Logo>

          <nav aria-label="Seções">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </HeaderContainer>
    </>
  )
}
