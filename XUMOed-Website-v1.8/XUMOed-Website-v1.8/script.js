(function () {
const locale = document.documentElement.lang;
const messages = {
  "Open navigation": {
    "uz": "Menyuni ochish",
    "ru": "Открыть меню"
  },
  "Close navigation": {
    "uz": "Menyuni yopish",
    "ru": "Закрыть меню"
  },
  "Search results": {
    "uz": "Natijalar soni",
    "ru": "Найдено учебных заведений"
  },
  "No institutions match that search. Try a different name or clear the filter.": {
    "uz": "Mos o‘quv yurti topilmadi. Boshqa nomni kiriting yoki filtrni tozalang.",
    "ru": "Ничего не найдено. Измените запрос или сбросьте фильтр."
  },
  "How can we help?": {
    "uz": "Sizga qanday yordam kerak?",
    "ru": "Чем вам помочь?"
  },
  "We’ll add your selection to the form. Tell us how to reach you and what you’d like to know.": {
    "uz": "Tanlovingizni shaklga kiritamiz. Savolingizni va siz bilan qanday bog‘lanishimiz mumkinligini yozing.",
    "ru": "Мы перенесём ваш выбор в форму. Оставьте контакты и напишите, что хотите уточнить."
  },
  "Tell us about your plans and how to reach you.": {
    "uz": "Rejalaringiz va siz bilan qanday bog‘lanishimiz mumkinligini yozing.",
    "ru": "Расскажите о планах и оставьте контакты для связи."
  },
  "XUMOed Global — consultation enquiry": {
    "uz": "XUMOed Global — maslahat uchun so‘rov",
    "ru": "XUMOed Global — запрос на консультацию"
  },
  "Name": {
    "uz": "Ism",
    "ru": "Имя"
  },
  "Phone / WhatsApp": {
    "uz": "Telefon / WhatsApp",
    "ru": "Телефон / WhatsApp"
  },
  "Email": {
    "uz": "Elektron pochta",
    "ru": "Электронная почта"
  },
  "Not provided": {
    "uz": "Ko‘rsatilmagan",
    "ru": "Не указано"
  },
  "Pathway": {
    "uz": "Yo‘nalish",
    "ru": "Направление"
  },
  "Destination": {
    "uz": "Mamlakat",
    "ru": "Страна"
  },
  "Services": {
    "uz": "Xizmatlar",
    "ru": "Услуги"
  },
  "Message": {
    "uz": "Xabar",
    "ru": "Сообщение"
  },
  "Enter your name.": {
    "uz": "Ismingizni kiriting.",
    "ru": "Укажите имя."
  },
  "Enter a phone number with 7 to 15 digits.": {
    "uz": "7 dan 15 tagacha raqamdan iborat telefon raqamini kiriting.",
    "ru": "Введите номер телефона от 7 до 15 цифр."
  },
  "Send consultation request": {
    "uz": "So‘rov yuborish",
    "ru": "Отправить запрос"
  },
  "Sending…": {
    "uz": "Yuborilmoqda…",
    "ru": "Отправляем…"
  },
  "Resend emails your enquiry to XUMOed so we can reply. Leave out passport and payment details.": {
    "uz": "Sizga javob bera olishimiz uchun Resend so‘rovingizni XUMOed jamoasiga elektron pochta orqali yuboradi. Pasport va to‘lov ma’lumotlarini kiritmang.",
    "ru": "Сервис Resend отправит вашу заявку команде XUMOed по электронной почте, чтобы мы могли вам ответить. Не указывайте паспортные и платёжные данные."
  },
  "We couldn’t confirm submission. Your details are still here. Retry or use email.": {
    "uz": "So‘rov yuborilganini tasdiqlay olmadik. Ma’lumotlaringiz shaklda qoldi. Qayta urinib ko‘ring yoki elektron pochta orqali yozing.",
    "ru": "Не удалось подтвердить отправку. Данные остались в форме. Попробуйте ещё раз или отправьте письмо."
  },
  "Thank you. Your enquiry has been submitted.": {
    "uz": "Rahmat. So‘rovingiz yuborildi.",
    "ru": "Спасибо! Ваш запрос отправлен."
  },
  "XUMOed consultation enquiry": {
    "uz": "XUMOed — maslahat uchun so‘rov",
    "ru": "XUMOed — запрос на консультацию"
  },
  "Send the draft in your email app. If it did not open, copy your details and email xumoed.agency@gmail.com.": {
    "uz": "Xatni pochta ilovasida yuboring. Ilova ochilmasa, matnni nusxalab, xumoed.agency@gmail.com manziliga yuboring.",
    "ru": "Отправьте письмо в почтовом приложении. Если оно не открылось, скопируйте текст и отправьте его на xumoed.agency@gmail.com."
  },
  "Copy enquiry details": {
    "uz": "So‘rovni nusxalash",
    "ru": "Скопировать запрос"
  },
  "Enquiry details copied.": {
    "uz": "So‘rov nusxalandi.",
    "ru": "Запрос скопирован."
  },
  "Clipboard access was unavailable in this browser.": {
    "uz": "Brauzer matnni nusxalashga ruxsat bermadi.",
    "ru": "Браузер не разрешил копирование."
  },
  "Something went wrong. Please try again.": {
    "uz": "Xatolik yuz berdi. Qayta urinib ko‘ring.",
    "ru": "Произошла ошибка. Попробуйте ещё раз."
  },
  "Contact XUMOed on WhatsApp": {
    "uz": "XUMOed’ga WhatsApp orqali yozish",
    "ru": "Написать XUMOed в WhatsApp"
  },
  "Chat with us": {
    "uz": "Bizga yozing",
    "ru": "Написать нам"
  },
  "Resume logo light": {
    "uz": "Logotip animatsiyasini davom ettirish",
    "ru": "Возобновить подсветку логотипа"
  },
  "Pause logo light": {
    "uz": "Logotip animatsiyasini to‘xtatish",
    "ru": "Приостановить подсветку логотипа"
  },
  "Previous campus": {
    "uz": "Oldingi kampus",
    "ru": "Предыдущий кампус"
  },
  "Next campus": {
    "uz": "Keyingi kampus",
    "ru": "Следующий кампус"
  },
  "Campus photographs": {
    "uz": "Kampus suratlari",
    "ru": "Фотографии кампусов"
  }
};
const translate = text => messages[text]?.[locale] ?? text;

(() => {
  const languages = document.querySelector('.languages');
  const closeLanguages = () => { languages.open = false; };
  document.addEventListener('click', event => {
    if (!languages.contains(event.target)) closeLanguages();
  });
  document.addEventListener('focusin', event => {
    if (!languages.contains(event.target)) closeLanguages();
  });
  document.addEventListener('keydown', event => {
    if (languages.open && event.key === 'Escape') {
      closeLanguages();
      languages.querySelector('summary').focus();
    }
  });
  languages.addEventListener('toggle', () => {
    if (!languages.open) return;
    closeMenu();
    const current = Array.from(document.querySelectorAll('main section[id]')).reverse()
      .find(section => (section.closest('.scroll-page') || section).getBoundingClientRect().top <= innerHeight * .4);
    for (const link of languages.querySelectorAll('a')) {
      link.hash = current && current.id !== 'home' ? current.id : '';
    }
  });

  const config = window.XUMO_CONFIG || {};
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const dialog = document.getElementById('enquiry-dialog');
  const form = document.getElementById('enquiry-form');
  const feedback = document.getElementById('form-feedback');
  const toast = document.getElementById('toast');
  let isPackage = false;
  let selectedService = '';
  let selectedPathway = '';
  let toastTimer;

  document.getElementById('year').textContent = new Date().getFullYear();

  document.querySelectorAll('.pathway-image img, .destination-image img, .campus-photo img, .exchange-image img').forEach(image => {
    const school = image.closest('.school-photo');
    if (school) {
      const reveal = () => school.classList.add('photo-ready');
      if (image.complete && image.naturalWidth) reveal();
      else image.addEventListener('load', reveal, { once: true });
    }
    const recover = () => {
      const kind = image.closest('.school-photo') ? 'school' : image.closest('.destination-image') ? 'city' : 'campus';
      image.src = 'assets/' + kind + '-fallback.svg';
      image.alt = '';
      const credit = image.parentElement.querySelector('.photo-credit');
      if (credit) credit.hidden = true;
    };
    if (image.complete && !image.naturalWidth) recover();
    else image.addEventListener('error', recover, {once:true});
  });

  // Search and filter the institution directory without sending visitors to another page.
  const partnerSearch = document.getElementById('partner-search');
  const partnerFilterButtons = [...document.querySelectorAll('[data-partner-filter]')];
  const partnerCount = document.getElementById('partner-result-count');
  const universityCards = [...document.querySelectorAll('[data-partner-kind="university"]')];
  const schoolCards = [...document.querySelectorAll('[data-partner-kind="school"]')];
  const universityGrid = document.querySelector('.university-grid');
  const schoolGrid = document.querySelector('.school-grid');
  const universityHeading = document.querySelector('[data-partner-heading="university"]');
  const schoolHeading = document.querySelector('[data-partner-heading="school"]');
  const networkNote = document.querySelector('.network-note');
  const studyLevelStrip = document.querySelector('.study-level-strip');
  const requestedId = new URLSearchParams(location.search).get('institution');
  let activePartnerFilter = schoolCards.some(card => card.querySelector('img').src.endsWith('/'+requestedId+'.webp')) || location.hash === '#ministry' ? 'school' : 'university';
  const searches = {school:'', university:''};
  const authority = document.querySelector('.education-authority');
  const switcher = document.querySelector('.partner-filters');
  authority.before(switcher);

  // Match common Uzbek apostrophes and Russian spelling variants in local place names.
  function directoryText(value) {
    return value.toLowerCase().replace(/ё/g, 'е').replace(/['’‘ʻʼ]/g, '')
      .replace(/куала[\s-]*лумпур|kuala[\s-]*lumpur/g, 'kualalumpur')
      .replace(/[-\s]+/g, ' ');
  }

  function updatePartnerDirectory() {
    const query = directoryText((partnerSearch?.value || '').trim());
    const filterCards = (cards, type) => {
      let visible = 0;
      cards.forEach(card => {
        const matchesQuery = !query || directoryText([card.textContent, card.dataset.subject].join(' ')).includes(query) ||
          Boolean(window.XUMO_MATCH_COURSE?.(card,partnerSearch.value));
        const matchesType = activePartnerFilter === type;
        const show = matchesQuery && matchesType;
        card.hidden = !show;
        if (show) visible += 1;
      });
      return visible;
    };
    const universitiesVisible = filterCards(universityCards, 'university');
    const schoolsVisible = filterCards(schoolCards, 'school');
    const showUniversities = universitiesVisible > 0;
    const showSchools = schoolsVisible > 0;
    if (universityGrid) universityGrid.hidden = !showUniversities;
    if (universityHeading) universityHeading.hidden = !showUniversities;
    if (networkNote) networkNote.hidden = !showUniversities || activePartnerFilter === 'school';
    if (studyLevelStrip) studyLevelStrip.hidden = !showUniversities || activePartnerFilter === 'school';
    if (schoolGrid) schoolGrid.hidden = !showSchools;
    if (schoolHeading) schoolHeading.hidden = !showSchools;
    const total = universitiesVisible + schoolsVisible;
    if (partnerCount) {
      partnerCount.textContent = total
        ? (locale === 'en' ? `Showing ${total} ${total === 1 ? 'institution' : 'institutions'}${query ? ` matching “${partnerSearch.value.trim()}”` : ''}.` : translate('Search results') + ': ' + total)
        : translate('No institutions match that search. Try a different name or clear the filter.');
    }
  }
  partnerSearch?.addEventListener('input', updatePartnerDirectory);
  function selectDirectory(kind) {
    searches[activePartnerFilter] = partnerSearch.value;
    activePartnerFilter = kind;
    partnerSearch.value = searches[kind];
    const school = kind === 'school';
    const language = {uz:1,ru:2}[locale] || 0;
    const label = (school ? ['Find a school','Maktab qidirish','Найти школу'] :
      ['Find a university or college','Universitet yoki kollej qidirish','Найти вуз или колледж'])[language];
    document.querySelector('.partner-search-label').textContent = label;
    partnerSearch.setAttribute('aria-label', label);
    partnerSearch.placeholder = (school ? ['Name, city or curriculum','Nomi, shahar yoki o‘quv dasturi','Название, город или программа школы'] :
      ['Name, city or course','Nomi, shahar yoki yo‘nalish','Название, город или специальность'])[language];
    document.getElementById('partners').dataset.directory = kind;
    authority.hidden = !school;
    document.querySelector('.college-callout').hidden = school;
    partnerFilterButtons.forEach(item => {
      const active = item.dataset.partnerFilter === kind;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    updatePartnerDirectory();
  }
  partnerFilterButtons.forEach(button => button.addEventListener('click', () => selectDirectory(button.dataset.partnerFilter)));
  selectDirectory(activePartnerFilter);
  window.addEventListener('hashchange',()=>{ if (location.hash==='#ministry') selectDirectory('school'); });

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', translate('Open navigation'));
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? translate('Close navigation') : translate('Open navigation'));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });

  window.matchMedia('(max-width: 1080px)').addEventListener('change', closeMenu);
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Each section has its own short sticky range. The next section shares
  // that space, so a tall directory still scrolls at native speed.
  if ('ResizeObserver' in window && CSS.supports('height', '100svh')) {
    const header = document.querySelector('.site-header');
    const main = document.querySelector('main');
    const sizes = new ResizeObserver(entries => {
      for (const entry of entries) {
        const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.target.offsetHeight;
        if (entry.target === header) main.style.setProperty('--bar', height + 'px');
        else entry.target.parentElement.style.setProperty('--page-height', height + 'px');
      }
    });
    sizes.observe(header);
    main.querySelectorAll(':scope > section').forEach(section => {
      const page = document.createElement('div');
      page.className = 'scroll-page';
      section.before(page);
      page.append(section);
      sizes.observe(section);
    });

    // Back-tabbing must uncover controls underneath a later page.
    main.addEventListener('focusin', event => {
      const control = event.target;
      const page = control.closest('.scroll-page');
      if (!page || control.matches('section') || !control.matches(':focus-visible')) return;
      const rect = control.getBoundingClientRect();
      const next = page.nextElementSibling;
      if (rect.top < header.offsetHeight || (next && rect.bottom > next.getBoundingClientRect().top)) {
        const panel = page.firstElementChild.getBoundingClientRect();
        const offset = Math.min(rect.top - panel.top - innerHeight / 2, panel.height - innerHeight);
        window.scrollBy(0, page.getBoundingClientRect().top + Math.max(-header.offsetHeight, offset));
      }
    });
  }

  // Jump to the natural start of the page, even while its content is pinned.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      (target.closest('.scroll-page') || target).scrollIntoView({ behavior: 'auto' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });

  // Keep the current top-level section lightly indicated in the navigation.
  const observedSections = ['home', 'about', 'opportunities', 'partners', 'packages', 'services', 'exchange', 'process', 'faq', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    observedSections.forEach(section => observer.observe(section));
  }

  const openDialog = (service = '', pathway = '') => {
    selectedService = service || '';
    selectedPathway = pathway || '';
    const title = document.getElementById('dialog-title');
    const copy = document.querySelector('.dialog-copy');
    title.textContent = selectedService || selectedPathway || translate('How can we help?');
    copy.textContent = selectedService || selectedPathway
      ? translate('We’ll add your selection to the form. Tell us how to reach you and what you’d like to know.')
      : translate('Tell us about your plans and how to reach you.');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else document.getElementById('contact').scrollIntoView({ behavior: 'auto' });
  };

  document.querySelectorAll('[data-open-enquiry]').forEach(button => {
    button.addEventListener('click', () => {
      isPackage = button.hasAttribute('data-package');
      openDialog(button.dataset.service || '', button.dataset.pathway || '');
    });
  });

  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  document.querySelector('.dialog-continue')?.addEventListener('click', () => {
    dialog.close();
    const pathSelect = form.elements.pathway;
    if (selectedPathway) {
      const matching = [...pathSelect.options].find(option => option.text.toLowerCase() === selectedPathway.toLowerCase());
      if (matching) pathSelect.value = matching.value;
    }
    if (isPackage) {
      form.querySelector('[data-bundle]').checked = true;
    }
    const messageField = form.elements.message;
    const note = [selectedService, selectedPathway].filter(Boolean).join(' — ');
    feedback.textContent = '';
    if (note && !messageField.value.includes(note)) {
      messageField.value = [note, messageField.value].filter(Boolean).join('\n');
    }
    form.elements.name.focus({ preventScroll: true });
    form.scrollIntoView({block: 'start'});
  });


  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4200);
  }

  function collectFormData() {
    const data = new FormData(form);
    return {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      pathway: String(data.get('pathway') || ''),
      destination: String(data.get('destination') || ''),
      services: data.getAll('services'),
      message: String(data.get('message') || '').trim(),
      consent: data.get('consent') === 'on'
    };
  }

  function enquiryText(data) {
    return [
      translate('XUMOed Global — consultation enquiry'),
      `${translate('Name')}: ${data.name}`,
      `${translate('Phone / WhatsApp')}: ${data.phone}`,
      `${translate('Email')}: ${data.email || translate('Not provided')}`,
      `${translate('Pathway')}: ${data.pathway}`,
      `${translate('Destination')}: ${data.destination}`,
      `${translate('Services')}: ${data.services.join(', ') || translate('Not provided')}`,
      `${translate('Message')}: ${data.message || translate('Not provided')}`
    ].join('\n');
  }

  const { name: fullName, phone } = form.elements;
  function validateContact() {
    fullName.setCustomValidity(fullName.value.trim() ? '' : translate('Enter your name.'));
    const digits = phone.value.replace(/\D/g, '');
    const valid = /^\+?[\d\s().-]+$/.test(phone.value.trim()) && digits.length >= 7 && digits.length <= 15;
    phone.setCustomValidity(valid ? '' : translate('Enter a phone number with 7 to 15 digits.'));
  }
  const submit = form.querySelector('[type="submit"]');
  const privacy = form.querySelector('.form-privacy');
  const endpoint = config.formEndpoint;
  const draftLabel = submit.textContent.trim();
  const emailButton = document.createElement('button');
  const copyButton = document.createElement('button');
  for (const button of [emailButton, copyButton]) {
    button.type = 'button';
    button.hidden = true;
    button.className = 'copy-enquiry';
  }
  emailButton.textContent = draftLabel;
  copyButton.textContent = translate('Copy enquiry details');
  feedback.after(emailButton, copyButton);

  function status(kind, text) {
    feedback.dataset.state = kind;
    feedback.textContent = text;
    emailButton.hidden = kind !== 'error';
    copyButton.hidden = kind !== 'error' && kind !== 'draft';
  }

  function draft() {
    validateContact();
    if (!form.reportValidity()) return;
    const subject = encodeURIComponent(translate('XUMOed consultation enquiry'));
    const body = encodeURIComponent(enquiryText(collectFormData()));
    status('draft', translate('Send the draft in your email app. If it did not open, copy your details and email xumoed.agency@gmail.com.'));
    window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${body}`;
  }
  emailButton.onclick = draft;
  copyButton.onclick = async () => {
    try {
      await navigator.clipboard.writeText(enquiryText(collectFormData()));
      showToast(translate('Enquiry details copied.'));
    } catch {
      showToast(translate('Clipboard access was unavailable in this browser.'));
    }
  };

  let direct = false;
  let busy = false;
  let requestId;
  // Leave the email draft available on static previews and unconfigured deployments.
  if (endpoint && location.protocol === 'https:' && window.crypto?.randomUUID) {
    fetch(endpoint, { method: 'GET', cache: 'no-store', redirect: 'error' })
      .then(response => response.ok ? response.json() : null)
      .then(info => {
        if (info?.ready !== true || feedback.textContent) return;
        direct = true;
        submit.textContent = translate('Send consultation request');
        privacy.textContent = translate('Resend emails your enquiry to XUMOed so we can reply. Leave out passport and payment details.');
      }).catch(() => {});
  }

  form.addEventListener('input', () => {
    requestId = undefined;
    if (!busy) status('', '');
    validateContact();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    validateContact();
    if (!form.reportValidity()) return;
    if (!direct) return draft();
    const data = collectFormData();
    requestId ||= crypto.randomUUID();
    const payload = { ...data, locale, requestId, website: form.elements.website.value };
    const controls = [...form.elements].filter(el => !el.disabled);
    busy = true;
    controls.forEach(el => { el.disabled = true; });
    form.setAttribute('aria-busy', 'true');
    submit.textContent = translate('Sending…');
    status('pending', translate('Sending…'));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', redirect: 'error', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok || (await response.json()).accepted !== true) throw new Error();
      form.reset();
      requestId = undefined;
      status('success', translate('Thank you. Your enquiry has been submitted.'));
    } catch {
      status('error', translate('We couldn’t confirm submission. Your details are still here. Retry or use email.'));
    } finally {
      clearTimeout(timeout);
      controls.forEach(el => { el.disabled = false; });
      form.removeAttribute('aria-busy');
      submit.textContent = translate('Send consultation request');
      busy = false;
    }
  });


  // Enable submission only after the handler can prevent native form navigation.
  form.querySelector('[type="submit"]').disabled = false;

  // Keep the floating shortcut clear of the enquiry form.
  if (config.whatsappNumber) {
    const bubble = document.createElement('a');
    bubble.className = 'whatsapp-bubble';
    bubble.href = `https://wa.me/${String(config.whatsappNumber).replace(/\D/g, '')}`;
    bubble.target = '_blank';
    bubble.rel = 'noopener noreferrer';
    bubble.setAttribute('aria-label', translate('Contact XUMOed on WhatsApp'));
    bubble.innerHTML = '<span class="whatsapp-glyph">✆</span><span>' + translate('Chat with us') + '</span>';
    document.body.appendChild(bubble);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { bubble.hidden = entry.isIntersecting; }).observe(document.getElementById('contact'));
    }
  }
})();

