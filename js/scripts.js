/**
 * ALM Educa - Hub de Cursos (Página Raiz)
 * UTMs, rastreamento de cliques em WhatsApp e navegação para as landing pages.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTrackingParams();
  initWhatsAppTracking();
  initCourseCardTracking();
});

/* ============================================================
   1. GESTÃO E PRESERVAÇÃO DE PARÂMETROS UTM & GCLID
   ============================================================ */
function getTrackingKeys() {
  return ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];
}

function initTrackingParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const keys = getTrackingKeys();

  keys.forEach(key => {
    if (urlParams.has(key)) {
      sessionStorage.setItem(key, urlParams.get(key));
    }
  });

  // Propaga UTMs para os links internos das landing pages
  const stored = new URLSearchParams();
  keys.forEach(key => {
    const val = sessionStorage.getItem(key);
    if (val) stored.set(key, val);
  });

  if (!stored.toString()) return;

  document.querySelectorAll('.hub-pick-card').forEach(link => {
    try {
      const url = new URL(link.href, window.location.origin);
      for (const [k, v] of stored) {
        url.searchParams.set(k, v);
      }
      link.href = url.toString();
    } catch (err) {
      console.warn('Não foi possível propagar UTMs:', err);
    }
  });
}

/* ============================================================
   2. RASTREAMENTO DE CLIQUES EM BOTÕES DO WHATSAPP
   ============================================================ */
function initWhatsAppTracking() {
  const whatsappButtons = document.querySelectorAll(
    'a[href*="wa.me"], a[href*="whatsapp.com"], .btn-whatsapp-track'
  );

  whatsappButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'conversion', {
          'send_to': 'AW-17289682652/O3KoCOql4PgcENy9rrRA',
          'event_category': 'Engagement',
          'event_label': btn.getAttribute('data-origin') || 'WhatsApp CTA'
        });
      }
    });
  });
}

/* ============================================================
   3. RASTREAMENTO DE CLIQUES NOS CARDS DE CURSO
   ============================================================ */
function initCourseCardTracking() {
  document.querySelectorAll('.hub-course-card').forEach(card => {
    card.addEventListener('click', () => {
      const course = card.getAttribute('href') || 'curso';
      if (typeof gtag === 'function') {
        gtag('event', 'select_content', {
          'event_category': 'Hub de Cursos',
          'event_label': course,
          'content_type': 'course'
        });
      }
    });
  });
}
