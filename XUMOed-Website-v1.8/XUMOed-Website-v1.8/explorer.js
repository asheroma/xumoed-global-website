(() => {
  // Compare inclusive spans in months. Semester calendars vary by institution,
  // so keep semester labels distinct. A slash lists separate study options.
  function spans(label) {
    const match = label?.match(/^([\d.]+(?:\s*(?:[–\/-]\s*[\d.]+|\+))?) years?(?: (\d+) months?)?$/);
    if (!match) return [];
    const [,years,months] = match;
    if (years.includes('/')) return years.split('/').map(n=>[12*n,12*n]);
    const [start,end] = years.split(/[–-]/);
    const min = 12*parseFloat(start) + Number(months || 0);
    return [[min,years.endsWith('+') ? Infinity : end ? 12*end : min]];
  }
  function matchesDuration(actual,selected) {
    if (!selected || actual===selected) return true;
    return spans(selected).some(([lo,hi])=>spans(actual).some(([from,to])=>from<=hi && to>=lo));
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = matchesDuration;
    return;
  }
  const profiles = window.XUMO_PROFILES;
  if (!profiles || !window.HTMLDialogElement) return;
  const lang = document.documentElement.lang;
  const i = ['en', 'uz', 'ru'].indexOf(lang);
  const t = (en, uz, ru) => [en, uz, ru][i];
  const text = {
    view: t('View profile', 'Batafsil', 'Подробнее'),
    close: t('Close', 'Yopish', 'Закрыть'),
    compare: t('Compare with', 'Solishtirish', 'Сравнить с'),
    single: t('One profile', 'Bitta profil', 'Один профиль'),
    example: t('Programme example', 'Dastur namunasi', 'Пример программы'),
    school: t('School guide', 'Maktab haqida', 'О школе'),
    dates: t('Intake months', 'Qabul oylari', 'Месяцы набора'),
    entry: t('Before applying', 'Hujjat topshirishdan oldin', 'Перед подачей документов'),
    apply: t('Apply through XUMOed', 'XUMOed orqali ariza berish', 'Подать заявку через XUMOed'),
    both: t('Discuss both options', 'Ikkala variant bo‘yicha maslahat', 'Обсудить оба варианта'),
    note: t('Confirm entry requirements and available places before applying.',
      'Ariza berishdan oldin qabul talablari va bo‘sh o‘rinlarni aniqlang.',
      'Перед подачей уточните условия приёма и наличие мест.'),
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
    const actions = make('div', 'xp-actions');
    const view = make('button', 'xp-view', text.view + ' →');
    view.type = 'button';
    view.setAttribute('aria-label', text.view + ' — ' + name);
    view.setAttribute('aria-haspopup', 'dialog');
    view.onclick = () => open(id);
    actions.append(view);
    card.append(actions);
    card.dataset.subject = [...p.programme,...(window.XUMO_CATALOGUE[id] || []).map(c=>c.name)].join(' ');
    cards.set(id, { card, img, name, meta, school, p, view });
  }

  function normalize(value) {
    return value.toLowerCase().replace(/['’‘ʻʼ]/g,'').replace(/\bbachelors\b/g,'bachelor')
      .replace(/&/g,' and ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }
  const index = new Map();
  for (const [id,courses] of Object.entries(window.XUMO_CATALOGUE)) {
    for (const course of courses) {
      index.set(course,normalize([id,course.name,course.code,course.faculty,...(course.aliases||[])].join(' ')));
    }
  }
  function matchesCourse(course,query) {
    return normalize(query).split(' ').every(word=>index.get(course).includes(word));
  }
  const byCard = new Map([...cards].map(([id,c])=>[c.card,window.XUMO_CATALOGUE[id]]));
  window.XUMO_MATCH_COURSE = (card,query) => byCard.get(card)?.some(c=>matchesCourse(c,query));
  let active, other, sequence, originalUrl;
  const months = [
    'January February March April May June July August September October November December',
    'yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr',
    'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'
  ][i].split(' ');
  function fact(label, value) {
    const line = make('div', 'xp-fact');
    line.append(make('dt', '', label), make('dd', '', value));
    return line;
  }
  function programmes(id) {
    const courses = window.XUMO_CATALOGUE[id];
    const box = make('div','xp-catalogue');
    const labels = {
      foundation:t('Foundation','Tayyorlov','Подготовка'),
      diploma:t('Diploma','Diplom','Диплом'),
      bachelor:t('Undergraduate','Bakalavriat','Бакалавриат'),
      master:t('Master’s','Magistratura','Магистратура'),
      phd:t('Doctorate','Doktorantura','Докторантура'),
      other:t('Other courses','Boshqa kurslar','Другие курсы')
    };
    const heading = make('h3','xp-catalogue-title',t('Programmes','Dasturlar','Программы'));
    const count = make('span','xp-total');
    count.setAttribute('aria-live','polite');
    heading.append(count);
    const controls = make('div','xp-controls');
    const search = make('input','');
    search.type = 'search';
    search.placeholder = t('Search by course title','Dastur nomini kiriting','Название программы');
    search.setAttribute('aria-label',search.placeholder);
    const select = (title, options) => {
      const field = make('select','');
      field.setAttribute('aria-label',title);
      field.add(new Option(title,''));
      for (const [key,label] of options) field.add(new Option(label,key));
      field.onchange = refresh;
      return field;
    };
    const level = select(t('All levels','Barcha bosqichlar','Все уровни'),Object.entries(labels).filter(([key])=>courses.some(c=>c.level===key)));
    const intake = select(t('All intakes','Barcha qabullar','Все наборы'),months.map((m,n)=>[n+1,m]).filter(([n])=>courses.some(c=>c.months.includes(n))));
    const length = select(t('Duration','Davomiyligi','Срок учёбы'),[...new Set(courses.map(c=>c.duration).filter(Boolean))].sort().map(d=>[d,duration(d)]));
    controls.append(search,level);
    if (intake.options.length>1) controls.append(intake);
    if (length.options.length>1) controls.append(length);
    const english = select('IELTS',[...new Set(courses.map(c=>c.english).filter(Boolean))].sort().map(v=>[v,'IELTS '+v]));
    if (english.options.length>1) controls.append(english);
    const list = make('div','xp-list');
    const more = make('button','xp-more',t('Show more','Yana ko‘rish','Показать ещё'));
    more.type = 'button';
    const hint = make('p','xp-note',t(
      'Search using the published course title. Dates refer to the indicated guide. Ask XUMOed about missing details, open places and international entry.',
      'Dastur nomini asl tilida kiriting. Sanalar ko‘rsatilgan qo‘llanmaga tegishli. Yetishmayotgan ma’lumotlar, bo‘sh o‘rinlar va xorijiy talabalar qabuli haqida XUMOed’dan so‘rang.',
      'Ищите по оригинальному названию. Даты приведены по указанному справочнику. Недостающие сведения, наличие мест и условия для иностранных студентов уточните в XUMOed.'));
    box.append(heading,controls,hint,list,more);
    function duration(value) {
      if (!value || !i) return value;
      return value.replace(/special semester/g,t('special semester','maxsus semestr','спец. сем.'))
        .replace(/semesters?/g,t('semesters','semestr','сем.')).replace(/years?/g,t('years','yil','г.'))
        .replace(/months?/g,t('months','oy','мес.')).replace(/weeks?/g,t('weeks','hafta','нед.'));
    }
    function item(course) {
      const row = make('details','xp-course');
      const summary = make('summary','');
      summary.append(make('span','xp-label',labels[course.level]+(course.guide?' · '+t('Guide','Qo‘llanma','Справочник')+' '+course.guide:'')),make('strong','',course.name));
      const dates = course.rolling ? t('Rolling intake','Yil davomida','Круглый год') : course.months.map(n=>months[n-1]).join(', ');
      const facts = make('dl','xp-facts');
      if (course.faculty) facts.append(fact(t('Faculty','Fakultet','Факультет'),course.faculty));
      if (course.code) facts.append(fact(t('Code','Kod','Код'),course.code));
      if (course.duration) facts.append(fact(t('Duration','Davomiyligi','Срок учёбы'),duration(course.duration)));
      if (dates) facts.append(fact(text.dates,dates));
      if (course.english) facts.append(fact('IELTS',course.english));
      if (id==='upm' && course.level==='master') {
        facts.append(fact(t('General guideline','Umumiy muddat','Общий ориентир'),t(
          'UPM allows 1–3 years for full-time master’s study. Confirm the timetable for this course.',
          'UPMda kunduzgi magistratura uchun 1–3 yil ajratiladi. Aynan shu dastur jadvalini aniqlashtiring.',
          'В UPM общий срок очной магистратуры составляет 1–3 года. Уточните график этой программы.')));
      }
      if (!facts.childElementCount) facts.append(fact(t('Next step','Keyingi qadam','Следующий шаг'),t(
        'Ask XUMOed to check the duration, next intake and English requirements for this course.',
        'XUMOed maslahatchisidan o‘qish muddati, keyingi qabul va ingliz tili talablarini so‘rang.',
        'Уточните в XUMOed срок обучения, ближайший набор и требования к английскому.')));
      const contact = make('button','xp-request',t('Ask about this programme','Dastur haqida so‘rash','Узнать о программе')+' →');
      contact.type = 'button';
      contact.onclick = () => enquire(id,course);
      row.append(summary,facts);
      if (course.description) row.append(make('p','xp-info',course.description[i]));
      row.append(contact);
      return row;
    }
    let matches,shown;
    function batch() {
      list.append(...matches.slice(shown,shown+8).map(item));
      shown += 8;
      more.hidden = shown>=matches.length;
    }
    function refresh() {
      const q = search.value.trim();
      const exact = search.value && search.value===params.get('course');
      matches = courses.filter(c=>(!exact || c.name===search.value) && (!level.value || c.level===level.value) &&
        (!intake.value || c.months.includes(+intake.value)) && matchesDuration(c.duration,length.value) &&
        (!english.value || c.english===english.value) && (!q || matchesCourse(c,q)));
      count.textContent = matches.length+' / '+courses.length;
      shown=0;
      list.replaceChildren();
      if (!matches.length) list.append(make('p','xp-info',t('No results. Try fewer filters or ask an adviser.','Natija yo‘q. Filtrlarni kamaytiring yoki maslahat oling.','Ничего не найдено. Снимите часть фильтров или обратитесь к консультанту.')));
      batch();
    }
    const query = (id===active && params.get('course')) || document.getElementById('partner-search').value.trim();
    if (query && normalize(query)!==id && courses.some(c=>matchesCourse(c,query))) search.value=query;
    more.onclick = batch;
    search.oninput = refresh;
    refresh();
    if (params.get('course') && matches.length===1) list.firstElementChild.open=true;
    return box;
  }

  function campusInfo(id, info) {
    const box = make('div','xp-campus-info');
    const labels = [t('Housing','Yotoqxona','Общежитие'),t('Exchange','Almashinuv','Обмен'),t('Dual degrees','Qo‘sh diplom','Два диплома')];
    const tabs = make('div','xp-topics');
    const panel = make('p','xp-answer',info[0][i]);
    panel.id = 'campus-answer-'+id;
    panel.setAttribute('aria-live','polite');
    labels.forEach((label,n)=>{
      const button = make('button','',label);
      button.type='button';
      button.setAttribute('aria-controls',panel.id);
      button.setAttribute('aria-pressed',String(n===0));
      button.onclick=()=>{
        for (const item of tabs.children) item.setAttribute('aria-pressed',String(item===button));
        panel.textContent=info[n][i];
      };
      tabs.append(button);
    });
    box.append(tabs,panel);
    return box;
  }
  function profile(id, first) {
    const { name, meta, p, school, img } = cards.get(id);
    const section = make('article', 'xp-page');
    const art = make('div', 'xp-art');
    art.dataset.campus = id;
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
    if (p.rank) content.append(make('p','xp-meta', 'QS World University Rankings 2027 · #' + p.rank));
    if (!school) content.append(campusInfo(id,p.campus));
    const facts = make('dl', 'xp-facts');
    facts.append(fact(school ? text.school : text.example,p.programme[i]));
    const confirm = t('Ask XUMOed','XUMOed’dan so‘rang','Уточните в XUMOed');
    if (p.months.length || (other && !school)) facts.append(fact(text.dates,p.months.map(m => months[m-1]).join(' · ') || confirm));
    if (p.english || (other && !school)) facts.append(fact(t('English','Ingliz tili','Английский'),p.english || confirm));
    const guide = make(school ? 'div' : 'details','xp-guide');
    if (!school) guide.append(make('summary','',text.entry+' · '+text.example));
    guide.append(facts,make('p','xp-info',p.entry[i]));
    if (school) guide.append(make('p','xp-info',p.guide[i]));
    else content.append(programmes(id));
    content.append(guide);
    content.append(make('p','xp-note',text.note));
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
    if (params.get('course') && active===params.get('institution')) url.searchParams.set('course',params.get('course'));
    if (pair) url.searchParams.set('compare',other);
    url.hash = 'partners';
    history.replaceState(null,'',url);
  }
  function open(id, second) {
    const url = new URL(location.href);
    url.searchParams.delete('institution');
    url.searchParams.delete('compare');
    url.searchParams.delete('course');
    originalUrl = url.href;
    active = id;
    other = second && second !== id && cards.get(second)?.school === cards.get(id).school ? second : '';
    sequence = [...cards.keys()].filter(k => cards.get(k).school===cards.get(id).school && !cards.get(k).card.hidden);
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
  apply.onclick = () => enquire();
  function enquire(courseId, course) {
    const form = document.getElementById('enquiry-form');
    const selected = (courseId ? [courseId] : [active,other]).filter(Boolean).map(k=>cards.get(k));
    const note = text.details + ' — ' + selected.map(c=>c.name).join(' / ') + (course ? ' — '+course.name : '');
    const msg = form.elements.message;
    if (!msg.value.includes(note)) {
      if (msg.value.length + note.length + 1 > msg.maxLength) {
        foot.querySelector('small').textContent = t('Shorten your existing message first.','Avval xabaringizni qisqartiring.','Сначала сократите текст сообщения.');
        return;
      }
      msg.value = [note,msg.value].filter(Boolean).join('\n');
    }
    form.elements.pathway.selectedIndex = selected[0].school ? 2 : course && ['foundation','diploma'].includes(course.level) ? 4 : !course && active === 'alfa' && !other ? 4 : 1;
    if (form.elements.destination.selectedIndex !== 0) form.elements.destination.selectedIndex = 0;
    msg.dispatchEvent(new Event('input',{bubbles:true}));
    dialog.close();
    form.scrollIntoView({block:'start',behavior:'instant'});
    form.elements.name.focus({preventScroll:true});
  };
  const params = new URLSearchParams(location.search);
  if (cards.has(params.get('institution'))) open(params.get('institution'),params.get('compare'));
})();