(()=>{
  // Keep institution names searchable and readable even when a file is unavailable.
  document.querySelectorAll('.university-logo img, .school-logo img').forEach(image => {
    const fallback = () => { image.hidden = true; };
    if (image.complete && !image.naturalWidth) fallback();
    else image.addEventListener('error', fallback, { once: true });
  });

  const hero = document.querySelector('.hero-brand');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const title = hero.querySelector('#hero-title');
  const trace = hero.querySelector('.wing-trace');
  const outline = trace.querySelector('.wing-sketch > path').getAttribute('d');
  // Nested strokes share a leading edge. Shorter strokes concentrate the light
  // near the tip, while the fine amber edge fades along the curved silhouette.
  const light = [
    [88, 1, .12], [75, 1.4, .16], [63, 1.8, .21], [52, 2.1, .27],
    [42, 2.4, .34], [33, 2.65, .43], [25, 2.8, .52], [18, 2.8, .62],
    [12, 2.6, .75], [7, 2, .9]
  ].map(([length, width, opacity], i) =>
    '<path pathLength="1000" d="' + outline + '" stroke-dasharray="0 ' +
    (1000 - length) + ' ' + length + ' 0" stroke-width="' + width +
    '" stroke-opacity="' + opacity + '" stroke="' +
    (i < 5 ? '#ffbd4e' : i < 8 ? '#ffe391' : '#ffefa9') + '"/>'
  ).join('');
  trace.insertAdjacentHTML('beforeend', '<g class="beam">' + light + '</g>');

  // Two native animations keep the text intact and avoid per-frame DOM updates.
  // Measure glyph boundaries once so narrow and wide letters appear in full.
  function revealQuote() {
    if (!title.animate) return;
    const lines = [...title.querySelectorAll('span, em')];
    const range = document.createRange();
    const animations = lines.map((line, index) => {
      const box = line.getBoundingClientRect();
      const text = line.firstChild;
      range.selectNodeContents(line);
      const timing = { duration: 820, delay: index * 820, fill: 'backwards' };
      if (!box.width || range.getClientRects().length !== 1) {
        return line.animate([{opacity: 0}, {opacity: 1}], timing);
      }
      const frames = [{clipPath: 'inset(-25% 105% -25% -10%)', easing: 'steps(1, end)'}];
      for (const match of text.data.matchAll(/\S/gu)) {
        range.setEnd(text, match.index + match[0].length);
        const right = range.getBoundingClientRect().right;
        const hidden = 100 * (box.right - right) / box.width;
        frames.push({clipPath: 'inset(-25% ' + hidden + '% -25% -10%)', easing: 'steps(1, end)'});
      }
      frames[frames.length - 1].clipPath = 'inset(-25% -10% -25% -10%)';
      return line.animate(frames, timing);
    });
    const stop = () => animations.forEach(animation => animation.cancel());
    reduced.addEventListener('change', stop);
    Promise.allSettled(animations.map(animation => animation.finished))
      .then(() => reduced.removeEventListener('change', stop));
  }

  if (!reduced.matches && (!location.hash || location.hash === '#home')) {
    hero.classList.add('intro-playing');
    // Let Chrome paint the initial layout before starting the quote clock.
    title.style.visibility = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      title.style.visibility = '';
      if (hero.classList.contains('intro-playing') && !reduced.matches) revealQuote();
    }));
    const finish = () => {
      title.style.visibility = '';
      hero.classList.remove('intro-playing');
      reduced.removeEventListener('change', finish);
    };
    reduced.addEventListener('change', finish);
    setTimeout(finish, 3300);
  }

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'beam-toggle';
  function setPaused(paused) {
    hero.classList.toggle('beam-paused', paused);
    toggle.setAttribute('aria-label', paused ? translate('Resume logo light') : translate('Pause logo light'));
    toggle.textContent = paused ? '▶' : 'Ⅱ';
  }
  setPaused(false);
  toggle.addEventListener('click', () => setPaused(!hero.classList.contains('beam-paused')));
  hero.append(toggle);
  new IntersectionObserver(([entry]) => {
    hero.classList.toggle('beam-offscreen', !entry.isIntersecting);
  }).observe(hero);


  function enhanceGallery(deck) {
    const photos = Array.from(deck.querySelectorAll('figure'));
    if (photos.length < 2) return;
    const controls = document.createElement('div');
    controls.className = 'campus-controls';
    controls.innerHTML = '<button type="button" aria-label="' + translate('Previous campus') + '">←</button>' +
      '<span role="status" aria-live="polite"></span>' +
      '<button type="button" aria-label="' + translate('Next campus') + '">→</button>';
    deck.after(controls);
    deck.classList.add('campus-deck');
    deck.setAttribute('role', 'group');
    deck.setAttribute('aria-label', translate('Campus photographs'));
    deck.tabIndex = 0;
    let index = 0;
    function show(step) {
      index = (index + step + photos.length) % photos.length;
      photos.forEach((photo, i) => {
        const depth = (i - index + photos.length) % photos.length;
        photo.dataset.depth = depth;
        photo.inert = depth !== 0;
        photo.setAttribute('aria-hidden', String(depth !== 0));
      });
      const name = photos[index].querySelector('strong').textContent.split(' · ')[0];
      controls.querySelector('span').textContent = (index + 1) + ' / ' + photos.length + '   —   ' + name;
    }
    controls.firstElementChild.addEventListener('click', () => show(-1));
    controls.lastElementChild.addEventListener('click', () => show(1));
    function onKey(event) {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      if (deck.contains(event.target)) deck.focus({preventScroll:true});
      show(event.key === 'ArrowLeft' ? -1 : 1);
    }
    deck.addEventListener('keydown', onKey);
    controls.addEventListener('keydown', onKey);
    let start;
    deck.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    deck.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) show(dx < 0 ? 1 : -1);
      start = null;
    }, {passive:true});
    show(0);
  }
  enhanceGallery(document.querySelector('.campus-gallery-grid'));

})();

})();
