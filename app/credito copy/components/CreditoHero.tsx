'use client';

import { useRef } from 'react';
import RevealOnScroll from './RevealOnScroll';
import MagneticButton from './MagneticButton';

export function CreditoHero() {
  const sceneRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const element = sceneRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty('--tx', `${x * 10}px`);
    element.style.setProperty('--ty', `${y * 10}px`);
  }

  return (
    <section className="relative overflow-x-clip bg-white">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 -top-40 h-[360px] mesh-gradient blur-3xl" />
        <div className="absolute inset-0 grid-fade-mask">
          <div className="absolute inset-x-0 top-0 h-72 text-blue-900/60 dot-grid" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div
            ref={sceneRef}
            onMouseMove={handleMouseMove}
            className="relative"
            style={{ transform: 'translate3d(var(--tx, 0), var(--ty, 0), 0)', transition: 'transform 80ms linear' }}
          >
            <RevealOnScroll>
              <p className="eyebrow">CRÉDITO EMPRESARIAL</p>
              <h1 className="mt-4 headline sm:text-5xl">
                Financiamiento ágil para{' '}
                <span className="text-gradient-primary">hacer crecer</span>{' '}
                tu negocio
              </h1>
              <p className="mt-4 lead max-w-2xl">
                Solicita en minutos y obtén respuesta rápida. Capital de trabajo flexible para mayoristas y PyMEs mexicanas.
              </p>
            </RevealOnScroll>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
              <MagneticButton
                href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
                className="btn btn-primary btn-glow glow-ring"
              >
                Crear tu cuenta
              </MagneticButton>
              <a
                href="http://api.whatsapp.com/send?phone=524779083304"
                target="_blank"
                rel="noopener noreferrer"
                className="btn border-ne-light-weak text-slate-700 hover:border-blue-600 hover:text-blue-600 glass"
              >
                Habla con un asesor
              </a>
            </div>

            <RevealOnScroll className="mt-8">
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1">
                  <ShieldIcon />
                  Regulados por CNBV y CONDUSEF
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1">
                  <LightningIcon />
                  Respuesta en 24‑48h
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1">
                  <CheckIcon />
                  Sin garantías hipotecarias
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll className="mt-6">
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-slate-700">
                <li className="interactive-card p-3">
                  <div className="text-slate-900 font-semibold">Montos flexibles</div>
                  <div className="text-slate-500">Ajustados a tu operación</div>
                </li>
                <li className="interactive-card p-3">
                  <div className="text-slate-900 font-semibold">Plazos 12–36 meses</div>
                  <div className="text-slate-500">Elige tu ritmo de pago</div>
                </li>
                <li className="interactive-card p-3">
                  <div className="text-slate-900 font-semibold">Depósito en 24–48h</div>
                  <div className="text-slate-500">Una vez aprobado</div>
                </li>
              </ul>
            </RevealOnScroll>
          </div>

          <div className="relative">
            <div className="relative mx-auto aspect-[5/4] w-full max-w-xl overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-blue-50 shadow-card">
              {/* Decorative ring */}
              <div className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-r from-blue-500/20 via-sky-400/15 to-blue-500/20 blur-xl" />
              {/* Placeholder visual area: could be replaced by product imagery */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-36 w-36 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 opacity-90 shadow-2xl animate-float" />
                <div className="absolute -bottom-6 right-10 h-16 w-16 rounded-xl bg-gradient-to-br from-sky-400 to-blue-300 opacity-80 blur-[1px] animate-float" />
                <div className="absolute -top-4 left-14 h-10 w-10 rounded-lg bg-gradient-to-br from-blue-400 to-sky-300 opacity-70 animate-float" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor">
      <path d="m3.5 8.5 2.8 3.2a.6.6 0 0 0 .97-.03L12.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor">
      <path d="M8 1.5 2.5 3.5v4.2c0 3.6 2.76 6.9 5.5 7.8 2.74-.9 5.5-4.2 5.5-7.8V3.5L8 1.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="m5.2 8.2 1.9 2.1 3.7-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
  );
}

function LightningIcon() {
  return (
    <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor">
      <path d="M9.2 1.5 3.5 9.1h3.7l-.4 5.4 6.7-7.6H9.7l-.5-5.4Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
  );
}


