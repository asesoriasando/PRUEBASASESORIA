# Web — Asesoría Integral

Web estática (HTML + CSS + JavaScript, sin dependencias) para una asesoría integral: fiscal, contable, laboral y jurídica.

## Archivos

- `index.html` — contenido de la web (textos, servicios, preguntas frecuentes, contacto).
- `styles.css` — diseño. Los colores de marca están al principio, en `:root`.
- `script.js` — menú móvil, animaciones y formulario de contacto.

## Verla en local

Abre `index.html` en el navegador.

## Personalizar

1. **Nombre y logo**: busca `Asesoría Integral` en `index.html` y cámbialo por el nombre real.
2. **Datos de contacto**: dirección, teléfono, email y horario en la sección `#contacto`, y `CONTACT_EMAIL` en `script.js`.
3. **Cifras** de la sección "Nosotros" (años, clientes…): ajústalas a los datos reales.
4. **Colores y letra**: escala de grises `--gray-50` a `--gray-950`, color principal `--primary` (gris 600) y `--font` (Verdana) al inicio de `styles.css`.
5. **Formulario**: por defecto abre el correo del visitante. Para recibir los mensajes directamente, crea un formulario gratuito en Formspree y pega el endpoint en `FORM_ENDPOINT` (`script.js`).
6. **Textos legales**: enlaza en el pie el aviso legal, la política de privacidad y la de cookies (obligatorios en España: LSSI y RGPD).

## Publicar gratis con GitHub Pages

En GitHub: *Settings → Pages → Branch* → elige la rama y la carpeta `/ (root)` → *Save*.
