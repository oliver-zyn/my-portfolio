import { AvailabilityText } from './styles'

interface AvailabilityProps {
  className?: string
}

// Linha de disponibilidade, repetida na abertura e no contato.
export function Availability({ className }: AvailabilityProps) {
  return (
    <AvailabilityText className={className}>
      <span className="dot" aria-hidden="true" />
      Disponível para projetos freela e novas oportunidades
    </AvailabilityText>
  )
}
