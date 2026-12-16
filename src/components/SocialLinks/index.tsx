import { GithubLogo, InstagramLogo, LinkedinLogo } from 'phosphor-react'
import { SocialLinksList } from './styles'

const socialLinks = [
  {
    href: 'https://github.com/oliver-zyn',
    label: 'GitHub',
    icon: GithubLogo,
  },
  {
    href: 'https://www.linkedin.com/in/oliverzyn/',
    label: 'LinkedIn',
    icon: LinkedinLogo,
  },
  {
    href: 'https://www.instagram.com/oliverzyn_/',
    label: 'Instagram',
    icon: InstagramLogo,
  },
]

export function SocialLinks() {
  return (
    <SocialLinksList>
      {socialLinks.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Icon size={26} aria-hidden />
            <span className="sr-only">{label} (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </SocialLinksList>
  )
}
