/* ==========================================================
   LUMA DENTAL — app.js
   كل البيانات هنا. تعديل الأسماء أو النصوص أو الصور من المكان ده.
   ========================================================== */

const DOCTORS = [
  {
    id: 'doc-1',
    name: 'د. لُمى عبد الرحمن',
    role: 'تجميل وتقويم الأسنان',
    img: 'images/doc-1.jpg',
    quote: 'أدق تفصيل هو اللي بيفرق.',
    bio: 'بتشتغل على التفاصيل الصغيرة: الحدّة، واللون، والخط اللي بيبان في الصورة. مسؤولة عن قسم التجميل والتقويم.',
    long: 'بنتعامل مع الحالة كخطة كاملة مش كسن واحد. بنبدأ بصور وأشعة ومقاسات، وبعدها بنعرض على المريض الشكل النهائي قبل ما نلمس أي حاجة. أغلب حالات التجميل بتخلص في جلستين، والتقويم الشفاف بيتابع كل ست أسابيع.',
    exp: '14 سنة',
    cases: '2,400 حالة',
    tags: ['فينير وقشور', 'تقويم شفاف', 'تجميل اللثة'],
    areas: ['فينير وقشور', 'تقويم شفاف', 'تجميل اللثة', 'إعادة تأهيل الابتسامة']
  },
  {
    id: 'doc-2',
    name: 'د. كريم السيد',
    role: 'جراحة الفم والزرع',
    img: 'images/doc-2.jpg',
    quote: 'الزرع قرار، ومش بناخده في يوم.',
    bio: 'الزرع عنده خطة مرسومة على الأشعة قبل ما يبدأ، والمريض بيشوفها ويوافق عليها.',
    long: 'بنخطط على الأشعة المقطعية قبل الجراحة، وبنحدد مكان الزرع وعمقه قبل الدخول. أغلب حالات الزرع الواحد بتخلص في جلسة واحدة تحت تخدير موضعي، والالتحام بياخد من 3 لـ 4 شهور قبل التركيبة.',
    exp: '17 سنة',
    cases: '1,800 زرعة',
    tags: ['زراعة فورية', 'ترقيع عظم', 'خلع جراحي'],
    areas: ['زراعة فورية', 'ترقيع عظم', 'خلع جراحي', 'رفع الجيب الأنفي']
  },
  {
    id: 'doc-3',
    name: 'د. هالة منصور',
    role: 'أسنان الأطفال',
    img: 'images/doc-5.jpg',
    quote: 'الطفل اللي مش خايف، بيتعالج صح.',
    bio: 'الزيارة الأولى عندها بتبدأ بالكلام قبل أي أداة، والطفل بيقعد في الكرسي وهو مطمّن.',
    long: 'الطفل اللي دخل مرة وهو خايف بيكره العيادة عشر سنين. عشان كده الزيارة الأولى عندنا تعريف مش علاج: بنتكلم، بنشوف الكرسي، وبنعمل فحص بسيط. العلاج بيبدأ في الزيارة اللي بعدها، وبميعاد قصير.',
    exp: '11 سنة',
    cases: '4,200 زيارة',
    tags: ['زيارة تعريفية', 'حشو أطفال', 'فلورايد'],
    areas: ['زيارة تعريفية', 'حشو أسنان لبنية', 'تلميع وفلورايد', 'متابعة النمو']
  },
  {
    id: 'doc-4',
    name: 'د. طارق فؤاد',
    role: 'علاج الجذور',
    img: 'images/doc-4.jpg',
    quote: 'الجذر بيتحفظ، مش بيتشال.',
    bio: 'بيشتغل تحت الميكروسكوب، وبيحاول يخلّص الجلسة في مرة واحدة بدل تلات.',
    long: 'علاج الجذر مش خلع مؤجل. بنشيل الالتهاب ونسيب السن في مكانه. الشغل تحت الميكروسكوب بيخلي القنوات الضيقة واضحة، وده اللي بيقلل عدد الجلسات ونسبة إعادة العلاج.',
    exp: '19 سنة',
    cases: '2,900 جذر',
    tags: ['ميكروسكوب', 'إعادة علاج', 'التهاب حول الذروة'],
    areas: ['علاج جذور أولي', 'إعادة علاج جذور', 'تحت الميكروسكوب', 'التهاب حول الذروة']
  },
  {
    id: 'doc-5',
    name: 'د. مي حسن',
    role: 'الوقاية وتنظيف الأسنان',
    img: 'images/doc-3.jpg',
    quote: 'أرخص علاج هو اللي مش محتاجه.',
    bio: 'بتشرح طريقة التنظيف الصح في خمس دقايق، وبتفضل تتابع كل ست شهور.',
    long: 'الوقاية أرخص وأسهل من أي علاج. الجلسة بتشمل تنظيف وتلميع وفحص للثة، وبعدها خطة عناية منزلية مكتوبة على مقاس حالة المريض، مع ميعاد متابعة ثابت.',
    exp: '7 سنوات',
    cases: '3,100 جلسة',
    tags: ['تنظيف وتلميع', 'علاج اللثة', 'تبييض'],
    areas: ['تنظيف وتلميع', 'علاج اللثة', 'حشو وقائي', 'تبييض']
  },
  {
    id: 'doc-6',
    name: 'د. عمر شريف',
    role: 'التركيبات',
    img: 'images/doc-6.jpg',
    quote: 'التركيبة الحلوة مش بتتبان.',
    bio: 'بيظبط اللون والشكل مع صورة الوش، عشان التركيبة متبانش.',
    long: 'التركيبة الحلوة هي اللي محدش واخد باله منها. بناخد لون في ضوء النهار، وبنراعي شكل الوش وطول الشفايف، وبنجرب التركيبة قبل التثبيت النهائي.',
    exp: '9 سنوات',
    cases: '1,500 تركيبة',
    tags: ['تاج زيركون', 'جسور', 'تركيبات متحركة'],
    areas: ['تاج زيركون', 'جسور', 'تركيبات متحركة', 'تجميل بعد الزرع']
  }
];

