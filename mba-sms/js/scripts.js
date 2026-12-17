/**
 * MBA SMS Óleo e Gás - Versão 2 (Imersiva com Plataforma Offshore)
 * Efeitos: Parallax Suave no Fundo, Google Ads Tracking, FormSubmit com Timeout Seguro
 */

document.addEventListener('DOMContentLoaded', () => {
  initTrackingParams();
  initAccordion();
  initWhatsAppTracking();
  initShareCopy();
  initCheckoutTracking();
});

/* ============================================================
   1. FUNDO ESTÁTICO (FIXO SEM MOVIMENTO AO ROLAR O MOUSE)
   ============================================================ */
function initParallaxBackground() {
  // Fundo 100% estático conforme solicitação
}

/* ============================================================
   2. GESTÃO E PRESERVAÇÃO DE PARÂMETROS UTM & GCLID
   ============================================================ */
function initTrackingParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];

  trackingKeys.forEach(key => {
    if (urlParams.has(key)) {
      sessionStorage.setItem(key, urlParams.get(key));
    }
  });
}

function getStoredTrackingParams() {
  const params = new URLSearchParams();
  const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];

  trackingKeys.forEach(key => {
    const val = sessionStorage.getItem(key);
    if (val) params.set(key, val);
  });

  return params;
}

/* ============================================================
   3. ACORDEÃO PARA A GRADE CURRICULAR (UX MOBILE-FIRST)
   ============================================================ */
function initAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ============================================================
   6. RASTREAMENTO DE CLIQUES NO CHECKOUT / CTA DE CONVERSÃO
   ============================================================ */
function initCheckoutTracking() {
  const checkoutLinks = document.querySelectorAll('a[href*="voompcreators.com.br"], .checkout-track');

  // Propaga UTM/gclid da sessao para o link do checkout
  const storedParams = getStoredTrackingParams();
  if (storedParams.toString()) {
    checkoutLinks.forEach(link => {
      try {
        const url = new URL(link.href);
        for (const [k, v] of storedParams) {
          url.searchParams.set(k, v);
        }
        link.href = url.toString();
      } catch (err) {
        console.warn('Não foi possível propagar UTMs no link:', err);
      }
    });
  }

  checkoutLinks.forEach(link => {
    link.addEventListener('click', () => {
      const origin = link.getAttribute('data-origin') || 'CTA Checkout';

      if (typeof gtag === 'function') {
        // Evento de intencao de compra (GA4 + Google Ads)
        gtag('event', 'begin_checkout', {
          'event_category': 'Ecommerce',
          'event_label': origin,
          'currency': 'BRL',
          'value': 2480.00,
          'items': [{
            'item_id': 'MBA-SMS-OG',
            'item_name': 'MBA SMS na Indústria de Petróleo e Gás Natural',
            'price': 2480.00,
            'quantity': 1
          }]
        });

        gtag('event', 'conversion', {
          'send_to': 'AW-17289682652/dif2COrE4_gcENy9rrRA',
          'event_category': 'Checkout',
          'event_label': origin
        });
      }
    });
  });
}

/* ============================================================
   4. RASTREAMENTO DE CLIQUES EM BOTÕES DO WHATSAPP
   ============================================================ */
function initWhatsAppTracking() {
  const whatsappButtons = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"], .btn-whatsapp-track');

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
   5. COPIAR RESUMO PARA COMPARTILHAMENTO (WHATSAPP & TELEGRAM)
   ============================================================ */
function initShareCopy() {
  const btn = document.getElementById('btnCopyShare');
  const btnText = document.getElementById('copyBtnText');
  if (!btn) return;

  const shareText = `🎓 *MBA SMS na Indústria de Petróleo e Gás Natural*\n\nPós-Graduação 100% Online com *Curso Aprovado pelo MEC* e Certificação Oficial Anhanguera.\nAulas com ex-auditores da ANP e doutores da COPPE/UFRJ.\n\n💳 *Investimento:*\n12x de R$ 248,00 (ou R$ 2.480,00 à vista) no cartão, Pix ou boleto.\n⚡ *Início imediato:* comprou, começou.\n\nConfira a grade completa e inscreva-se:\n👉 https://cursos.almeduca.com/`;

  btn.addEventListener('click', () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(shareText).then(() => {
        if (btnText) btnText.textContent = '✓ Resumo Copiado!';
        btn.style.background = 'rgba(16, 185, 129, 0.25)';
        btn.style.borderColor = '#10B981';
        setTimeout(() => {
          if (btnText) btnText.textContent = 'Copiar Resumo';
          btn.style.background = '';
          btn.style.borderColor = '';
        }, 3000);
      }).catch(() => {
        prompt('Copie o texto de compartilhamento:', shareText);
      });
    } else {
      prompt('Copie o texto de compartilhamento:', shareText);
    }
  });
}


