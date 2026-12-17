# Requena Office — sitio editable con Pages CMS

Proyecto Astro. El diseño es idéntico al sitio HTML anterior; el contenido se edita desde Pages CMS, sin tocar código.

## Poner en marcha (una sola vez)
1. Subir esta carpeta (`astro-site`) a un repositorio de GitHub.
2. En Netlify: *Add new site → Import from Git*. Build command `npm run build`, publish directory `dist`.
3. En https://pagescms.org entrar con GitHub y abrir el repositorio: aparecen **Proyectos**, **Páginas libres**, **Menú**, **Datos del sitio** y **Frase de la home**.

## Qué se edita
- **Proyectos**: crear uno nuevo = nueva página (`nombre.html` y `nombre-cat.html`), con su vignette en Proyectos y su foto en la home. Las fotos subidas se optimizan solas.
- **Menú**: textos y enlaces del menú, el pie y el menú móvil.
- **Páginas libres**: Office se edita por bloques.

## Páginas libres
Office, ¿Dígame?, Redonda y Privacidad se editan en **Páginas libres**. Para crear una página nueva: *New entry*, y añadir sus bloques (foto, introducción, personas, texto legal…). Luego se añade su enlace en **Menú**.
Los estantes y el reloj de ¿Dígame? son ilustración fija; sus textos y botones sí se editan.

## En local
`npm install` y `npm run dev`.
