export function CreditoAccordion() {
  return (
    <section className="container md-only:w-8/12 xl-up:px-16 py-[36px] lg-up:py-10">
      <div className="bg-ne-light-weak rounded-2xl p-6 lg-up:p-8">
        <div className="text-center lg-up:px-48 mb-6 lg-up:mb-12">
          <h3 className="font-semibold text-ne-dark-strong md-up:text-xl">Intereses y comisiones - Crédito Empresarial</h3>
        </div>

        <div className="flex justify-evenly mb-8 lg-up:mb-12">
          <button className="font-semibold text-ne-dark-strong border-b-2 border-ne-dark-strong">Credito pyme (PM)</button>
          <button className="font-semibold text-ne-medium-weak">Persona Física con Actividad Empresarial (PFAE)</button>
        </div>

        <div className="mb-8 lg-up:mb-16">
          <div className="lg-up:flex lg-up:justify-start lg-up:align-center">
            <div className="lg-up:w-1/3 text-center lg-up:border-r-2 lg-up:pr-9 border-ne-medium-strong">
              <p className="font-bold text-[17px] leading-4 mb-5">CAT promedio</p>
              <div className="font-bold text-[32px] text-gradient-primary leading-6">60.0%</div>
              <p className="font-bold text-primary mb-4">sin IVA</p>
              <p className="text-[9px] text-ne-medium-weak md-down:mb-8">Costo Anual Total del producto</p>
            </div>
            <div className="re-co-body1 text-ne-dark-strong lg-up:pl-9">
              <p className="text-sm text-ne-dark-strong">
                <span className="text-base font-bold text-neutral-black pb-4">
                  Tasa promedio ponderada anual: 42.70%. Tasa fija. Fecha de cálculo: 28 de octubre de 2025. Vigencia del 1 de noviembre de 2025 al 30 de abril de 2026.
                </span>
              </p>
              <p className="text-sm text-ne-dark-strong mt-2">El cálculo del CAT es para fines informativos y de comparación. Crédito sujeto a aprobación.</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-base font-bold text-ne-medium-weak pb-4">Costos y comisiones</p>
          <div className="py-4 lg-up:py-6 mb-6 overflow-x-auto border-b-2 border-ne-medium-strong">
            <table className="min-w-[640px] w-full">
              <thead className="text-sm font-bold text-ne-medium-weak">
                <tr className="text-left">
                  <th className="pb-4 pr-7">Concepto</th>
                  <th className="pb-4 pr-7">Evento</th>
                  <th className="pb-4 pr-7">Periodicidad</th>
                  <th className="pb-4 pr-7">Monto o porcentaje</th>
                </tr>
              </thead>
              <tbody className="lg-up:text-sm text-ne-dark-strong">
                <tr>
                  <td className="pb-4 pr-7 align-top">Contratación o apertura</td>
                  <td className="pb-4 pr-7 align-top">Por la contratación del crédito.</td>
                  <td className="pb-4 pr-7 align-top">Se cobrará a la fecha de firma o contratación.</td>
                  <td className="pb-4 pr-7 align-top">1% sobre el monto crédito</td>
                </tr>
                <tr>
                  <td className="pb-4 pr-7 align-top">Disposición de crédito</td>
                  <td className="pb-4 pr-7 align-top">Por disponer del crédito otorgado.</td>
                  <td className="pb-4 pr-7 align-top">Se cobrará por evento</td>
                  <td className="pb-4 pr-7 align-top">5% para el primer crédito y 3.5% para recurrentes sobre el monto de crédito.</td>
                </tr>
                <tr>
                  <td className="pb-4 pr-7 align-top">Administración o manejo de cuenta</td>
                  <td className="pb-4 pr-7 align-top">Gastos por gestión, administración y/u operación del crédito.</td>
                  <td className="pb-4 pr-7 align-top">Se cobrará mensual.</td>
                  <td className="pb-4 pr-7 align-top">$250.00 MXN</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}


