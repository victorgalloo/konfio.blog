Copiar a otro proyecto (Next.js App Router)

1) Copia la carpeta `app/exported/credito` completa (incluye `components/` y `page.tsx`) a tu proyecto destino dentro de `app/`.

2) Asegúrate de tener Tailwind (o ajusta las clases utilitarias a tu CSS). Este snippet usa clases utilitarias tal cual.

3) Abre `http://localhost:3000/exported/credito` en el proyecto destino.

Notas:
- El contenido es estático; formularios, tabs y sliders son decorativos (sin lógica JS).
- Si no usas App Router, crea `pages/exported/credito.tsx` e importa los componentes desde una carpeta `components/` equivalente.
- Si deseas optimizar imágenes, reemplaza `<img />` por `next/image` según tu configuración.


