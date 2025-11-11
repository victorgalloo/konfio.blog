export const metadata = {
  title: 'Crédito Empresarial - Exported',
  description: 'Página exportada en componentes para copiar a otro proyecto',
};

import { CreditoNav } from './components/CreditoNav';
import { CreditoHero } from './components/CreditoHero';
import { CreditoHighlights } from './components/CreditoHighlights';
import { CreditoSimulator } from './components/CreditoSimulator';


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


