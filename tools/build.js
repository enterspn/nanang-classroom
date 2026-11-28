/* สร้างหน้าเว็บทุกห้องจาก data.js — รันทุกครั้งหลังแก้ data.js:  node tools/build.js
   ผลลัพธ์: index.html ของแต่ละห้องมีเนื้อหาครบในไฟล์ (เปิดได้แม้ปิด JavaScript)
   และเลขเวอร์ชันใหม่ กันเบราว์เซอร์จำไฟล์เก่า */
const fs = require('fs'), path = require('path'), vm = require('vm');
const site = path.resolve(__dirname, '..');
const { render } = require(path.join(site, 'assets', 'room.js'));
const now = new Date(), pad = n => String(n).padStart(2, '0');
const V = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}`;
const ROOMS = [
  { dir: '', title: 'วิชาคอมพิวเตอร์', c: '#1D5FA8', d: '#14467F', t: '#EAF1FA' },
  { dir: 'career', title: 'วิชาการงานอาชีพ', c: '#9A4E16', d: '#7A3C0F', t: '#F7EEE6' },
  { dir: 'thai', title: 'วิชาภาษาไทย', c: '#8A1C2B', d: '#6B1420', t: '#F7E9EB' }
];
for (const r of ROOMS) {
  const dir = path.join(site, r.dir), up = r.dir ? '../' : '';
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(dir, 'data.js'), 'utf8'), ctx);
  const R = ctx.window.ROOM;
  if (!R) throw new Error('ไม่พบ window.ROOM ใน ' + r.dir + '/data.js');
  const body = render(R);
  const html = `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="${r.c}">
<title>ห้องเรียนออนไลน์ ${r.title} · ${R.school}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}assets/room.css?v=${V}">
</head>
<body style="--c:${r.c};--c-d:${r.d};--c-t:${r.t}">
<div id="app">${body}</div>
<script src="data.js?v=${V}"></script>
<script src="${up}assets/room.js?v=${V}"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  const n = R.sections.map(s => s.title + ' ' + (s.items || []).length).join(' · ');
  console.log(`✓ ${r.dir || '(คอมพิวเตอร์)'}  ${n}`);
}
console.log('เวอร์ชัน', V);
