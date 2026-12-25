(() => {
  const fields = {
    it:/computer science|computing|software engineering|information technology|data science|cyber security|cybersecurity|artificial intelligence/i,
    engineering:/engineering/i,
    economics:/economics|econometrics/i,
    design:/interior (?:architecture|design)|applied arts and design/i,
    agriculture:/agricultur|agronomy|agribusiness|horticulture/i,
    gis:/geographic(?:al)? information|geoinformatics|geomatics/i,
    business:/business|accounting|finance|marketing/i,
    health:/medicine|nursing|dentistry|dental|pharmacy|pharmaceutical|public health/i,
    education:/education|teaching/i
  };
  const privateInstitutions = new Set(['unikl','alfa','sunway','apu','taylors']);
  const periods = {early:[1,2,3,4], mid:[5,6,7,8], late:[9,10,11,12]};
  function shortlist(catalogue, {level,subject,english,start,sector}) {
    const rows = [];
    for (const [id,courses] of Object.entries(catalogue)) {
      const type = privateInstitutions.has(id) ? 'private' : 'public';
      let best;
      for (const course of courses) {
        if (course.level==='other' || (level!=='any' && level!==course.level)) continue;
        if (subject!=='any' && !fields[subject]?.test(course.name)) continue;
        const intake = course.months.filter(m=>periods[start]?.includes(m));
        const gap = Number(english)<Number(course.english);
        // Order browsing suggestions only. Certificate equivalency requires an adviser.
        const score = 5*(type===sector) + 3*!!intake.length + !!course.duration +
          !!course.english - 2*gap - 6*['2024','2026'].includes(course.guide);
        if (!best || score>best.score) best = {id,type,course,intake,gap,score};
      }
      if (best) rows.push(best);
    }
    return rows.sort((a,b)=>b.score-a.score).slice(0,5);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = shortlist;
    return;
  }

  const catalogue = window.XUMO_CATALOGUE;
  if (!catalogue || !window.HTMLDialogElement?.prototype.showModal) return;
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
      foundation:'Foundation|Tayyorlov dasturi|Подготовительная программа',phd:'Doctorate|Doktorantura|Докторантура',
      other:'Another programme|Boshqa dastur|Другая программа',any}],
    ['subject','What would you like to study?|Qaysi yo‘nalish sizni qiziqtiradi?|Что вам интересно изучать?',{
      it:'Computer science & IT|Informatika va IT|Информатика и ИТ',
      engineering:'Engineering|Muhandislik|Инженерные науки',
      economics:'Economics|Iqtisodiyot|Экономика',
      design:'Applied arts & interior design|Amaliy san’at va interyer dizayni|Прикладное искусство и дизайн интерьера',
      agriculture:'Agricultural science|Qishloq xo‘jaligi|Аграрные науки',
      gis:'Geoinformatics|Geoinformatika|Геоинформатика',
      business:'Business & finance|Biznes va moliya|Бизнес и финансы',
      health:'Medicine & health|Tibbiyot va sog‘liqni saqlash|Медицина и здоровье',
      education:'Education|Pedagogika|Педагогика',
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
  for (const id of Object.keys(catalogue)) {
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
    const note = [title+' · '+summary.join(' / '),rows.map(r=>names[r.id]+' — '+r.course.name).join(', ')].filter(Boolean).join('\n');
    const existing = lastNote && (msg.value === lastNote || msg.value.startsWith(lastNote+'\n'))
      ? msg.value.slice(lastNote.length+1) : msg.value;
    const value = [note,existing].filter(Boolean).join('\n');
    if (value.length <= msg.maxLength) {
      msg.value = value;
      lastNote = note;
      form.elements.pathway.selectedIndex = ({diploma:4,bachelor:1,master:1,phd:1,foundation:4})[answers.level] || 6;
      form.elements.destination.selectedIndex = 0;
      msg.dispatchEvent(new Event('input',{bubbles:true}));
    } else if (!confirm(t('Your message is too long to add these answers. Open the form without adding them?|Javoblarni qo‘shish uchun xabarda joy yetarli emas. Shaklni javoblarsiz ochasizmi?|В сообщении не хватает места для ответов. Открыть форму без них?'))) return;
    dialog.close();
    form.scrollIntoView({block:'start',behavior:'instant'});
    form.elements.name.focus({preventScroll:true});
  }

  function results(panel) {
    const rows = shortlist(catalogue,answers);
    const matched = rows.length;
    const heading = make(panel,'h2','',matched
      ? t('Your shortlist|Siz uchun tanlangan o‘quv yurtlari|Ваша подборка')
      : t('Let’s refine your search|Keling, yo‘nalishni aniqlashtiramiz|Уточним ваш запрос'));
    make(panel,'p','find-hint',matched
      ? t('These examples are a starting point. An adviser can check your qualifications, English requirements and the next intake.|Bu dasturlar dastlabki tanlov uchun. Maslahatchi hujjatlaringizni, til talablarini va keyingi qabul muddatini tekshiradi.|Это предварительный список. Консультант проверит документы, требования к английскому и сроки ближайшего набора.')
      : t('Our examples don’t cover this combination yet. Add your preferred programme to the enquiry so an adviser can check it.|Ro‘yxatimizda bu tanlovga mos misol hozircha yo‘q. So‘rovda kerakli dasturni yozing, maslahatchi uni tekshiradi.|В подборке пока нет такого сочетания. Укажите нужную программу в заявке, и консультант проверит варианты.'));
    button(panel,'find-edit',t('Edit answers|Javoblarni o‘zgartirish|Изменить ответы'),()=>{step=0;render(true);});

    for (const row of rows) {
      const {id,type,intake,gap,course} = row;
      const link = make(panel,'a','find-result');
      link.href = location.pathname+'?institution='+id+'&course='+encodeURIComponent(course.name)+'#partners';
      link.target = '_blank';
      link.rel = 'noopener';
      const img = make(link,'img','');
      img.alt = '';
      img.src = 'assets/institutions/'+id+'.webp';
      const info = make(link,'span','');
      make(info,'strong','',names[id]);
      make(info,'span','',course.name);
      const details = [t(questions[5][2][type])];
      if (intake.length) details.push(...intake.map(m=>new Intl.DateTimeFormat(lang,{month:'long'}).format(new Date(2020,m-1,1))));
      if (course.guide) details.push(t('Guide |Qo‘llanma |Справочник ')+course.guide);
      if (course.english) details.push('IELTS '+course.english+(gap?t(' · above your score| · natijangizdan yuqori| · выше вашего балла'):''));
      make(info,'small','',details.join('  ·  '));
      make(link,'i','agency-arrow find-arrow').setAttribute('aria-hidden','true');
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
  if (hero) {
    const trigger = button(hero.parentNode,hero.className,title,openFinder);
    make(trigger,'i','agency-arrow').setAttribute('aria-hidden','true');
    hero.replaceWith(trigger);
  }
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
