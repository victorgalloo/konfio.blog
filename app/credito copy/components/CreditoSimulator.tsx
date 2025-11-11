'use client';

import { useMemo, useState } from 'react';
import MagneticButton from './MagneticButton';

export function CreditoSimulator() {
  const [amountInput, setAmountInput] = useState<string>('250,000');
  const [months, setMonths] = useState<number>(24);

  const amount = useMemo(() => {
    const cleaned = amountInput.replace(/[^\d]/g, '');
    return Number(cleaned || 0);
  }, [amountInput]);

  const monthlyRate = 0.021; // 2.1% mensual estimado para simulación

  const { monthlyPayment, totalPayable } = useMemo(() => {
    if (!amount || !months) return { monthlyPayment: 0, totalPayable: 0 };
    const i = monthlyRate;
    const pow = Math.pow(1 + i, months);
    const cuota = (amount * i * pow) / (pow - 1);
    const total = cuota * months;
    return { monthlyPayment: Math.round(cuota), totalPayable: Math.round(total) };
  }, [amount, months]);

  const mxn = useMemo(
    () => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }),
    []
  );

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">SIMULADOR</p>
            <h2 className="mt-2 headline">Simula tu crédito en minutos</h2>
            <p className="mt-4 lead max-w-2xl">
              Conoce un estimado de tu mensualidad y plazo. Sin compromisos y sin afectar tu historial.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg" className="btn btn-primary btn-glow glow-ring">
                Simular ahora
              </MagneticButton>
              <a href="http://api.whatsapp.com/send?phone=524779083304" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Asesoría por WhatsApp
              </a>
            </div>
          </div>
          <div className="glass-card">
            <form className="grid gap-5">
              <div>
                <label htmlFor="monto" className="block text-sm font-medium text-slate-700">Monto solicitado</label>
                <div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-200">
                  <span className="text-slate-500">$</span>
                  <input
                    id="monto"
                    type="text"
                    inputMode="numeric"
                    placeholder="250,000"
                    className="ml-2 w-full bg-transparent outline-none placeholder:text-slate-400"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    aria-describedby="monto-help"
                  />
                </div>
                <p id="monto-help" className="mt-1 text-xs text-slate-500">Ejemplo: 250,000</p>
              </div>
              <div>
                <label htmlFor="plazo" className="block text-sm font-medium text-slate-700">Plazo</label>
                <div className="mt-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-200">
                  <select
                    id="plazo"
                    className="w-full bg-transparent outline-none"
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                  >
                    <option value={12}>12 meses</option>
                    <option value={18}>18 meses</option>
                    <option value={24}>24 meses</option>
                    <option value={36}>36 meses</option>
                  </select>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Estimado</p>
                <p className="mt-1">Mensualidad aproximada: <span className="font-semibold text-blue-700">{mxn.format(monthlyPayment)}</span></p>
                <p>Total a pagar: <span className="font-medium">{mxn.format(totalPayable)}</span></p>
                <p className="text-slate-500">Cálculo con fines informativos. La oferta final puede variar.</p>
              </div>
              <MagneticButton href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg" className="btn btn-primary btn-glow glow-ring justify-center">
                Continuar con mi simulación
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


