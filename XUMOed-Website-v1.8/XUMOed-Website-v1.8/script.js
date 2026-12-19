(() => {
  const config = window.XUMO_CONFIG || {};
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const dialog = document.getElementById('enquiry-dialog');
  const form = document.getElementById('enquiry-form');
  const feedback = document.getElementById('form-feedback');
  const toast = document.getElementById('toast');
  let selectedService = '';
  let selectedPathway = '';
  let toastTimer;

  document.getElementById('year').textContent = new Date().getFullYear();

  // Remote institutional marks are optional enhancements; keep a clear wordmark if a source is unavailable.
  document.querySelectorAll('.university-logo, .school-logo').forEach(container => {
    const image = container.querySelector('img');
    const fallback = container.querySelector('.logo-fallback');
    if (!image || !fallback) return;
    const showFallback = () => { image.hidden = true; fallback.hidden = false; };
    image.addEventListener('error', showFallback, { once: true });
    image.addEventListener('load', () => { image.hidden = false; fallback.hidden = true; }, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  });

  // Photographs remain photographs: if a remote source is unavailable, show a quiet text fallback.
  document.querySelectorAll('.pathway-image img, .destination-image img, .campus-photo img, .exchange-image img').forEach(image => {
    const showPhotoFallback = () => {
      if (image.dataset.photoFallbackShown === 'true') return;
      image.dataset.photoFallbackShown = 'true';
      image.hidden = true;
      const frame = image.closest('.pathway-image, .destination-image, .campus-photo, .exchange-image');
      if (!frame || frame.querySelector('.photo-unavailable-note')) return;
      const note = document.createElement('span');
      note.className = 'photo-unavailable-note';
      note.textContent = image.dataset.photoFallback || 'Photograph unavailable';
      frame.append(note);
      frame.classList.add('photo-unavailable');
    };
    image.addEventListener('error', showPhotoFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showPhotoFallback();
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
  let activePartnerFilter = 'all';

  function updatePartnerDirectory() {
    const query = (partnerSearch?.value || '').trim().toLocaleLowerCase();
    const filterCards = (cards, type) => {
      let visible = 0;
      cards.forEach(card => {
        const matchesQuery = !query || card.textContent.toLocaleLowerCase().includes(query);
        const matchesType = activePartnerFilter === 'all' || activePartnerFilter === type;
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
        ? `Showing ${total} ${total === 1 ? 'institution' : 'institutions'}${query ? ` matching “${partnerSearch.value.trim()}”` : ''}.`
        : 'No institutions match that search. Try a different name or clear the filter.';
    }
  }
  partnerSearch?.addEventListener('input', updatePartnerDirectory);
  partnerFilterButtons.forEach(button => button.addEventListener('click', () => {
    activePartnerFilter = button.dataset.partnerFilter || 'all';
    partnerFilterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    updatePartnerDirectory();
  }));
  updatePartnerDirectory();

  document.querySelectorAll('.authority-logo').forEach(container => {
    const image = container.querySelector('img');
    const fallback = container.querySelector('.authority-logo-fallback');
    if (!image || !fallback) return;
    const showFallback = () => { image.hidden = true; fallback.hidden = false; };
    image.addEventListener('error', showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  });

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });

  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  // Smooth section navigation, with reduced-motion preferences respected in CSS.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'auto' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });

  // Keep the current top-level section lightly indicated in the navigation.
  const observedSections = ['home', 'about', 'opportunities', 'partners', 'packages', 'services', 'exchange', 'contact']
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
    title.innerHTML = selectedService
      ? `Let's talk about<br><em>${escapeHtml(selectedService)}.</em>`
      : 'What can we<br><em>help you explore?</em>';
    copy.textContent = selectedPathway
      ? `We'll note your interest in ${selectedPathway.toLowerCase()} and help you understand the next steps.`
      : 'Your selection will be added to the consultation form so our team can understand what you are looking for.';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else document.getElementById('contact').scrollIntoView({ behavior: 'auto' });
  };

  document.querySelectorAll('[data-open-enquiry]').forEach(button => {
    button.addEventListener('click', () => openDialog(button.dataset.service || '', button.dataset.pathway || ''));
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
    const messageField = form.elements.message;
    const note = [selectedService, selectedPathway].filter(Boolean).join(' — ');
    if (note && !messageField.value.includes(note)) {
      messageField.value = [note, messageField.value].filter(Boolean).join('\n');
    }
    document.getElementById('contact').scrollIntoView({ behavior: 'auto' });
    form.elements.name.focus({ preventScroll: true });
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }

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
      consent: data.get('consent') === 'on',
      source: 'XUMOed website enquiry',
      submittedAt: new Date().toISOString()
    };
  }

  function enquiryText(data) {
    return [
      'XUMOed Global — consultation enquiry',
      `Name: ${data.name}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Email: ${data.email || 'Not provided'}`,
      `Pathway: ${data.pathway}`,
      `Destination: ${data.destination}`,
      `Services: ${data.services.join(', ') || 'Not specified'}`,
      `Message: ${data.message || 'None'}`
    ].join('\n');
  }

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    feedback.textContent = '';
    const data = collectFormData();
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.classList.add('is-loading');
    try {
      if (config.formEndpoint) {
        const response = await fetch(config.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('The enquiry could not be delivered. Please try another contact method.');
        feedback.textContent = 'Thank you. Your enquiry has been submitted.';
        form.reset();
        showToast('Your consultation request has been submitted.');
      } else if (config.contactEmail) {
        const subject = encodeURIComponent('XUMOed consultation enquiry');
        const body = encodeURIComponent(enquiryText(data));
        window.location.href = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${subject}&body=${body}`;
        feedback.textContent = 'Your email app has been opened with the enquiry details. Please send the email to complete your request.';
      } else {
        feedback.textContent = 'This preview is not connected to an enquiry inbox yet. Your details have not been sent. Please use “Copy enquiry details” below, or add a contact email / form endpoint in site-config.js before publishing.';
        let copyButton = document.getElementById('copy-enquiry');
        if (!copyButton) {
          copyButton = document.createElement('button');
          copyButton.type = 'button';
          copyButton.id = 'copy-enquiry';
          copyButton.className = 'copy-enquiry';
          copyButton.textContent = 'Copy enquiry details';
          feedback.insertAdjacentElement('afterend', copyButton);
        }
        copyButton.onclick = async () => {
          try {
            await navigator.clipboard.writeText(enquiryText(data));
            showToast('Enquiry details copied.');
          } catch {
            showToast('Clipboard access was unavailable in this browser.');
          }
        };
      }
    } catch (error) {
      feedback.textContent = error.message || 'Something went wrong. Please try again.';
    } finally {
      submit.disabled = false;
      submit.classList.remove('is-loading');
    }
  });

  // If the business adds a public WhatsApp number, show the contextual contact bubble.
  if (config.whatsappNumber) {
    const bubble = document.createElement('a');
    bubble.className = 'whatsapp-bubble';
    bubble.href = `https://wa.me/${String(config.whatsappNumber).replace(/\D/g, '')}`;
    bubble.target = '_blank';
    bubble.rel = 'noopener noreferrer';
    bubble.setAttribute('aria-label', 'Contact XUMOed on WhatsApp');
    bubble.innerHTML = '<span class="whatsapp-glyph">✆</span><span>Chat with us</span>';
    document.body.appendChild(bubble);
  }
})();
