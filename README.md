# Servifosas Nahuelbuta

Landing page estática (Next.js App Router + Tailwind CSS v4), sin base de datos, lista para desplegar en Vercel vía GitHub.

## Instalación local

```bash
npm install
npm run dev
```

## Estructura

```
app/
  layout.tsx      -> metadata SEO + carga de fuentes
  page.tsx         -> integra todas las secciones
  globals.css      -> tokens de diseño (@theme de Tailwind v4)
components/
  RouteDiagram.tsx      -> elemento firma: diagrama de ruta fosa -> camión -> planta
  Navbar.tsx
  HeroSection.tsx
  AboutUs.tsx
  ServicesGrid.tsx
  FleetAndEquipment.tsx
  TrustBadge.tsx
  Footer.tsx
```

## Notas de diseño

En vez del clásico azul-corporativo-con-gradiente, el sitio se apoya en el lenguaje visual
de un documento técnico de infraestructura sanitaria: paleta petróleo/verde bosque/ámbar de
señalética industrial, tipografía técnica (Archivo + IBM Plex Sans + IBM Plex Mono para cifras),
y un diagrama de ruta punteado (fosa → camión → planta de tratamiento) como elemento firma,
reutilizado en el Hero. La franja de confianza usa un sello circular punteado que evoca un
timbre de resolución sanitaria.

## Pendiente de verificar antes de producción

- No tengo 100% certeza de que `next@15.1.0`, `react@19` y `tailwindcss@4.0.0` sean las
  versiones estables más recientes disponibles al momento en que ejecutes `npm install`;
  te recomiendo correr `npm install next@latest react@latest react-dom@latest tailwindcss@latest`
  y revisar el changelog si algo no coincide.
- El logo es solo texto por ahora, tal como se pidió en el prompt.
- Los teléfonos y el correo están tomados directamente del contenido que entregaste; no los
  verifiqué por otra vía.
