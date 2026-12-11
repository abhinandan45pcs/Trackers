// ======================================================================
//  UPDATES  ("What's new" in the profile menu, just above Log out)
// ======================================================================
//
//  >>> INSTRUCTION FOR CLAUDE (read this every time you edit this project) <<<
//  Whenever you change ANYTHING in this app (data, PYQs, UI, a fix, a new feature):
//    1. Add ONE new entry at the TOP of the UPDATES array below (newest first).
//    2. Do not edit or delete old entries. Do not announce changes anywhere else in the UI.
//    3. Keep it short and written for the student, not for developers.
//    4. Use a new unique `id` (e.g. '2026-12-20-a') and today's date in `date` (YYYY-MM-DD).
//    5. Also bump the ?v=xxxx cache number of every changed file in index.html.
//  Entry shape:
//    { id:'2026-12-20-a', date:'2026-12-20', tag:'Data' | 'New' | 'Fix' | 'Design',
//      title:'One-line headline', points:['What changed 1','What changed 2'] }
//  The red dot on the profile icon + the NEW badge appear by themselves for any entry the user has not opened yet.
// ======================================================================
(function () {
  var UPDATES = [
    // ↓↓↓ ADD NEW ENTRIES AT THE TOP OF THIS LIST ↓↓↓
    {
      id: '2026-12-11-c', date: '2026-12-11', tag: 'Design',
      title: 'Profile menu tidied',
      points: ['Updates now sits just above Log out.', 'Removed the Suggestions box and the password tip message.']
    },
    {
      id: '2026-12-11-a', date: '2026-12-11', tag: 'Data',
      title: 'Society and Governance PYQs + themes refreshed',
      points: [
        'Mains Revision → GS I › Society now has 13 chapters (incl. Secularism) with 86 PYQs, each chapter showing its Theme.',
        'Mains Revision → GS II › Governance now has 12 chapters with 49 PYQs, including the 2026 and 2025 questions.',
        'Your ticks, dates and notes were kept wherever a chapter carried over. Old chapters that had your notes stay, tagged “old”.'
      ]
    },
    {
      id: '2026-12-11-b', date: '2026-12-11', tag: 'New',
      title: 'Updates section added',
      points: ['This list. Every future change to the app will be written here as a short note.']
    }
  ];

  var SEEN_KEY = 'upscUpdatesSeen';
  var $ = function (id) { return document.getElementById(id); };
  var pm = $('profile-menu'), pb = $('profile-btn');
  if (!pm || !pb || !$('up-list')) return;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function fmtDate(s) {
    var d = new Date(s + 'T00:00:00'); if (isNaN(d)) return s;
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  /* ---------- Updates ---------- */
  function seenIds() { try { return JSON.parse(lsGet(SEEN_KEY) || '[]'); } catch (e) { return []; } }
  function unseenCount() { var s = seenIds(); return UPDATES.filter(function (u) { return s.indexOf(u.id) < 0; }).length; }
  function paintBadges() {
    var n = unseenCount();
    $('up-new').hidden = !n; $('up-new').textContent = n ? n + ' new' : '';
    pb.classList.toggle('has-update', n > 0);
  }
  function renderUpdates() {
    var seen = seenIds(), list = $('up-list'); list.textContent = '';
    UPDATES.forEach(function (u) {
      var card = el('div', 'up-item' + (seen.indexOf(u.id) < 0 ? ' unseen' : ''));
      var top = el('div', 'up-top');
      top.appendChild(el('span', 'up-tag up-' + String(u.tag || 'New').toLowerCase(), u.tag || 'New'));
      top.appendChild(el('span', 'up-date', fmtDate(u.date)));
      card.appendChild(top);
      card.appendChild(el('div', 'up-title', u.title));
      var ul = el('ul', 'up-points');
      (u.points || []).forEach(function (p) { ul.appendChild(el('li', null, p)); });
      card.appendChild(ul); list.appendChild(card);
    });
    $('up-count').textContent = '(' + UPDATES.length + ')';
    paintBadges();
  }
  $('up-details').addEventListener('toggle', function () {
    if (!this.open) { renderUpdates(); return; }
    renderUpdates();                                  // show the NEW highlight once…
    lsSet(SEEN_KEY, JSON.stringify(UPDATES.map(function (u) { return u.id; })));   // …then mark all as read
    paintBadges();
  });

  renderUpdates();
})();
