/**
 * ARCAN — Interatividade, Microinterações (Estilo 21st.dev), Acessibilidade e Validação
 * Arquitetura modular em JavaScript puro, otimizada para 60fps.
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasFinePointer = window.matchMedia('(pointer: fine)');

  /* ------------------------------------------------------------------------
     1. Dados da Prévia Interativa por Segmento (Amparo - SP e Região)
     ------------------------------------------------------------------------ */
  const NICHE_SPECIMENS = {
    clinicas: {
      url: 'clinicavitaamparo.com.br',
      tag: 'SSL Ativo',
      brand: 'Clínica Vita Amparo',
      navCta: 'Agendar Consulta',
      kicker: 'Odontologia & Estética Facial',
      headline: 'Atendimento humanizado no centro de Amparo.',
      desc: 'Especialistas em implantes, lentes de contato dental e ortodontia digital com avaliação agendada pelo WhatsApp.',
      cta: 'Agendar pelo WhatsApp',
      secondary: 'Ver Especialidades',
      metric1: 'Google 4,9★',
      metric1Label: 'Avaliações locais integradas',
      metric2: '1 clique',
      metric2Label: 'Direto para a recepção',
      highlights: ['Mapa e rota integrados', 'Corpo clínico com CRO', 'Convênios e horários'],
      note: 'Foco em clínicas e saúde: transmitir confiança imediata, facilitar o agendamento pelo celular e aparecer nas buscas locais do Google.'
    },
    escritorios: {
      url: 'mendesadvocacia.adv.br',
      tag: 'Alta Autoridade',
      brand: 'Mendes & Rocha Advogados',
      navCta: 'Falar com Advogado',
      kicker: 'Direito Empresarial & Trabalhista',
      headline: 'Segurança jurídica para empresas do Circuito das Águas.',
      desc: 'Consultoria preventiva, contratos e defesa trabalhista com atendimento presencial em Amparo e reuniões online.',
      cta: 'Agendar Reunião',
      secondary: 'Áreas de Atuação',
      metric1: '18 anos',
      metric1Label: 'Atuação na região',
      metric2: 'Sob medida',
      metric2Label: 'Triagem de atendimento',
      highlights: ['Apresentação dos sócios', 'Artigos informativos', 'Formulário confidencial'],
      note: 'Foco em escritórios e consultorias: estética sóbria e institucional que eleva a percepção de valor antes mesmo da primeira reunião.'
    },
    restaurantes: {
      url: 'bistroserraamparo.com.br',
      tag: 'Rápido no 4G',
      brand: 'Bistrô Serra & Mesa',
      navCta: 'Reservar Mesa',
      kicker: 'Cozinha Contemporânea em Amparo',
      headline: 'Cardápio atualizado e reservas sem intermediários.',
      desc: 'Ingredientes da região, carta de vinhos selecionada e ambiente acolhedor para almoços, jantares e eventos privativos.',
      cta: 'Ver Cardápio Digital',
      secondary: 'Como Chegar',
      metric1: 'Zero taxa',
      metric1Label: 'Reservas diretas pelo site',
      metric2: 'Leve',
      metric2Label: 'Abre em 1 segundo no celular',
      highlights: ['Cardápio filtrável', 'Horário de funcionamento', 'Localização no Google Maps'],
      note: 'Foco em gastronomia e turismo: fotos leves, cardápio legível no celular e acesso imediato a reservas e rota.'
    },
    comercios: {
      url: 'metalurgicavaleamparo.com.br',
      tag: 'SEO Regional',
      brand: 'Vale Soluções Industriais',
      navCta: 'Pedir Cotação',
      kicker: 'Usinagem & Componentes Sob Medida',
      headline: 'Precisão técnica para indústrias de Amparo e região.',
      desc: 'Catálogo completo de peças, especificações técnicas claras e canal direto para cotações B2B com o setor comercial.',
      cta: 'Solicitar Cotação Técnica',
      secondary: 'Baixar Catálogo',
      metric1: 'ISO & Qualidade',
      metric1Label: 'Certificações em destaque',
      metric2: 'B2B Direto',
      metric2Label: 'Orçamento com anexo ou SKU',
      highlights: ['Catálogo por linha', 'Estrutura fabril', 'Atendimento comercial direto'],
      note: 'Foco em comércios, distribuidoras e indústrias: organização clara do portfólio de produtos e captação rápida de cotações.'
    }
  };

  function initNicheShowcase() {
    const tabList = document.getElementById('niche-tabs');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const indicator = document.getElementById('niche-tab-indicator');
    const panel = document.getElementById('panel-showcase');
    const canvas = document.getElementById('preview-canvas');
    const noteEl = document.getElementById('preview-note');

    const fields = {
      url: document.getElementById('preview-url'),
      tag: document.getElementById('preview-tag'),
      brand: document.getElementById('preview-brand'),
      navCta: document.getElementById('preview-nav-cta'),
      kicker: document.getElementById('preview-kicker'),
      headline: document.getElementById('preview-headline'),
      desc: document.getElementById('preview-desc'),
      cta: document.getElementById('preview-cta'),
      secondary: document.getElementById('preview-secondary'),
      metric1: document.getElementById('preview-metric-1'),
      metric1Label: document.getElementById('preview-metric-1-label'),
      metric2: document.getElementById('preview-metric-2'),
      metric2Label: document.getElementById('preview-metric-2-label'),
      highlights: document.getElementById('preview-highlights')
    };

    let swapTimer = null;

    function moveIndicator(activeTab) {
      if (!indicator || !activeTab) return;
      const x = activeTab.offsetLeft;
      const y = activeTab.offsetTop;
      const width = activeTab.offsetWidth;
      const height = activeTab.offsetHeight;
      indicator.style.width = `${width}px`;
      indicator.style.height = `${height}px`;
      indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      tabList.classList.add('has-indicator');
      indicator.classList.add('is-ready');
    }

    function renderNiche(key, { updateUrl = true, animate = true } = {}) {
      const data = NICHE_SPECIMENS[key];
      if (!data) return;

      let activeTab = null;
      tabs.forEach((tab) => {
        const isActive = tab.dataset.niche === key;
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        if (isActive) {
          activeTab = tab;
          if (panel) panel.setAttribute('aria-labelledby', tab.id);
        }
      });

      if (activeTab) moveIndicator(activeTab);

      const applyContent = () => {
        if (fields.url) fields.url.textContent = data.url;
        if (fields.tag) fields.tag.textContent = data.tag;
        if (fields.brand) fields.brand.textContent = data.brand;
        if (fields.navCta) fields.navCta.textContent = data.navCta;
        if (fields.kicker) fields.kicker.textContent = data.kicker;
        if (fields.headline) fields.headline.textContent = data.headline;
        if (fields.desc) fields.desc.textContent = data.desc;
        if (fields.cta) fields.cta.textContent = data.cta;
        if (fields.secondary) fields.secondary.textContent = data.secondary;
        if (fields.metric1) fields.metric1.textContent = data.metric1;
        if (fields.metric1Label) fields.metric1Label.textContent = data.metric1Label;
        if (fields.metric2) fields.metric2.textContent = data.metric2;
        if (fields.metric2Label) fields.metric2Label.textContent = data.metric2Label;
        if (noteEl) noteEl.textContent = data.note;

        if (fields.highlights) {
          fields.highlights.replaceChildren(
            ...data.highlights.map((item) => {
              const span = document.createElement('span');
              span.textContent = item;
              return span;
            })
          );
        }
      };

      if (swapTimer) {
        clearTimeout(swapTimer);
        swapTimer = null;
      }

      if (animate && canvas && !prefersReducedMotion.matches) {
        canvas.classList.add('is-swapping');
        swapTimer = window.setTimeout(() => {
          applyContent();
          canvas.classList.remove('is-swapping');
        }, 125);
      } else {
        applyContent();
      }

      if (updateUrl && window.history && window.location.protocol !== 'file:') {
        const url = new URL(window.location.href);
        url.searchParams.set('segmento', key);
        window.history.replaceState(null, '', url.toString());
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        renderNiche(tab.dataset.niche, { updateUrl: true, animate: true });
      });

      tab.addEventListener('keydown', (event) => {
        let targetIndex = null;
        if (event.key === 'ArrowRight') targetIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') targetIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') targetIndex = 0;
        if (event.key === 'End') targetIndex = tabs.length - 1;

        if (targetIndex !== null) {
          event.preventDefault();
          const nextTab = tabs[targetIndex];
          nextTab.focus();
          renderNiche(nextTab.dataset.niche, { updateUrl: true, animate: true });
        }
      });
    });

    const syncActiveIndicator = () => {
      const current = tabList.querySelector('[aria-selected="true"]');
      if (current) moveIndicator(current);
    };

    const params = new URLSearchParams(window.location.search);
    const initialNiche = params.get('segmento');
    if (initialNiche && NICHE_SPECIMENS[initialNiche]) {
      renderNiche(initialNiche, { updateUrl: false, animate: false });
    } else {
      syncActiveIndicator();
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(syncActiveIndicator);
      ro.observe(tabList);
    } else {
      window.addEventListener('resize', syncActiveIndicator);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncActiveIndicator);
    }
  }

  /* ------------------------------------------------------------------------
     2. Efeitos Interativos 21st.dev (Hero Spotlight, Cards Spotlight, 3D Tilt, Magnetic)
     ------------------------------------------------------------------------ */
  function initInteractiveEffects() {
    const isTouchPointer = (event) => event.pointerType === 'touch';

    // 2a. Spotlight interativo no Hero (iluminação suave, sem movimento vestibular)
    const heroStage = document.getElementById('hero-stage');
    if (heroStage) {
      heroStage.addEventListener('pointermove', (event) => {
        if (isTouchPointer(event)) return;
        const rect = heroStage.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        heroStage.style.setProperty('--hx', `${x.toFixed(1)}px`);
        heroStage.style.setProperty('--hy', `${y.toFixed(1)}px`);
      });
    }

    // 2b. Spotlight hover nos cards (Bento, Soluções, Processo e Formulário)
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        if (isTouchPointer(event)) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
        card.style.setProperty('--spot-opacity', '1');
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--spot-opacity', '0');
      });
    });

    // 2c. 3D Perspective Tilt + Brilho Especular no Mockup do Hero
    const tiltStage = document.getElementById('tilt-stage');
    const showcaseCard = document.getElementById('panel-showcase');
    if (tiltStage && showcaseCard) {
      const MAX_TILT = 4;

      tiltStage.addEventListener('pointermove', (event) => {
        if (isTouchPointer(event)) return;
        const rect = showcaseCard.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

        showcaseCard.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        showcaseCard.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        showcaseCard.style.setProperty('--glare-opacity', '1');

        if (!prefersReducedMotion.matches) {
          const rotateY = (px - 0.5) * (MAX_TILT * 2);
          const rotateX = (0.5 - py) * (MAX_TILT * 2);
          showcaseCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        }
      });

      tiltStage.addEventListener('pointerleave', () => {
        showcaseCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
        showcaseCard.style.setProperty('--glare-opacity', '0');
      });
    }

    // 2d. Leve atração magnética nos botões principais
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      const STRENGTH = 4.5;

      btn.addEventListener('pointermove', (event) => {
        if (isTouchPointer(event) || prefersReducedMotion.matches) return;
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        btn.style.transform = `translate3d(${(dx * STRENGTH).toFixed(1)}px, ${(dy * STRENGTH).toFixed(1)}px, 0)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Barra de Progresso de Leitura (Compositor scaleX via rAF)
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const progressEl = document.getElementById('scroll-progress');
    if (!progressEl) return;

    let ticking = false;

    function updateProgress() {
      ticking = false;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.setProperty('--scroll-progress', ratio.toFixed(4));
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );

    updateProgress();
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Suave + Contador Animado de Performance (99)
     ------------------------------------------------------------------------ */
  function animateCount(el, target) {
    if (prefersReducedMotion.matches) {
      el.textContent = String(target);
      return;
    }

    const startVal = Math.max(0, target - 28);
    const duration = 900;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = String(current);
      if (elapsed < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  function initScrollReveal() {
    const elements = Array.from(document.querySelectorAll('.reveal-on-scroll'));
    if (elements.length === 0) return;

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          target.classList.add('is-visible');

          const counter = target.querySelector('[data-count-target]');
          if (counter && !counter.dataset.counted) {
            counter.dataset.counted = 'true';
            animateCount(counter, Number(counter.dataset.countTarget));
          }

          observer.unobserve(target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Controle Acessível de Pausa do Marquee de Segmentos
     ------------------------------------------------------------------------ */
  function initMarqueeControl() {
    const marquee = document.getElementById('sectors-marquee');
    const toggleBtn = document.getElementById('marquee-toggle');
    if (!marquee || !toggleBtn) return;

    const pauseIcon = toggleBtn.querySelector('.icon-pause');
    const playIcon = toggleBtn.querySelector('.icon-play');

    toggleBtn.addEventListener('click', () => {
      const paused = marquee.classList.toggle('is-paused');
      toggleBtn.setAttribute('aria-pressed', String(paused));
      toggleBtn.setAttribute(
        'aria-label',
        paused ? 'Retomar rolagem de segmentos' : 'Pausar rolagem de segmentos'
      );
      if (pauseIcon) pauseIcon.hidden = paused;
      if (playIcon) playIcon.hidden = !paused;
    });
  }

  /* ------------------------------------------------------------------------
     6. Gaveta de Navegação Mobile (Teclado, Focus Trap e Escape)
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('drawer-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');

    if (!toggleBtn || !closeBtn || !drawer || !backdrop) return;

    let closeTimer = null;

    function openDrawer() {
      if (closeTimer) clearTimeout(closeTimer);
      drawer.hidden = false;
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      toggleBtn.setAttribute('aria-expanded', 'true');

      requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        closeBtn.focus();
      });
    }

    function closeDrawer({ restoreFocus = true } = {}) {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      toggleBtn.setAttribute('aria-expanded', 'false');

      closeTimer = window.setTimeout(() => {
        drawer.hidden = true;
        backdrop.hidden = true;
      }, prefersReducedMotion.matches ? 0 : 280);

      if (restoreFocus) toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', () => closeDrawer({ restoreFocus: true }));
    backdrop.addEventListener('click', () => closeDrawer({ restoreFocus: true }));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrawer({ restoreFocus: false }));
    });

    document.addEventListener('keydown', (event) => {
      if (drawer.hidden) return;

      if (event.key === 'Escape') {
        closeDrawer({ restoreFocus: true });
        return;
      }

      if (event.key === 'Tab') {
        const focusables = drawer.querySelectorAll('button, a[href]');
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Estado do Header e Link Ativo (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initHeaderAndScrollSpy() {
    const header = document.querySelector('.site-header');
    const hero = document.querySelector('.hero');
    const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));

    if (header && hero && 'IntersectionObserver' in window) {
      const sentinelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            header.classList.toggle('is-scrolled', !entry.isIntersecting);
          });
        },
        { rootMargin: '-80px 0px 0px 0px', threshold: 0.95 }
      );
      sentinelObserver.observe(hero);
    }

    if (navLinks.length > 0 && 'IntersectionObserver' in window) {
      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              if (link.getAttribute('href') === activeHref) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     8. Pré-seleção de Serviço pelos Cards de Soluções
     ------------------------------------------------------------------------ */
  function initServicePreselect() {
    const triggers = document.querySelectorAll('[data-select-service]');
    const selectEl = document.getElementById('servico');
    const nameInput = document.getElementById('nome');

    if (!selectEl || triggers.length === 0) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const value = trigger.getAttribute('data-select-service');
        if (value) {
          selectEl.value = value;
          selectEl.removeAttribute('aria-invalid');
          const errEl = document.getElementById('erro-servico');
          if (errEl) errEl.textContent = '';
        }
        window.setTimeout(() => {
          if (nameInput && hasFinePointer.matches) {
            nameInput.focus({ preventScroll: true });
          }
        }, 320);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Acordeão de Dúvidas Frequentes (Animação Fluida CSS Grid)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const container = document.getElementById('faq-accordion');
    if (!container) return;

    const items = Array.from(container.querySelectorAll('.faq-item'));

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        items.forEach((otherItem) => {
          if (otherItem === item) return;
          otherItem.classList.remove('is-open');
          const otherTrigger = otherItem.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Máscara de Telefone (BR) e Validação Completa do Formulário
     ------------------------------------------------------------------------ */
  function formatBrazilianPhone(rawValue) {
    const digits = rawValue.replace(/\D/g, '').slice(0, 11);
    if (digits.length === 0) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = document.getElementById('submit-btn');
    const submitLabelEl = submitBtn ? submitBtn.querySelector('span') || submitBtn : null;
    const feedbackEl = document.getElementById('form-feedback');
    const phoneInput = document.getElementById('whatsapp');
    let isDirty = false;
    let isSubmitting = false;

    const validators = {
      nome(value) {
        if (value.trim().length < 2) {
          return 'Informe seu nome para sabermos como falar com você.';
        }
        return '';
      },
      empresa(value) {
        if (value.trim().length < 2) {
          return 'Informe o nome da sua empresa ou projeto.';
        }
        return '';
      },
      whatsapp(value) {
        const digits = value.replace(/\D/g, '');
        if (digits.length < 10) {
          return 'Digite um WhatsApp ou telefone válido com DDD, como (19) 99999-0000.';
        }
        return '';
      },
      email(value) {
        const trimmed = value.trim();
        if (!trimmed) return '';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(trimmed)) {
          return 'Verifique o formato do e-mail, como nome@empresa.com.br.';
        }
        return '';
      },
      servico(value) {
        if (!value) {
          return 'Selecione o tipo de projeto que você procura.';
        }
        return '';
      },
      mensagem(value) {
        if (value.trim().length < 10) {
          return 'Conte em uma frase o que sua empresa precisa (mínimo de 10 caracteres).';
        }
        return '';
      }
    };

    function setFieldError(field, message) {
      const errorEl = document.getElementById(`erro-${field.name}`);
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
      } else {
        field.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
      }
    }

    function validateField(field) {
      const rule = validators[field.name];
      if (!rule) return true;
      const errorMsg = rule(field.value);
      setFieldError(field, errorMsg);
      return errorMsg === '';
    }

    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = formatBrazilianPhone(phoneInput.value);
      });
    }

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        isDirty = true;
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });

      field.addEventListener('blur', () => {
        if (field.value.trim() !== '') {
          validateField(field);
        }
      });
    });

    window.addEventListener('beforeunload', (event) => {
      if (isDirty && !isSubmitting) {
        event.preventDefault();
        event.returnValue = '';
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const fields = Array.from(form.querySelectorAll('input, select, textarea'));
      let firstInvalidField = null;

      fields.forEach((field) => {
        const valid = validateField(field);
        if (!valid && !firstInvalidField) {
          firstInvalidField = field;
        }
      });

      if (firstInvalidField) {
        firstInvalidField.focus();
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      const originalLabel = submitLabelEl ? submitLabelEl.textContent : 'Enviar Pedido de Orçamento';
      if (submitLabelEl) submitLabelEl.textContent = 'Enviando…';

      const formData = {
        nome: form.nome.value.trim(),
        empresa: form.empresa.value.trim(),
        whatsapp: form.whatsapp.value.trim(),
        email: form.email.value.trim(),
        servico: form.servico.value,
        mensagem: form.mensagem.value.trim()
      };

      const whatsappSummary = encodeURIComponent(
        `Olá, equipe ARCAN! Meu nome é ${formData.nome}, da empresa ${formData.empresa}.\n` +
        `Interesse: ${formData.servico}\n` +
        `Contato: ${formData.whatsapp}${formData.email ? ` | ${formData.email}` : ''}\n` +
        `Resumo: ${formData.mensagem}`
      );

      window.setTimeout(() => {
        isSubmitting = false;
        isDirty = false;
        submitBtn.disabled = false;
        if (submitLabelEl) submitLabelEl.textContent = originalLabel;

        if (feedbackEl) {
          feedbackEl.hidden = false;
          feedbackEl.replaceChildren();

          const title = document.createElement('strong');
          title.textContent = `Pedido recebido, ${formData.nome}.`;

          const text = document.createElement('p');
          text.textContent =
            `Registramos os dados da ${formData.empresa} para “${formData.servico}”. ` +
            'Em breve entraremos em contato pelo WhatsApp informado.';

          const waLink = document.createElement('a');
          waLink.href = `https://wa.me/5519999990000?text=${whatsappSummary}`;
          waLink.target = '_blank';
          waLink.rel = 'noopener noreferrer';
          waLink.textContent = 'Quer agilizar? Enviar este resumo direto no WhatsApp';

          feedbackEl.append(title, text, waLink);
        }

        form.reset();
      }, 450);
    });
  }

  /* ------------------------------------------------------------------------
     11. Ano Atual Formatado via Intl.DateTimeFormat
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (!yearEl) return;
    yearEl.textContent = new Intl.DateTimeFormat('pt-BR', { year: 'numeric' }).format(new Date());
  }

  /* Inicialização */
  document.addEventListener('DOMContentLoaded', () => {
    initNicheShowcase();
    initInteractiveEffects();
    initScrollProgress();
    initScrollReveal();
    initMarqueeControl();
    initMobileDrawer();
    initHeaderAndScrollSpy();
    initServicePreselect();
    initFaqAccordion();
    initContactForm();
    initFooterYear();
  });
})();
