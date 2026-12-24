(() => {
  // Classify the single example in each profile, never the entire course catalogue.
  const examples = {
    um: ['bachelor','it','public','school'],
    iium: ['bachelor','it','public'],
    utm: ['bachelor','it','public','school'],
    ukm: ['bachelor','economics','public'],
    upm: ['bachelor','agriculture','public'],
    unikl: ['bachelor','engineering','private'],
    uitm: ['master','gis','public','degree'],
    sunway: ['bachelor','it','private','alevel'],
    apu: ['bachelor','it','private'],
    alfa: ['diploma','design','private','school'],
    taylors: ['bachelor','it','private','alevel']
  };
  const periods = {early:[1,2,3,4], mid:[5,6,7,8], late:[9,10,11,12]};
  function shortlist(profiles, {level,subject,certificate,english,start,sector}) {
    const rows = [];
    for (const [id,[degree,field,type,route]] of Object.entries(examples)) {
      const p = profiles[id];
      if (!p || (level !== 'any' && level !== degree)) continue;
      const relevant = subject === 'any' || subject === field;
      const intake = p.months.filter(m => periods[start]?.includes(m));
      const threshold = Number(p.english.match(/IELTS(?: Academic)? (\d\.\d)/)?.[1]);
      const gap = Number(english) < threshold;
      const preferred = type === sector;
      const qualification = certificate === route;
      // Unknown requirements are neutral. Scores only order examples for browsing.
      const score = 20 * relevant + 5 * preferred + 3 * !!intake.length + 2 * qualification - gap;
      rows.push({id,type,field,relevant,intake,gap,qualification,score});
    }
    rows.sort((a,b) => b.score - a.score);
    if (!rows.some(row=>row.relevant)) return [];
    if (subject === 'any') {
      // When preferences tie, show a variety of subjects before repeating one.
      const seen = new Set();
      for (const row of rows) {
        row.repeat = seen.has(row.field);
        seen.add(row.field);
      }
      rows.sort((a,b)=>b.score-a.score || a.repeat-b.repeat);
    }
    return rows.slice(0, Math.max(3, Math.min(5, rows.filter(r => r.relevant).length)));
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = shortlist;
    return;
  }

  const profiles = window.XUMO_PROFILES;
  if (!profiles || !window.HTMLDialogElement?.prototype.showModal) return;
  const lang = document.documentElement.lang;
  const i = ({uz:1,ru:2})[lang] || 0;
  const t = text => text.split('|')[i];
  const title = t('Find my university|Universitet tanlash|Подобрать вуз');
  const any = 'Help me decide|Tanlashda yordam kerak|Нужен совет';
  const questions = [
    ['level','Which qualification are you aiming for?|Qaysi bosqichda o‘qimoqchisiz?|На какую программу хотите поступить?',{
      diploma:'College diploma|Kollej diplomi|Диплом колледжа',
      bachelor:'Bachelor’s degree|Bakalavriat|Бакалавриат',
      master:'Master’s degree|Magistratura|Магистратура',
      other:'Another programme|Boshqa dastur|Другая программа',any}],
    ['subject','What would you like to study?|Qaysi yo‘nalish sizni qiziqtiradi?|Что вам интересно изучать?',{
      it:'Computer science & IT|Informatika va IT|Информатика и ИТ',
      engineering:'Mechanical engineering|Mashinasozlik|Машиностроение',
      economics:'Economics|Iqtisodiyot|Экономика',
      design:'Interior architecture|Interyer arxitekturasi|Архитектура интерьера',
      agriculture:'Agricultural science|Qishloq xo‘jaligi|Аграрные науки',
      gis:'Geoinformatics|Geoinformatika|Геоинформатика',
      other:'Another subject|Boshqa yo‘nalish|Другое направление',any}],
    ['certificate','What qualification will you have when you apply?|Hujjat topshirayotganda qaysi diplom yoki attestatingiz bo‘ladi?|Какой документ об образовании у вас будет к моменту подачи заявки?',{
      school:'School leaving certificate|Maktab attestati|Школьный аттестат',
      alevel:'A Levels|A Levels|A Levels',
      prep:'Foundation certificate|Foundation sertifikati|Сертификат Foundation',
      college:'College diploma|Kollej diplomi|Диплом колледжа',
      degree:'University degree|Oliy ma’lumot diplomi|Диплом вуза',
      other:'Other or unsure|Boshqa yoki hali bilmayman|Другое или пока не знаю'}],
    ['english','Do you have an IELTS Academic score?|IELTS Academic natijangiz qanday?|Какой у вас балл IELTS Academic?',{
      none:'No result yet|Hali topshirmadim yoki natijani kutyapman|Пока нет результата',
      '4.5':'Below 5.0|5.0 dan past|Ниже 5.0','5.0':'5.0|5.0|5.0','5.5':'5.5|5.5|5.5','6.0':'6.0+|6.0+|6.0+',
      other:'Another English test|Boshqa imtihon topshirdim|Другой экзамен по английскому'}],
    ['start','When would you like to start?|O‘qishni qachon boshlamoqchisiz?|Когда хотите начать учёбу?',{
      early:'January – April|Yanvar – aprel|Январь – апрель',
      mid:'May – August|May – avgust|Май – август',
      late:'September – December|Sentabr – dekabr|Сентябрь – декабрь',
      any:'I’m flexible|Istalgan vaqtda|В любое время'}],
    ['sector','Which type of institution do you prefer?|Qaysi turdagi o‘quv yurtini afzal ko‘rasiz?|Какой тип учебного заведения предпочитаете?',{
      public:'Public|Davlat|Государственное',private:'Private|Xususiy|Частное',any:'Either|Farqi yo‘q|Без разницы'}]
  ];
  const names = {};
  for (const id of Object.keys(examples)) {
    const logo = document.querySelector('img[src$="/'+id+'.webp"]');
    names[id] = logo?.closest('[data-partner-kind]')?.querySelector('.university-name')?.textContent;
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'finder';
  dialog.setAttribute('aria-labelledby','finder-title');
  document.body.append(dialog);

  const make = (parent, tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  };
  const button = (parent, cls, text, action) => {
    const b = make(parent,'button',cls,text);
    b.type = 'button';
    b.onclick = action;
    return b;
  };
  const head = make(dialog,'div','find-head');
  make(head,'span','', 'XUMOed  /  '+title);
  button(head,'find-close','×',()=>dialog.close()).ariaLabel = t('Close|Yopish|Закрыть');
  const track = make(dialog,'div','find-track');
  const progress = make(track,'div','');
  const body = make(dialog,'div','find-body');
  const foot = make(dialog,'div','find-foot');
  let step = 0, answers = {}, lastNote = '';

  function transfer(rows) {
    const form = document.getElementById('enquiry-form');
    const msg = form.elements.message;
    const summary = questions.map(([key,,options])=>t(options[answers[key]]));
    summary[3] = 'IELTS Academic — '+summary[3];
    const note = [title+' · '+summary.join(' / '),rows.filter(r=>r.relevant).map(r=>names[r.id]).join(', ')].filter(Boolean).join('\n');
    const existing = lastNote && (msg.value === lastNote || msg.value.startsWith(lastNote+'\n'))
      ? msg.value.slice(lastNote.length+1) : msg.value;
    const value = [note,existing].filter(Boolean).join('\n');
    if (value.length <= msg.maxLength) {
      msg.value = value;
      lastNote = note;
      form.elements.pathway.selectedIndex = ({diploma:4,bachelor:1,master:1})[answers.level] || 6;
      form.elements.destination.selectedIndex = 0;
      msg.dispatchEvent(new Event('input',{bubbles:true}));
    } else if (!confirm(t('Your message is too long to add these answers. Open the form without adding them?|Javoblarni qo‘shish uchun xabarda joy yetarli emas. Shaklni javoblarsiz ochasizmi?|В сообщении не хватает места для ответов. Открыть форму без них?'))) return;
    dialog.close();
    form.scrollIntoView({block:'start',behavior:'instant'});
    form.elements.name.focus({preventScroll:true});
  }

  function results(panel) {
    const rows = shortlist(profiles,answers);
    const matched = rows.some(row=>row.relevant);
    const heading = make(panel,'h2','',matched
      ? t('Your shortlist|Siz uchun tanlangan o‘quv yurtlari|Ваша подборка')
      : t('Let’s refine your search|Keling, yo‘nalishni aniqlashtiramiz|Уточним ваш запрос'));
    make(panel,'p','find-hint',matched
      ? t('These examples are a starting point. An adviser can check your qualifications, English requirements and the next intake.|Bu dasturlar dastlabki tanlov uchun. Maslahatchi hujjatlaringizni, til talablarini va keyingi qabul muddatini tekshiradi.|Это предварительный список. Консультант проверит документы, требования к английскому и сроки ближайшего набора.')
      : t('Our examples don’t cover this combination yet. Add your preferred programme to the enquiry so an adviser can check it.|Ro‘yxatimizda bu tanlovga mos misol hozircha yo‘q. So‘rovda kerakli dasturni yozing, maslahatchi uni tekshiradi.|В подборке пока нет такого сочетания. Укажите нужную программу в заявке, и консультант проверит варианты.'));
    button(panel,'find-edit',t('Edit answers|Javoblarni o‘zgartirish|Изменить ответы'),()=>{step=0;render(true);});
    let alternatives = false;
    for (const row of rows) {
      const {id,type,intake,gap,qualification,relevant} = row;
      if (!relevant && !alternatives) {
        make(panel,'h3','find-alt',t('Other subjects at this level|Shu bosqichdagi boshqa yo‘nalishlar|Другие направления на этом уровне'));
        alternatives = true;
      }
      const p = profiles[id];
      const link = make(panel,'a','find-result');
      link.href = location.pathname+'?institution='+id+'#partners';
      link.target = '_blank';
      link.rel = 'noopener';
      const img = make(link,'img','');
      img.alt = '';
      img.src = 'assets/institutions/'+id+'.webp';
      const info = make(link,'span','');
      make(info,'strong','',names[id]);
      make(info,'span','',p.programme[i]);
      const details = [t(questions[5][2][type])];
      if (intake.length) details.push(...intake.map(m=>new Intl.DateTimeFormat(lang,{month:'long'}).format(new Date(2020,m-1,1))));
      if (qualification) details.push(t('See entry route|Qabul shartlarini ko‘ring|См. условия поступления'));
      if (p.english) details.push(p.english+(gap?t(' · above your score| · natijangizdan yuqori| · выше вашего балла'):''));
      make(info,'small','',details.join('  ·  '));
      make(link,'span','find-arrow','↗');
    }
    make(panel,'p','find-hint',t('You can edit your answers in the form before sending.|Yuborishdan oldin javoblaringizni shaklda tahrirlashingiz mumkin.|Перед отправкой ответы можно изменить в форме.'));
    button(foot,'find-back',t('Start over|Qayta boshlash|Начать заново'),()=>{answers={}; step=0; render(true);});
    button(foot,'find-next',t('Add to enquiry|So‘rovga qo‘shish|Добавить в заявку')+' →',()=>transfer(rows));
    return heading;
  }

  function render(back=false) {
    body.replaceChildren();
    foot.replaceChildren();
    const panel = make(body,'div','find-panel'+(back?' find-reverse':''));
    const done = step === questions.length;
    progress.style.width = (done ? 100 : (step+1)/questions.length*100)+'%';
    let heading;
    if (done) heading = results(panel);
    else {
      const [key,label,options] = questions[step];
      make(panel,'div','find-count','0'+(step+1)+'  /  0'+questions.length+'    ·    '+t('Malaysia|Malayziya|Малайзия'));
      heading = make(panel,'h2','',t(label));
      const group = make(panel,'div','find-grid');
      group.setAttribute('role','radiogroup');
      group.setAttribute('aria-labelledby','finder-title');
      if (step) button(foot,'find-back','← '+t('Back|Orqaga|Назад'),()=>{step--;render(true);});
      const next = button(foot,'find-next',(step===questions.length-1?t('See results|Natijalar|К подборке'):t('Next|Keyingisi|Далее'))+' →',()=>{step++;render();});
      next.disabled = !answers[key];
      for (const [value,text] of Object.entries(options)) {
        const option = make(group,'label','');
        const radio = make(option,'input','');
        radio.type='radio';
        radio.name='finder-'+key;
        radio.checked = answers[key]===value;
        radio.onchange = ()=>{answers[key]=value;next.disabled=false;};
        make(option,'span','',t(text));
      }
      if (!step) make(panel,'p','find-hint',t('Six questions. Your answers stay in this tab until you send an enquiry.|Olti savol. So‘rov yubormaguningizcha javoblar faqat shu oynada qoladi.|Шесть вопросов. Ответы останутся в этой вкладке, пока вы не отправите заявку.'));
    }
    heading.id='finder-title';
    heading.tabIndex=-1;
    body.scrollTop=0;
    heading.focus({preventScroll:true});
  }

  function openFinder() {
    dialog.showModal();
    render();
  }
  const hero = document.querySelector('.hero-actions a[href="#partners"]');
  if (hero) hero.replaceWith(button(hero.parentNode,hero.className,title+' ↗',openFinder));
  const directory = document.querySelector('.partner-explorer');
  const banner = document.createElement('div');
  banner.className='find-banner';
  make(banner,'span','',t('Which university fits your plans?|Qaysi universitet sizga mos?|Какой вуз вам подойдёт?'));
  button(banner,'find-next',title+' →',openFinder);
  directory.before(banner);
  const url = new URL(location.href);
  if (url.searchParams.get('finder')==='1' && !url.searchParams.has('institution')) {
    url.searchParams.delete('finder');
    history.replaceState(history.state,'',url);
    openFinder();
  }
})();
