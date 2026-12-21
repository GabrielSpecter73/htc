import { GHL_LOGO } from '../../../components/site'
import { SantaHat } from './SantaHat'

// Logo da GHL com o chapéu apoiado no alto. O chapéu é posicionado em % do logo, então fica
// alinhado em qualquer tamanho. `className` define o tamanho do logo (ex.: 'hero-logo').
export function GhlLogoHat({ className = '' }: { className?: string }) {
  return (
    <span className="ghl-hat">
      <img src={GHL_LOGO} alt="Logo GHL" width={112} height={112} className={`logo ${className}`} />
      <SantaHat className="ghl-hat__hat" />
    </span>
  )
}
