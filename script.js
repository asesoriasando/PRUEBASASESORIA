// ============================================================
// Asesoría Integral — interacciones
// ============================================================

// Año actual en el pie
document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Aparición suave de bloques al hacer scroll
const revealables = document.querySelectorAll('.service, .stat, .step, .faq details, .form');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealables.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Formulario de contacto
// Por defecto abre el cliente de correo del visitante con el mensaje ya redactado.
// Para recibir los mensajes sin que el visitante use su correo, conecta un servicio
// como Formspree: pon aquí tu endpoint (p. ej. 'https://formspree.io/f/XXXXXX').
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = 'info@tuasesoria.es';

const form = document.getElementById('contact-form');
const status = form.querySelector('.form__status');

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  status.className = 'form__status';
  status.textContent = '';

  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const ok = field.type === 'checkbox' ? field.checked : field.checkValidity() && field.value.trim() !== '';
    field.classList.toggle('is-invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    status.classList.add('err');
    status.textContent = 'Revisa los campos marcados en rojo y acepta la política de privacidad.';
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.classList.add('ok');
      status.textContent = '¡Gracias! Hemos recibido tu consulta y te contactaremos en menos de 24 h.';
    } catch {
      status.classList.add('err');
      status.textContent = 'No se pudo enviar. Llámanos o escríbenos directamente a ' + CONTACT_EMAIL + '.';
    }
    return;
  }

  const subject = encodeURIComponent(`Consulta web: ${data.servicio}`);
  const body = encodeURIComponent(
    `Nombre: ${data.nombre}\nEmail: ${data.email}\nTeléfono: ${data.telefono || '-'}\nServicio: ${data.servicio}\n\n${data.mensaje}`
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  status.classList.add('ok');
  status.textContent = 'Se abrirá tu programa de correo con el mensaje listo para enviar.';
});
