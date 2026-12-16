import { SectionHeaderContainer } from './styles'

interface SectionHeaderProps {
  id: string
  title: string
  description?: string
}

export function SectionHeader({ id, title, description }: SectionHeaderProps) {
  return (
    <SectionHeaderContainer>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </SectionHeaderContainer>
  )
}
