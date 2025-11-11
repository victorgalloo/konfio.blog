export const metadata = {
  title: 'Crédito Empresarial',
  description: 'Solicita un crédito empresarial en línea con respuesta rápida y sin garantías hipotecarias',
};

import { CreditoNav } from '../credito copy/components/CreditoNav';
import { CreditoHero } from '../credito copy/components/CreditoHero';
import { CreditoHighlights } from '../credito copy/components/CreditoHighlights';
import { CreditoSimulator } from '../credito copy/components/CreditoSimulator';


export default function Page() {
  return (
    <div className="font-gilroy text-ne-dark-strong">
      <CreditoNav />
      <main id="layout">
        <CreditoHero />
        <CreditoHighlights />
        <CreditoSimulator />
      </main>
    </div>
  );
}


