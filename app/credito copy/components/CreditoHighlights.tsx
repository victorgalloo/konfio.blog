import RevealOnScroll from './RevealOnScroll';

export function CreditoHighlights() {
  return (
    <section className="relative overflow-x-clip py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center text-slate-900 mb-12 md:mb-20">
          <h2 className="mx-auto max-w-3xl text-3xl md:text-5xl font-bold leading-tight">
            Recibe el financiamiento que necesita tu negocio en solo 48 horas
          </h2>
        </div>

        <div className="space-y-12 md:space-y-16">
          {/* Card 1 */}
          <RevealOnScroll className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center md:min-h-[360px]">
            <div className="order-2 md:order-1 mt-6 md:mt-0">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-r from-blue-500/20 to-sky-400/20 blur-md" />
                <img className="relative w-full rounded-2xl object-cover shadow-card motion-safe:animate-fade-in" src="/images/wc_solicitud_en_linea_3d7895a65d.png" alt="Solicitud 100% en línea" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-slate-700">
                <span className="block text-slate-900 text-xl md:text-2xl font-bold mb-3">Solicitud 100% en línea</span>
                Desde la solicitud hasta el depósito de fondos, proceso 100% digital, sin garantías, desde la comodidad de tu dispositivo
              </p>
              <ul className="text-slate-700 space-y-3 mt-4">
                <li className="flex items-start">
                  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="mr-2 w-auto"><path d="m7.2 12.978 1.96 2.782a.84.84 0 0 0 1.366.04L16.8 7.862" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <div className="leading-6">Realiza el proceso de forma segura, estamos regulados por la CNBV y CONDUSEF</div>
                </li>
                <li className="flex items-start">
                  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="mr-2 w-auto"><path d="m7.2 12.978 1.96 2.782a.84.84 0 0 0 1.366.04L16.8 7.862" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <div className="leading-6">Solicítalo con tu RFC y tu contraseña del SAT</div>
                </li>
              </ul>
              <a className="inline-flex items-center gap-2 font-semibold text-konfio-primary underline underline-offset-2 mt-6" href="/mi/registro/tipo-cuenta/?producto=credito">
                <span>Contratar crédito</span>
                <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor"><path d="m5 2 5.717 5.717a.4.4 0 0 1 0 .566L5 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </a>
            </div>
          </RevealOnScroll>

          {/* Card 2 */}
          <RevealOnScroll className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center md:min-h-[360px]">
            <div className="order-2 md:order-1 mt-6 md:mt-0">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-r from-blue-500/20 to-sky-400/20 blur-md" />
                <img className="relative w-full rounded-2xl object-cover shadow-card motion-safe:animate-fade-in" src="/images/wc_intereses_deducibles_490b45c638.png" alt="intereses 100% deducibles" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-slate-700">
                <span className="block text-slate-900 text-xl md:text-2xl font-bold mb-3">Intereses 100% deducibles</span>
                Los intereses y comisiones de nuestro Crédito Empresarial son 100% deducibles. Recibirás una factura todos los meses para que puedas deducir estos gastos en la operación de tu negocio
              </p>
              <ul className="text-slate-700 space-y-3 mt-4">
                <li className="flex items-start">
                  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="mr-2 w-auto"><path d="m7.2 12.978 1.96 2.782a.84.84 0 0 0 1.366.04L16.8 7.862" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <div className="leading-6">Intereses y comisiones 100% deducibles que maximizan las finanzas de tu empresa</div>
                </li>
                <li className="flex items-start">
                  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="mr-2 w-auto"><path d="m7.2 12.978 1.96 2.782a.84.84 0 0 0 1.366.04L16.8 7.862" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <div className="leading-6">Flexibilidad de plazos que se adaptan a la necesidades de tu negocio</div>
                </li>
              </ul>
              <a className="inline-flex items-center gap-2 font-semibold text-konfio-primary underline underline-offset-2 mt-6" href="/simulador/">
                <span>Simular crédito</span>
                <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor"><path d="m5 2 5.717 5.717a.4.4 0 0 1 0 .566L5 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </a>
            </div>
          </RevealOnScroll>

          {/* Card 3 */}
          <RevealOnScroll className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center md:min-h-[360px]">
            <div className="order-2 md:order-1 mt-6 md:mt-0">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-r from-blue-500/20 to-sky-400/20 blur-md" />
                <img className="relative w-full rounded-2xl object-cover shadow-card motion-safe:animate-fade-in" src="/images/wc_proceso_sencillo_b336bb2f63.png" alt="Proceso sencillo y digital" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-slate-700">
                <span className="block text-slate-900 text-xl md:text-2xl font-bold mb-3">Proceso sencillo y digital</span>
                Ofrecemos un proceso ágil y eficiente de otorgamiento de crédito, con requisitos simplificados
              </p>
              <ul className="text-slate-700 space-y-3 mt-4">
                <li className="flex items-start">
                  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="mr-2 w-auto"><path d="m7.2 12.978 1.96 2.782a.84.84 0 0 0 1.366.04L16.8 7.862" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <div className="leading-6">Crea tu cuenta en Konfío</div>
                </li>
                <li className="flex items-start">
                  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="mr-2 w-auto"><path d="m7.2 12.978 1.96 2.782a.84.84 0 0 0 1.366.04L16.8 7.862" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <div className="leading-6">Sube tu documentación desde tu app o web, y firma tu contrato con Mifiel</div>
                </li>
              </ul>
              <a className="inline-flex items-center gap-2 font-semibold text-konfio-primary underline underline-offset-2 mt-6" href="/mi/registro/tipo-cuenta/?producto=credito">
                <span>Crear cuenta</span>
                <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor"><path d="m5 2 5.717 5.717a.4.4 0 0 1 0 .566L5 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}


