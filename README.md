# Velaro

Proyecto personal: la web de un negocio de limpieza de exteriores que no está en marcha. Se puede ver en [velaroexterior.es](https://velaroexterior.es).

![Página de inicio](docs/inicio.jpg)

## Qué incluye

- **Calculadora de precios** por superficie, cantidad y urgencia.
- **Tres idiomas** (español, inglés y ruso), cada uno con su propia URL.
- **Contacto por WhatsApp** con el mensaje ya escrito.
- **SEO local:** datos estructurados JSON-LD, sitemap, `hreflang` e imagen para redes sociales.
- **Versión móvil** con una barra de contacto fija.

## Tecnologías

Next.js 15 (App Router), React 19, TypeScript, next-intl, Framer Motion y CSS Modules. Se despliega en Vercel.

## Ejecutar en local

Necesitas Node.js 20 o superior.

```bash
git clone https://github.com/Julia-proj/velaro.git
cd velaro
npm install
npm run dev
```

La web se abre en `http://localhost:3000`.

## Tests

`npm test` comprueba con Vitest el cálculo del precio y que los tres idiomas tienen los mismos textos. GitHub Actions lo ejecuta en cada push.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Textos de los tres idiomas | `src/messages/` |
| Tarifas y cálculo del precio | `src/lib/pricing.ts` |
| Teléfono, email y zonas de servicio | `src/lib/site.ts` |
| Secciones de la página | `src/components/` |
