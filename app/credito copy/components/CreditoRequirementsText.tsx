export function CreditoRequirementsText() {
  const title = "Requisitos para solicitar tu Crédito Empresarial";
  const personaOptions = [
    "Persona Moral",
    "Persona Física con Actividad Empresarial",
  ];
  const requirements = [
    "3 meses de operación",
    "Acta constitutiva",
    "Contraseña SAT vigente y RFC",
    "Inscripción al Registro Público de Propiedad y Comercio",
    "INE vigente y tener de 25 a 75 años de edad",
    "Comprobante de domicilio",
  ];
  const cta = {
    label: "Contratar crédito",
    href: "/mi/registro/tipo-cuenta?producto=credito",
  };

  return (
    <section aria-labelledby="requisitos-title" className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 id="requisitos-title" className="text-2xl font-semibold text-slate-950">
          {title}
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          {personaOptions.join(" • ")}
        </p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-800">
          {requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-8">
          <a href={cta.href} className="text-blue-700 underline">
            {cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}





