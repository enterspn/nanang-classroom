/* ระบบห้องเรียนออนไลน์ — วาดหน้าห้องจาก window.ROOM (ไฟล์ data.js ของแต่ละห้อง) */
(function () {
  var R = window.ROOM;
  var app = document.getElementById('app');
  if (!R || !app) return;

  var ICONS = {
    computer: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M9.5 8.5 7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5"/>',
    career: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5a1.4 1.4 0 0 0 2 2l5.8-5.8a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2z"/>',
    thai: '<path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z"/><path d="M12 6v13.5"/>',
    plans: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    media: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8M8 11h6"/>',
    clips: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    teacher: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    play: '<path d="M7 4.5v15L19 12z"/>',
    out: '<path d="M7 17 17 7M9 7h8v8"/>'
  };
  var TYPE = {
    pdf: ['plans', 'PDF', 'เปิดไฟล์'], doc: ['plans', 'เอกสาร', 'เปิดไฟล์'], note: ['media', 'สรุปความรู้', 'อ่านสรุป'],
    sheet: ['plans', 'ใบงาน', 'เปิดไฟล์'], image: ['image', 'ภาพ', 'เปิดภาพ'], link: ['link', 'ลิงก์', 'เปิดลิงก์'], video: ['clips', 'คลิป', 'ดูคลิป']
  };

  function icon(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || ICONS.link) + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safe(u) { u = String(u || ''); return (/^https:\/\//.test(u) || /^files\//.test(u)) ? esc(u) : '#'; }
  function ytId(u) { var m = String(u).match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; }
  function initial(name) { return String(name || '').replace(/^(นางสาว|นาง|นาย)\s*/, '').charAt(0); }

  var S = R.subject, T = R.teacher;
  var grades = R.grades || null, gmap = {};
  if (grades) grades.forEach(function (g) { gmap[g.id] = g; });
  var current = 'all';

  function gradeOf(x) { return grades ? gmap[x.grade] : null; }
  function tagOf(x) { var g = gradeOf(x); return g ? g.label + ' · ' + g.code : (x.grade || ''); }
  function itemsOf(sec) { return (sec.items || []).filter(function (x) { return current === 'all' || !grades || x.grade === current; }); }

  // ---------- frame ----------
  var avatar = function (cls) {
    return '<div class="avatar ' + (cls || '') + '">' + (T.photo ? '<img src="' + safe(T.photo) + '" alt="ภาพ' + esc(T.name) + '">' : esc(initial(T.name))) + '</div>';
  };

  var html = '';
  html += '<header class="schoolbar"><div class="wrap"><b>' + esc(R.school) + '</b><span>ห้องเรียนออนไลน์ · ' + esc(R.term) + '</span></div></header>';
  html += '<div class="wrap"><div class="cover"><div class="spine" aria-hidden="true"></div><div class="cover-body"><div>' +
    '<div class="subj-tile">' + icon(S.icon) + '</div>' +
    '<p class="area">' + esc(S.area) + '</p>' +
    '<h1>' + esc(S.name) + '</h1>' +
    '<ul class="facts">' + (S.facts || []).map(function (f) { return '<li>' + esc(f[0]) + ' <b>' + esc(f[1]) + '</b></li>'; }).join('') + '</ul>' +
    (S.desc ? '<p class="desc">' + esc(S.desc) + '</p>' : '') +
    '</div><div class="teacher">' + avatar() + '<div><p class="lbl">ครูผู้สอน</p><p class="nm">' + esc(T.name) + '</p><p class="pos">' + esc(T.position) + '</p></div></div>' +
    '</div></div>';

  html += '<nav class="toc" aria-label="สารบัญ"><h2>สารบัญ</h2><ol id="toc"></ol></nav></div>';

  if (grades) {
    html += '<nav class="filter" aria-label="เลือกชั้น"><div class="wrap" id="filter"></div></nav>';
  }

  html += '<main class="wrap">';
  R.sections.forEach(function (sec) {
    html += '<section class="sec" id="' + sec.id + '" aria-labelledby="h-' + sec.id + '"><div class="sh"><h2 id="h-' + sec.id + '">' + esc(sec.title) + '</h2><span class="cnt" id="c-' + sec.id + '"></span></div><div id="l-' + sec.id + '"></div></section>';
  });
  html += '<section class="sec" id="teacher" aria-labelledby="h-teacher"><div class="sh"><h2 id="h-teacher">ครูผู้สอน</h2></div><div class="profile">' + avatar() +
    '<div><p class="nm">' + esc(T.name) + '</p><p class="pos">' + esc(T.position) + (T.dept ? ' · ' + esc(T.dept) : '') + '</p><dl>' +
    (T.edu ? '<div><dt>วุฒิการศึกษา</dt><dd>' + esc(T.edu) + '</dd></div>' : '') +
    '<div><dt>รายวิชาที่สอน</dt><dd>' + esc(S.teaches || S.name) +
      (grades ? '<div class="codes">' + grades.map(function (g) { return '<span>' + esc(g.label + ' ' + g.code) + '</span>'; }).join('') + '</div>' : '') + '</dd></div>' +
    (T.contact ? '<div><dt>ติดต่อ</dt><dd>' + esc(T.contact) + '</dd></div>' : '') +
    '</dl></div></div></section>';
  html += '</main>';
  html += '<footer><div class="wrap"><span>' + esc(R.school) + (R.province ? ' ' + esc(R.province) : '') + '</span><span>ปรับปรุงล่าสุด ' + esc(R.updated) + '</span></div></footer>';
  app.innerHTML = html;

  // ---------- grade filter ----------
  function countFor(gid) {
    return R.sections.reduce(function (n, s) { return n + (s.items || []).filter(function (x) { return gid === 'all' || x.grade === gid; }).length; }, 0);
  }
  if (grades) {
    var f = document.getElementById('filter');
    f.innerHTML = '<button class="chip" aria-pressed="true" data-g="all">ทุกชั้น<span class="n">' + countFor('all') + '</span></button>' +
      grades.map(function (g) { return '<button class="chip" aria-pressed="false" data-g="' + g.id + '">' + esc(g.label) + '<span class="n">' + countFor(g.id) + '</span></button>'; }).join('');
    f.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      current = b.getAttribute('data-g');
      [].forEach.call(f.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); });
      draw();
    });
  }

  // ---------- lists ----------
  function row(x) {
    var t = TYPE[x.type] || TYPE.link, tag = tagOf(x);
    return '<a class="item" href="' + safe(x.url) + '" target="_blank" rel="noopener"><span class="ic">' + icon(t[0]) + '</span>' +
      '<div><p class="it">' + esc(x.title) + '</p><p class="im">' + (tag ? '<span class="tag">' + esc(tag) + '</span>' : '') + esc(x.kind || t[1]) + (x.date ? ' · ' + esc(x.date) : '') + '</p>' +
      (x.detail ? '<p class="id">' + esc(x.detail) + '</p>' : '') + '</div>' +
      '<span class="act">' + t[2] + icon('out') + '</span></a>';
  }
  function clip(x) {
    var id = ytId(x.url), tag = tagOf(x);
    var bg = id ? ' style="background-image:url(\'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg\')"' : '';
    return '<div class="clip"><button class="player" type="button" data-id="' + esc(id) + '" data-url="' + safe(x.url) + '"' + bg + ' aria-label="เล่นคลิป ' + esc(x.title) + '"><span class="pb">' + icon('play') + '</span></button>' +
      '<div class="cap"><p class="it">' + esc(x.title) + '</p><p class="im">' + (tag ? '<span class="tag">' + esc(tag) + '</span>' : '') + 'คลิปวิดีโอ</p>' + (x.detail ? '<p class="id">' + esc(x.detail) + '</p>' : '') + '</div></div>';
  }
  function empty(sec) {
    var g = grades && gmap[current];
    return '<div class="empty">' + icon(sec.id === 'clips' ? 'clips' : sec.id === 'media' ? 'media' : 'plans') + '<span><b>ยังไม่มี' + esc(sec.title) + (g ? 'ของ ' + esc(g.label) : '') + '</b>ครูกำลังทยอยเพิ่ม กลับมาดูใหม่ได้เรื่อย ๆ</span></div>';
  }
  function draw() {
    var toc = '';
    R.sections.forEach(function (sec) {
      var L = itemsOf(sec);
      document.getElementById('c-' + sec.id).textContent = L.length ? L.length + ' รายการ' : '';
      document.getElementById('l-' + sec.id).innerHTML = !L.length ? empty(sec)
        : sec.id === 'clips' ? '<div class="clips">' + L.map(clip).join('') + '</div>'
        : '<div class="list">' + L.map(row).join('') + '</div>';
      toc += '<li><a href="#' + sec.id + '"><span class="t">' + icon(sec.id) + esc(sec.title) + '</span><span class="lead" aria-hidden="true"></span><span class="n' + (L.length ? '' : ' zero') + '">' + (L.length ? L.length + ' รายการ' : 'ยังไม่มี') + '</span></a></li>';
    });
    toc += '<li><a href="#teacher"><span class="t">' + icon('teacher') + 'ครูผู้สอน</span><span class="lead" aria-hidden="true"></span><span class="n">' + esc(T.name) + '</span></a></li>';
    document.getElementById('toc').innerHTML = toc;
  }
  draw();

  // ---------- clips play inline ----------
  app.addEventListener('click', function (e) {
    var b = e.target.closest('.player'); if (!b || b.querySelector('iframe')) return;
    var id = b.getAttribute('data-id');
    if (!id) { window.open(b.getAttribute('data-url'), '_blank', 'noopener'); return; }
    b.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="คลิปการสอน" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });
})();