const ARTICLES = [
  {
    cat: 'زراعة',
    title: 'زراعة الأسنان: إزاي الرحلة بتمشي',
    sub: 'من أول فحص وأشعة لمرحلة الالتحام لتركيب التاج. الخطوات والوقت المتوقع في كل مرحلة.',
    img: 'images/art-1.jpg',
    time: '4 دقائق قراءة'
  },
  {
    cat: 'تقويم',
    title: 'التقويم الشفاف: لمين يناسب فعلًا',
    sub: 'مش كل حالة تصلح للتقويم الشفاف. الحالات اللي بيشتغل فيها كويس، واللي محتاجة تقويم تقليدي.',
    img: 'images/art-2.jpg',
    time: '6 دقائق قراءة'
  },
  {
    cat: 'علاج الجذور',
    title: 'ليه بنحافظ على الجذر بدل الخلع',
    sub: 'الخلع أسرع، بس مش دايمًا أصح. إيه اللي بيحصل في الجلسة، وإمتى الجذر فعلًا مش بيترجع.',
    img: 'images/art-3.jpg',
    time: '5 دقائق قراءة'
  }
];

const pad2 = n => String(n).padStart(2, '0');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- header ---------- */
const head = $('#head');
if (head) {
  const onScroll = () => head.classList.toggle('is-stuck', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- hero slideshow ---------- */
const heroImgs = $$('.hero-img');
const heroSlides = $$('.hero-slide');
let heroIdx = 0, heroTimer = null;
function showHero(i) {
  heroIdx = i;
  heroImgs.forEach((el, k) => el.classList.toggle('is-on', k === i));
  heroSlides.forEach((el, k) => el.classList.toggle('is-on', k === i));
}
if (heroSlides.length > 1) {
  const tick = () => showHero((heroIdx + 1) % heroSlides.length);
  const start = () => { stop(); heroTimer = setInterval(tick, 6800); };
  const stop = () => { if (heroTimer) clearInterval(heroTimer); heroTimer = null; };
  start();
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
}

/* ---------- team stage ---------- */
const stage = $('#stage');
if (stage) {
  const burger = $('#burger'), mnav = $('#mnav');
  if (burger && mnav) {
    const setMenu = open => {
      mnav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setMenu(!mnav.classList.contains('is-open')));
    mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  }

  const figuresEl = $('#figures');
  figuresEl.innerHTML = DOCTORS.map((d, i) =>
    `<div class="fig" data-i="${i}"><img src="${d.img}" alt="${d.name}" loading="${i < 3 ? 'eager' : 'lazy'}"></div>`
  ).join('');
  const figs = $$('.fig', figuresEl);
  let active = 0;

  function layout() {
    const W = stage.clientWidth;
    const spacing = W < 640 ? W * 0.55 : Math.min(W * 0.225, 300);
    const half = Math.floor(DOCTORS.length / 2);
    figs.forEach((el, i) => {
      const d = ((i - active + DOCTORS.length + half) % DOCTORS.length) - half;
      const ad = Math.abs(d);
      const x = -d * spacing;
      const s = ad === 0 ? 1 : Math.max(0.62, 0.92 - 0.07 * (ad - 1));
      const o = ad === 0 ? 1 : Math.max(0.08, 0.64 - 0.14 * (ad - 1));
      const b = ad === 0 ? 1 : Math.max(0.28, 0.74 - 0.12 * (ad - 1));
      el.style.transform = `translateX(calc(-50% + ${x}px)) scale(${s})`;
      el.style.opacity = o;
      el.style.filter = `brightness(${b}) saturate(.9)`;
      el.style.zIndex = String(20 - ad);
      el.classList.toggle('is-far', ad > 0);
    });
  }

  const nameEl = $('#doc-name'), roleEl = $('#doc-role'), bioEl = $('#doc-bio'),
        tagsEl = $('#doc-tags'), linkEl = $('#doc-link'), nowEl = $('#team-now'),
        infoEl = $('#doc-info');

  function setActive(i) {
    active = (i + DOCTORS.length) % DOCTORS.length;
    layout();
    const d = DOCTORS[active];
    infoEl.classList.add('is-swap');
    setTimeout(() => {
      nameEl.textContent = d.name;
      roleEl.textContent = d.role;
      bioEl.textContent = d.bio;
      tagsEl.innerHTML = d.tags.map(t => `<span>${t}</span>`).join('');
      linkEl.setAttribute('href', `doctor.html?id=${d.id}`);
      nowEl.textContent = pad2(active + 1);
      infoEl.classList.remove('is-swap');
    }, 220);
  }

  $('#team-next').addEventListener('click', () => setActive(active + 1));
  $('#team-prev').addEventListener('click', () => setActive(active - 1));
  figs.forEach((el, i) => el.addEventListener('click', () => setActive(i)));

  /* drag / swipe */
  let dragX = null;
  stage.addEventListener('pointerdown', e => { dragX = e.clientX; });
  stage.addEventListener('pointerup', e => {
    if (dragX === null) return;
    const dx = e.clientX - dragX; dragX = null;
    if (Math.abs(dx) > 42) setActive(active + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('pointercancel', () => { dragX = null; });

  window.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') setActive(active + 1);
    if (e.key === 'ArrowRight') setActive(active - 1);
  });
  window.addEventListener('resize', layout);

  setActive(0);
  // أول رسم بعد تحميل الصور عشان المقاسات
  window.addEventListener('load', layout);
}

/* ---------- articles ---------- */
const readCopy = $('#read-copy');
if (readCopy) {
  let ri = 0;
  const mediaEl = $('#read-media'), imgEl = $('#read-img');
  const idxEl = $('#read-idx'), catEl = $('#read-cat'), titleEl = $('#read-title'), subEl = $('#read-sub');
  function setRead(i) {
    ri = (i + ARTICLES.length) % ARTICLES.length;
    const a = ARTICLES[ri];
    readCopy.classList.add('out'); mediaEl.classList.add('out');
    setTimeout(() => {
      idxEl.textContent = pad2(ri + 1);
      catEl.textContent = a.cat;
      titleEl.textContent = a.title;
      subEl.textContent = a.sub + ' · ' + a.time;
      imgEl.src = a.img;
      imgEl.alt = a.title;
      readCopy.classList.remove('out'); mediaEl.classList.remove('out');
    }, 240);
  }
  $('#read-next').addEventListener('click', () => setRead(ri + 1));
  $('#read-prev').addEventListener('click', () => setRead(ri - 1));
  setRead(0);
}

/* ---------- doctor page ---------- */
const profile = $('#profile');
if (profile) {
  const id = new URLSearchParams(location.search).get('id') || 'doc-1';
  const d = DOCTORS.find(x => x.id === id) || DOCTORS[0];
  document.title = d.name + ' — عيادة لُمى';
  $('#p-name').textContent = d.name;
  $('#p-role').textContent = d.role;
  $('#p-quote').textContent = '«' + d.quote + '»';
  $('#p-long').textContent = d.long;
  $('#p-exp').textContent = d.exp;
  $('#p-cases').textContent = d.cases;
  $('#p-cap-name').textContent = d.name;
  $('#p-cap-role').textContent = d.role;
  $('#p-img').src = d.img;
  $('#p-img').alt = d.name;
  $('#p-areas').innerHTML = d.areas.map(a => `<li>${a}</li>`).join('');
  $('#p-book').setAttribute('href', 'index.html#book');
  const idx = DOCTORS.indexOf(d);
  $('#p-idx').textContent = pad2(idx + 1);
  const prev = DOCTORS[(idx - 1 + DOCTORS.length) % DOCTORS.length];
  const next = DOCTORS[(idx + 1) % DOCTORS.length];
  $('#p-prev').setAttribute('href', `doctor.html?id=${prev.id}`);
  $('#p-next').setAttribute('href', `doctor.html?id=${next.id}`);
}

/* ---------- reveal ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* fallback: أي عنصر عدّى فوق الشاشة يظهر فورًا */
let sweepQueued = false;
function sweep() {
  sweepQueued = false;
  $$('.reveal:not(.in)').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) el.classList.add('in');
  });
}
window.addEventListener('scroll', () => {
  if (!sweepQueued) { sweepQueued = true; requestAnimationFrame(sweep); }
}, { passive: true });
window.addEventListener('load', sweep);
setTimeout(sweep, 900);
