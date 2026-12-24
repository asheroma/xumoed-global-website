(() => {
  const profiles = window.XUMO_PROFILES;
  if (!profiles || !window.HTMLDialogElement) return;
  const lang = document.documentElement.lang;
  const i = ['en', 'uz', 'ru'].indexOf(lang);
  const t = (en, uz, ru) => [en, uz, ru][i];
  const text = {
    view: t('View profile', 'Batafsil', 'Подробнее'),
    website: t('Official website', 'Rasmiy sayt', 'Сайт учреждения'),
    close: t('Close', 'Yopish', 'Закрыть'),
    compare: t('Compare with', 'Solishtirish', 'Сравнить с'),
    single: t('One profile', 'Bitta profil', 'Один профиль'),
    example: t('Programme example', 'Dastur namunasi', 'Пример программы'),
    school: t('School guide', 'Maktab haqida', 'О школе'),
    fees: t('Published fees', 'E’lon qilingan to‘lov', 'Стоимость по данным учреждения'),
    ask: t('Check current fees', 'Narxni aniqlang', 'Уточните стоимость'),
    dates: t('Intake months', 'Qabul oylari', 'Месяцы набора'),
    entry: t('Before applying', 'Hujjat topshirishdan oldin', 'Перед подачей документов'),
    source: t('Official source', 'Rasmiy manba', 'Источник данных'),
    study: t('Admissions guide', 'Qabul bo‘yicha ma’lumot', 'Условия приёма'),
    housing: t('Accommodation', 'Turar joy', 'Проживание'),
    aid: t('Scholarships', 'Stipendiyalar', 'Стипендии'),
    apply: t('Apply through XUMOed', 'XUMOed orqali ariza berish', 'Подать заявку через XUMOed'),
    both: t('Discuss both options', 'Ikkala variant bo‘yicha maslahat', 'Обсудить оба варианта'),
    note: t('These examples are for planning. Confirm current fees, eligibility and open intakes before applying.',
      'Narxlar misol sifatida berilgan. Ariza berishdan oldin amaldagi to‘lovlar, talablar va qabul muddatlarini aniqlang.',
      'Цены приведены для ориентира. Перед подачей уточните стоимость, требования и сроки приёма.'),
    prev: t('Previous profile', 'Oldingi profil', 'Предыдущий профиль'),
    next: t('Next profile', 'Keyingi profil', 'Следующий профиль'),
    details: t('Request for admissions guidance', 'Qabul bo‘yicha maslahat kerak', 'Нужна консультация по поступлению'),
    inquiry: t('Opens an enquiry, not a formal application.', 'Bu maslahat so‘rovi. Rasmiy ariza alohida topshiriladi.', 'Откроется форма консультации. Заявление на поступление подаётся отдельно.')
  };
  const cards = new Map();
  function make(tag, cls, value) {
    const node = document.createElement(tag);
    node.className = cls;
    if (value) node.textContent = value;
    return node;
  }
  function link(url, label) {
    const a = make('a', 'xp-link', label + ' ↗');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  const dialog = make('dialog', 'xp-dialog');
  dialog.setAttribute('aria-labelledby', 'xp-title');
  document.body.append(dialog);
  const bar = make('div', 'xp-bar');
  const counter = make('span', 'xp-count');
  const compare = make('select', 'xp-select');
  compare.setAttribute('aria-label', text.compare);
  const choose = make('label', 'xp-choose');
  choose.append(compare);
  function button(label, icon, action) {
    const b = make('button', 'xp-nav', icon);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.onclick = action;
    return b;
  }
  const close = button(text.close, '×', () => dialog.close());
  close.autofocus = true;
  const previous = button(text.prev, '←', () => step(-1));
  const next = button(text.next, '→', () => step(1));
  bar.append(previous, counter, next, choose, close);
  const body = make('div', 'xp-body');
  const foot = make('div', 'xp-foot');
  const apply = make('button', 'button button-gold xp-apply');
  apply.type = 'button';
  foot.append(make('small', '', text.inquiry), apply);
  dialog.append(bar, body, foot);

  for (let card of document.querySelectorAll('[data-partner-kind]')) {
    const img = card.querySelector('img');
    const id = img.getAttribute('src').split('/').pop().split('.')[0];
    const p = profiles[id];
    if (!p) continue;
    const school = card.dataset.partnerKind === 'school';
    const name = card.querySelector('.university-name,.school-name').textContent;
    const meta = card.querySelector('.university-meta,.school-description').textContent;
    const official = school ? card.querySelector('a') : card;
    const website = official.href;
    // Retain the original external links when JavaScript is unavailable.
    if (!school) {
      const article = make('article', card.className);
      article.dataset.partnerKind = 'university';
      card.replaceWith(article);
      article.append(...card.childNodes);
      article.querySelector('.university-link').remove();
      card = article;
    } else official.remove();
    const actions = make('div', 'xp-actions');
    const view = make('button', 'xp-view', text.view + ' →');
    view.type = 'button';
    view.setAttribute('aria-label', text.view + ' — ' + name);
    view.setAttribute('aria-haspopup', 'dialog');
    view.onclick = () => open(id);
    actions.append(view, link(website, text.website));
    card.append(actions);
    card.dataset.subject = p.programme.join(' ');
    cards.set(id, { card, img, name, meta, website, school, p, view });
  }

  let active, other, sequence, originalUrl;
  const months = [
    'January February March April May June July August September October November December',
    'yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr',
    'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'
  ][i].split(' ');
  function fact(label, value, note) {
    const line = make('div', 'xp-fact');
    line.append(make('dt', '', label), make('dd', '', value));
    if (note) line.lastChild.append(make('small', '', note));
    return line;
  }
  function profile(id, first) {
    const { name, meta, p, school, img, website } = cards.get(id);
    const section = make('article', 'xp-page');
    const art = make('div', 'xp-art');
    const badge = make('div', 'xp-badge');
    const logo = make('img', '');
    logo.alt = '';
    logo.src = img.src;
    logo.onerror = () => { badge.textContent = id.toUpperCase(); };
    badge.append(logo);
    if (p.photo) {
      const photo = make('img', 'xp-campus');
      photo.alt = '';
      photo.src = p.photo;
      photo.onerror = () => { photo.remove(); art.classList.remove('xp-photo'); };
      art.classList.add('xp-photo');
      art.append(photo);
    }
    art.append(badge, make('span', 'xp-city', meta.split(' · ')[0]));
    const content = make('div', 'xp-content');
    const title = make('h2', 'xp-name', name);
    if (first) title.id = 'xp-title';
    content.append(make('p','xp-meta',meta.split(' · ').slice(1).join(' · ')),title);
    if (p.rank) content.append(link(p.qs, 'QS World University Rankings 2027 · #' + p.rank));
    const facts = make('dl', 'xp-facts');
    facts.append(fact(school ? text.school : text.example,p.programme[i]), fact(text.fees,p.fee || text.ask,p.basis[i]));
    const confirm = t('Check with admissions','Qabul bo‘limidan so‘rang','Уточните в приёмной комиссии');
    if (p.months.length || (other && !school)) facts.append(fact(text.dates,p.months.map(m => months[m-1]).join(' · ') || confirm));
    if (p.english || (other && !school)) facts.append(fact(t('English','Ingliz tili','Английский'),p.english || confirm));
    content.append(facts, make('h3','xp-heading',text.entry),make('p','xp-info',p.entry[i]));
    const links = make('div','xp-resources');
    for (const key of ['source','study','aid','housing']) if (p[key]) links.append(link(p[key],text[key]));
    links.append(link(website,text.website));
    content.append(links, make('p','xp-note',text.note));
    section.append(art,content);
    return section;
  }

  function render() {
    foot.querySelector('small').textContent = text.inquiry;
    const { school } = cards.get(active);
    const pair = Boolean(other);
    dialog.classList.toggle('xp-pair', pair);
    body.replaceChildren(profile(active,true));
    if (pair) body.append(profile(other,false));
    counter.textContent = (sequence.indexOf(active)+1) + ' / ' + sequence.length;
    previous.disabled = next.disabled = sequence.length < 2;
    compare.replaceChildren(new Option(pair ? text.single : text.compare + '…', ''));
    for (const [id,c] of cards) if (c.school === school && id !== active) compare.add(new Option(c.name,id));
    compare.value = other || '';
    apply.textContent = (pair ? text.both : text.apply) + ' →';
    body.scrollTop = 0;
    const url = new URL(originalUrl);
    url.searchParams.set('institution',active);
    if (pair) url.searchParams.set('compare',other);
    url.hash = 'partners';
    history.replaceState(null,'',url);
  }
  function open(id, second) {
    const url = new URL(location.href);
    url.searchParams.delete('institution');
    url.searchParams.delete('compare');
    originalUrl = url.href;
    active = id;
    other = second && second !== id && cards.get(second)?.school === cards.get(id).school ? second : '';
    sequence = [...cards.keys()].filter(k => !cards.get(k).card.hidden);
    if (!sequence.includes(active)) sequence = [active];
    render();
    dialog.showModal();
    document.documentElement.classList.add('xp-open');
  }
  function step(delta) {
    active = sequence[(sequence.indexOf(active)+delta+sequence.length)%sequence.length];
    other = '';
    render();
  }
  compare.onchange = () => { other = compare.value; render(); };
  dialog.onclose = () => {
    document.documentElement.classList.remove('xp-open');
    history.replaceState(null,'',originalUrl);
  };
  apply.onclick = () => {
    const form = document.getElementById('enquiry-form');
    const selected = [active,other].filter(Boolean).map(k=>cards.get(k));
    const note = text.details + ' — ' + selected.map(c=>c.name).join(' / ');
    const msg = form.elements.message;
    if (!msg.value.includes(note)) {
      if (msg.value.length + note.length + 1 > msg.maxLength) {
        foot.querySelector('small').textContent = t('Shorten your existing message first.','Avval xabaringizni qisqartiring.','Сначала сократите текст сообщения.');
        return;
      }
      msg.value = [note,msg.value].filter(Boolean).join('\n');
    }
    form.elements.pathway.selectedIndex = selected[0].school ? 2 : active === 'alfa' && !other ? 4 : 1;
    if (form.elements.destination.selectedIndex !== 0) form.elements.destination.selectedIndex = 0;
    msg.dispatchEvent(new Event('input',{bubbles:true}));
    dialog.close();
    form.scrollIntoView({block:'start',behavior:'instant'});
    form.elements.name.focus({preventScroll:true});
  };
  const params = new URLSearchParams(location.search);
  if (cards.has(params.get('institution'))) open(params.get('institution'),params.get('compare'));
})();
