/* University Hub - تذكيرات أثناء الدراسة (آيات وأذكار)
   - يُحتسب الوقت فقط أثناء ظهور الصفحة ووجود نشاط (تمرير، نقر، لمس، كتابة).
   - الإعدادات والوقت المتراكم محفوظان في المتصفح، ويستمران بين الصفحات.
   - للتجربة السريعة: أضف ?remindtest=1 إلى رابط الصفحة (يظهر التذكير بعد 10 ثوانٍ).
*/
(function () {
  'use strict';

  /* ================= المحتوى (عدّله أو أضف إليه) ================= */
  // type: quran = آية | adhkar = ذكر أو دعاء أو حديث
  var ITEMS = [
    { type: 'quran', label: 'آية كريمة', text: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', src: 'البقرة: 152' },
    { type: 'quran', label: 'آية كريمة', text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', src: 'الرعد: 28' },
    { type: 'quran', label: 'آية كريمة', text: 'وَقُل رَّبِّ زِدْنِي عِلْمًا', src: 'طه: 114' },
    { type: 'quran', label: 'آية كريمة', text: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ', src: 'المجادلة: 11' },
    { type: 'quran', label: 'آية كريمة', text: 'قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ', src: 'الزمر: 9' },
    { type: 'quran', label: 'آية كريمة', text: 'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ', src: 'فاطر: 28' },
    { type: 'quran', label: 'آية كريمة', text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا', src: 'الشرح: 5-6' },
    { type: 'quran', label: 'آية كريمة', text: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', src: 'الطلاق: 3' },
    { type: 'quran', label: 'آية كريمة', text: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا', src: 'البقرة: 286' },
    { type: 'quran', label: 'آية كريمة', text: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي', src: 'طه: 25-26' },
    { type: 'quran', label: 'آية كريمة', text: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', src: 'البقرة: 153' },
    { type: 'quran', label: 'آية كريمة', text: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', src: 'آل عمران: 173' },
    { type: 'quran', label: 'آية كريمة', text: 'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ', src: 'النجم: 39' },

    { type: 'adhkar', label: 'ذكر', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', src: 'متفق عليه' },
    { type: 'adhkar', label: 'ذكر', text: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', src: 'متفق عليه' },
    { type: 'adhkar', label: 'ذكر', text: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ', src: 'رواه مسلم' },
    { type: 'adhkar', label: 'ذكر', text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', src: 'متفق عليه' },
    { type: 'adhkar', label: 'استغفار', text: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', src: '' },
    { type: 'adhkar', label: 'صلاة على النبي ﷺ', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', src: '' },
    { type: 'adhkar', label: 'دعاء', text: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا', src: 'رواه الترمذي وابن ماجه' },
    { type: 'adhkar', label: 'دعاء', text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا', src: 'رواه ابن ماجه' },
    { type: 'adhkar', label: 'دعاء', text: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا', src: 'رواه ابن حبان' },
    { type: 'adhkar', label: 'حديث شريف', text: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ', src: 'رواه مسلم' }
  ];

  var INTERVALS = [0, 15, 30, 45, 60];   // بالدقائق (0 = إيقاف)
  var DEFAULT_INTERVAL = 15;
  var IDLE_LIMIT = 300;                  // ثوانٍ (5 دقائق) بلا نشاط تُوقف العدّ

  /* ================= الإعدادات والتخزين ================= */
  var TEST = /[?&]remindtest=1/.test(location.search);
  var K_INT = 'uh_remind_interval', K_EL = 'uh_remind_elapsed', K_TYPE = 'uh_remind_type';

  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, val) { try { localStorage.setItem(key, String(val)); } catch (e) { /* التخزين غير متاح */ } }

  function getInterval() {
    var v = parseInt(load(K_INT), 10);
    return INTERVALS.indexOf(v) === -1 ? DEFAULT_INTERVAL : v;
  }
  function getType() {
    var v = load(K_TYPE);
    return v === 'quran' || v === 'adhkar' ? v : 'all';
  }
  function threshold() { return TEST ? 10 : getInterval() * 60; }

  var elapsed = Math.max(0, parseInt(load(K_EL), 10) || 0);
  var lastActivity = Date.now();
  var lastIndex = -1;

  /* ================= الواجهة ================= */
  var fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';
  document.head.appendChild(fontLink);

  var css = document.createElement('style');
  css.textContent = [
    '.rm-root{position:fixed;inset:auto 16px 16px auto;z-index:60;font-family:"Cairo",system-ui,sans-serif;direction:rtl}',
    '.rm-fab{width:48px;height:48px;border-radius:50%;border:1px solid #bfdbfe;background:#fff;font-size:22px;line-height:1;cursor:pointer;box-shadow:0 8px 22px rgba(15,23,42,.18);transition:transform .2s ease}',
    '.rm-fab:hover{transform:translateY(-2px)}',
    '.rm-fab:focus-visible,.rm-btn:focus-visible,.rm-root select:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}',
    '.rm-panel{position:absolute;bottom:60px;right:0;width:min(300px,calc(100vw - 32px));padding:16px;background:#fff;border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 14px 34px rgba(15,23,42,.18);color:#0f172a}',
    '.rm-panel[hidden],.rm-card[hidden]{display:none}',
    '.rm-panel h3{margin:0 0 10px;font-size:1.02rem;font-weight:800}',
    '.rm-panel label{display:block;margin:10px 0 4px;font-size:.88rem;font-weight:700;color:#475569}',
    '.rm-panel select{width:100%;padding:8px 10px;border:1.5px solid #cbd5e1;border-radius:10px;background:#f8fafc;font:inherit}',
    '.rm-info{margin:10px 0 0;font-size:.85rem;color:#475569}',
    '.rm-btn{padding:8px 14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font:inherit;font-weight:700;font-size:.9rem;cursor:pointer}',
    '.rm-btn:hover{border-color:#2563eb;background:#eff6ff;color:#2563eb}',
    '.rm-btn.primary{border-color:transparent;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff}',
    '.rm-btn.primary:hover{background:#1e40af;color:#fff}',
    '.rm-panel .rm-btn{width:100%;margin-top:12px}',
    '.rm-card{position:fixed;bottom:76px;right:16px;left:16px;margin:0 auto;width:min(460px,calc(100vw - 32px));padding:20px 20px 16px;background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 58%,#2563eb 100%);color:#fff;border-radius:20px;box-shadow:0 18px 44px rgba(15,23,42,.35);animation:rm-in .35s ease}',
    '.rm-tag{display:inline-block;padding:2px 12px;border-radius:999px;font-size:.8rem;font-weight:700;color:#e0f2fe;background:rgba(125,211,252,.2);border:1px solid rgba(125,211,252,.35)}',
    '.rm-text{margin:12px 0 6px;font-size:1.35rem;line-height:2.1;text-align:center}',
    '.rm-text.quran{font-family:"Amiri Quran","Cairo",serif;font-size:1.5rem}',
    '.rm-src{margin:0;text-align:center;font-size:.85rem;color:#bfdbfe}',
    '.rm-actions{display:flex;gap:8px;justify-content:center;margin-top:14px}',
    '.rm-card .rm-btn{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3);color:#fff}',
    '.rm-card .rm-btn:hover{background:rgba(255,255,255,.22);color:#fff}',
    '@keyframes rm-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}',
    '@media (prefers-reduced-motion:reduce){.rm-card{animation:none}.rm-fab{transition:none}}'
  ].join('');
  document.head.appendChild(css);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  var root = el('div', 'rm-root');

  // زر الإعدادات
  var fab = el('button', 'rm-fab', '📿');
  fab.type = 'button';
  fab.setAttribute('aria-label', 'إعدادات التذكير أثناء الدراسة');
  fab.setAttribute('aria-expanded', 'false');

  // لوحة الإعدادات
  var panel = el('div', 'rm-panel');
  panel.hidden = true;
  panel.appendChild(el('h3', '', 'تذكير أثناء الدراسة'));

  var lblInt = el('label', '', 'التذكير كل');
  var selInt = el('select');
  selInt.id = 'rmInterval';
  lblInt.htmlFor = 'rmInterval';
  INTERVALS.forEach(function (m) {
    var o = el('option', '', m === 0 ? 'إيقاف التذكير' : m + ' دقيقة');
    o.value = m;
    selInt.appendChild(o);
  });

  var lblType = el('label', '', 'نوع التذكير');
  var selType = el('select');
  selType.id = 'rmType';
  lblType.htmlFor = 'rmType';
  [['all', 'آيات وأذكار'], ['quran', 'آيات فقط'], ['adhkar', 'أذكار وأدعية فقط']].forEach(function (p) {
    var o = el('option', '', p[1]);
    o.value = p[0];
    selType.appendChild(o);
  });

  var info = el('p', 'rm-info');
  info.setAttribute('aria-live', 'polite');
  var nowBtn = el('button', 'rm-btn', 'عرض تذكير الآن');
  nowBtn.type = 'button';
  var note = el('p', 'rm-info', 'يُحتسب الوقت أثناء بقاء الصفحة ظاهرة ونشطة فقط.');

  [lblInt, selInt, lblType, selType, info, nowBtn, note].forEach(function (n) { panel.appendChild(n); });

  // بطاقة التذكير
  var card = el('div', 'rm-card');
  card.hidden = true;
  card.setAttribute('role', 'status');
  card.setAttribute('aria-live', 'polite');
  var tag = el('span', 'rm-tag');
  var txt = el('p', 'rm-text');
  var src = el('p', 'rm-src');
  var actions = el('div', 'rm-actions');
  var moreBtn = el('button', 'rm-btn', 'آخر');
  var closeBtn = el('button', 'rm-btn primary', 'جزاك الله خيراً');
  moreBtn.type = closeBtn.type = 'button';
  moreBtn.style.cssText = closeBtn.style.cssText = '';
  actions.appendChild(moreBtn);
  actions.appendChild(closeBtn);
  [tag, txt, src, actions].forEach(function (n) { card.appendChild(n); });

  root.appendChild(card);
  root.appendChild(panel);
  root.appendChild(fab);

  /* ================= المنطق ================= */
  function pool() {
    var t = getType();
    return ITEMS.filter(function (i) { return t === 'all' || i.type === t; });
  }

  function showReminder() {
    var list = pool();
    if (!list.length) return;
    var idx, tries = 0;
    do { idx = Math.floor(Math.random() * list.length); tries++; }
    while (list.length > 1 && list[idx] === ITEMS[lastIndex] && tries < 10);
    var item = list[idx];
    lastIndex = ITEMS.indexOf(item);

    tag.textContent = item.label;
    txt.textContent = item.text;
    txt.className = 'rm-text' + (item.type === 'quran' ? ' quran' : '');
    src.textContent = item.src;
    src.hidden = !item.src;
    card.hidden = false;
  }

  function updateInfo() {
    var interval = getInterval();
    if (!interval && !TEST) { info.textContent = 'التذكير متوقف حالياً.'; return; }
    var left = Math.max(0, threshold() - elapsed);
    info.textContent = TEST
      ? 'وضع التجربة: التذكير بعد ' + left + ' ثانية.'
      : 'التذكير القادم بعد نحو ' + Math.max(1, Math.ceil(left / 60)) + ' دقيقة من الدراسة.';
  }

  function persist() { save(K_EL, elapsed); }

  function tick() {
    if (!TEST && !getInterval()) return;
    var active = document.visibilityState === 'visible' &&
      (TEST || (Date.now() - lastActivity) / 1000 < IDLE_LIMIT);
    if (!active) return;
    elapsed += 1;
    if (elapsed % 5 === 0) persist();
    if (!panel.hidden) updateInfo();
    if (elapsed >= threshold()) {
      elapsed = 0;
      persist();
      showReminder();
    }
  }

  function setPanel(open) {
    panel.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    if (open) updateInfo();
  }

  fab.addEventListener('click', function (e) { e.stopPropagation(); setPanel(panel.hidden); });
  panel.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', function () { if (!panel.hidden) setPanel(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setPanel(false); card.hidden = true; }
  });

  selInt.addEventListener('change', function () {
    save(K_INT, selInt.value);
    elapsed = 0;
    persist();
    updateInfo();
  });
  selType.addEventListener('change', function () { save(K_TYPE, selType.value); });
  nowBtn.addEventListener('click', function () { setPanel(false); showReminder(); });
  moreBtn.addEventListener('click', showReminder);
  closeBtn.addEventListener('click', function () { card.hidden = true; });

  ['click', 'scroll', 'keydown', 'touchstart', 'mousemove'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActivity = Date.now(); }, { passive: true, capture: true });
  });
  document.addEventListener('visibilitychange', persist);
  window.addEventListener('pagehide', persist);

  function start() {
    selInt.value = String(getInterval());
    selType.value = getType();
    document.body.appendChild(root);
    setInterval(tick, 1000);
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
