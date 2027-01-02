(function(){
  // Jump straight to the booking form on the showroom page when a link ends in #book (from "See it in person").
  if (!/^\/visitshowroom\/?$/.test(location.pathname) || location.hash !== '#book') return;
  var n = 0, go = function(){ var f = document.querySelector('iframe[src*="hq.billyscouches.com/showing"]');
    if (!f) { if (n++ < 40) setTimeout(go, 150); return; }
    var y = f.getBoundingClientRect().top + window.pageYOffset - 90; window.scrollTo(0, Math.max(0, y)); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
// Billy's Couches – "Just sold" pop-ups. Served from Billy's HQ; edit here, no Squarespace changes needed.
// No sideways scrolling on any page (phones could drag the page left/right). 'clip' keeps sticky bars working.
(function(){ var s = document.createElement('style'); s.id = 'bcNoSide'; s.textContent = 'html,body{overflow-x:hidden;overflow-x:clip}'; document.head.appendChild(s); })();
// Hiring page: replace the Squarespace /hiring content with the HQ-built page (hire.js).
(function(){
  if (!/^\/hiring\/?$/.test(location.pathname) || document.getElementById('bc-hire')) return;
  var hs = document.createElement('style'); hs.textContent = 'article .page-section,#sections>.page-section{display:none!important}'; document.head.appendChild(hs);
  var go = function(){ var a = document.querySelector('#page article') || document.querySelector('main article') || document.querySelector('#sections') || document.querySelector('main');
    if (!a) return setTimeout(go, 100);
    var d = document.createElement('div'); d.id = 'bc-hire'; d.style.padding = '0 0 10px'; a.insertBefore(d, a.firstChild);
    var lw = 0, pad = function(){ if (window.scrollY > 5 || innerWidth === lw) return; var hd = document.querySelector('header'); if (!hd) return; lw = innerWidth; d.style.paddingTop = '0px'; var t = Math.round(hd.getBoundingClientRect().bottom - d.getBoundingClientRect().top); d.style.paddingTop = (t > 0 ? t + 12 : 0) + 'px'; }; pad(); setTimeout(function(){ lw = 0; pad(); }, 800); window.addEventListener('resize', pad);
    var sc = document.createElement('script'); sc.src = 'https://hq.billyscouches.com/public/hire.js'; document.head.appendChild(sc); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
// Small "Own an Airbnb?" link at the very bottom of every page (the Squarespace footer is hidden on this site).
(function(){
  if (window.top !== window || /^\/airbnb-furnishing\/?$/.test(location.pathname)) return;
  var st = document.createElement('style'); st.textContent = '#bc-fur-link{display:block;text-align:center;background:#161210;color:#d9cfc4!important;font-size:13px;line-height:1.3;padding:11px 16px calc(11px + env(safe-area-inset-bottom));text-decoration:none!important}#bc-fur-link b{color:#fff;font-weight:700}#bc-fur-link u{text-decoration:none;color:#fff;border-bottom:1px solid rgba(255,255,255,.5)}#bc-fur-link:hover u{border-color:#fff}'; document.head.appendChild(st);
  var go = function(){ if (document.getElementById('bc-fur-link')) return;
    var a = document.createElement('a'); a.id = 'bc-fur-link'; a.href = '/airbnb-furnishing';
    a.innerHTML = '<b>Own an Airbnb?</b> We furnish the whole place. <u>See packages</u>';
    document.body.appendChild(a); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
// Airbnb furnishing page: replace the Squarespace /airbnb-furnishing content with the HQ-built page (furnish.js).
(function(){
  if (!/^\/airbnb-furnishing\/?$/.test(location.pathname) || document.getElementById('bc-fur') || window.top !== window) return;   // skip inside the Squarespace editor so the plain-text sections stay editable
  var hs = document.createElement('style'); hs.textContent = 'article .page-section,#sections>.page-section{display:none!important}'; document.head.appendChild(hs);
  var go = function(){ var a = document.querySelector('#page article') || document.querySelector('main article') || document.querySelector('#sections') || document.querySelector('main');
    if (!a) return setTimeout(go, 100);
    var d = document.createElement('div'); d.id = 'bc-fur'; a.insertBefore(d, a.firstChild);
    var lw = 0, pad = function(){ if (window.scrollY > 5 || innerWidth === lw) return; var hd = document.querySelector('header'); if (!hd) return; lw = innerWidth; d.style.paddingTop = '0px'; var t = Math.round(hd.getBoundingClientRect().bottom - d.getBoundingClientRect().top); d.style.paddingTop = (t > 0 ? t + 12 : 0) + 'px'; }; pad(); setTimeout(function(){ lw = 0; pad(); }, 800); window.addEventListener('resize', pad);
    var sc = document.createElement('script'); sc.src = 'https://hq.billyscouches.com/public/furnish.js'; document.head.appendChild(sc); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
(function(){
  if (document.getElementById('bc-sold')) return;
  var st = document.createElement('style'); st.textContent = "#bc-sold{box-sizing:border-box;position:fixed;left:16px;bottom:16px;z-index:9999;max-width:340px;width:calc(100% - 32px);\n    display:flex;gap:12px;align-items:center;background:#fff;color:#1A1716;border:2px solid #1A1716;border-radius:16px;\n    padding:12px 38px 12px 12px;box-shadow:0 12px 30px rgba(0,0,0,.18);font-family:inherit;line-height:1.3;\n    transform:translateY(140%);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.2),opacity .3s,bottom .25s;pointer-events:none}\n  #bc-sold.on{transform:none;opacity:1;pointer-events:auto}\n  #bc-sold .ic{flex:none;width:56px;height:56px;overflow:hidden;border-radius:12px;background:#A5504A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px}\n  #bc-sold .ic img{width:100%;height:100%;object-fit:cover;display:block}\n  #bc-sold .t1{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#A5504A}\n  #bc-sold .t2{font-size:15px;font-weight:700;margin:2px 0}\n  #bc-sold .t3{font-size:12.5px;color:#6B625C}\n  #bc-sold .t3 a{color:#A5504A;font-weight:700;text-decoration:underline}\n  #bc-sold .x{position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;line-height:1;color:#6B625C;cursor:pointer;padding:4px}\n  @media (max-width:640px){#bc-sold{left:10px;bottom:10px;width:calc(100% - 20px);max-width:none}}"; document.head.appendChild(st);
  var w = document.createElement('div'); w.innerHTML = "<div id=\"bc-sold\" role=\"status\" aria-live=\"polite\">\n  <div class=\"ic\" id=\"bc-sold-i\">&#128715;</div>\n  <div><div class=\"t1\" id=\"bc-sold-h\">Just sold</div><div class=\"t2\" id=\"bc-sold-t\"></div><div class=\"t3\" id=\"bc-sold-s\"></div></div>\n  <button class=\"x\" id=\"bc-sold-x\" aria-label=\"Close\">&times;</button>\n</div>"; document.body.appendChild(w.firstElementChild);
})();
(function(){
  var FEED = 'https://hq.billyscouches.com/public/recent-sales';
  // Pages to show on ('/' = home). Remove any you don't want.
  var SHOW_ON = ['/', '/currentinventory', '/firstdibs', '/visitshowroom', '/ways-to-pay', '/cart', '/ourstory'];
  var FIRST_DELAY = 6000, SHOW_FOR = 6000, GAP = 8000, MAX_PER_PAGE = 7;

  var path = location.pathname.replace(/\/$/, '') || '/';
  var ok = SHOW_ON.some(function(p){ return p === '/' ? path === '/' : path.indexOf(p) === 0; });
  var box = document.getElementById('bc-sold'); if (!ok || !box) return;
  try { if (sessionStorage.getItem('bcSoldOff')) return; } catch (e) {}

  function daysAgo(s){ var t = new Date(); t.setHours(0,0,0,0); var d = new Date(s.at); d.setHours(0,0,0,0); return Math.round((t - d) / 864e5); }
  function ago(s){
    var ms = Date.now() - Date.parse(s.at), h = ms / 36e5, d = Math.floor(ms / 864e5);
    if (s.exact) { if (h < 1) return Math.max(1, Math.round(ms / 6e4)) + ' min ago'; if (h < 24) return Math.round(h) + (Math.round(h) === 1 ? ' hour ago' : ' hours ago'); }
    var today = new Date(); today.setHours(0,0,0,0); var day = new Date(s.at); day.setHours(0,0,0,0);
    var n = Math.round((today - day) / 864e5); return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago';
  }
  fetch(FEED, { cache: 'no-store' }).then(function(r){ return r.json(); }).then(function(d){
    var list = (d && d.sales) || []; if (!list.length) return;
    var BASE = FEED.replace(/\/public\/recent-sales.*$/, '');
    // newest sale first; keep going where the last page left off, but start over when a new sale comes in
    var i = 0, shown = 0, timer, sig = list[0].at;
    try { if (sessionStorage.getItem('bcSoldSig') === sig) i = +sessionStorage.getItem('bcSoldIdx') || 0; else { sessionStorage.setItem('bcSoldSig', sig); sessionStorage.setItem('bcSoldIdx', 0); } } catch (e) {}
    // Sit above any sticky bottom bar (like the mobile Shop Now / Visit Showroom buttons).
    // Sit above any bar pinned to the bottom (like the mobile Shop Now / Visit Showroom bar),
    // even one that's still hidden and slides in when you scroll.
    function lift(){
      var vh = window.innerHeight, vw = window.innerWidth, need = 0;
      var els = document.body.getElementsByTagName('*');
      for (var k = 0; k < els.length; k++) {
        var el = els[k]; if (el === box || box.contains(el)) continue;
        var cs = getComputedStyle(el); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden' || cs.bottom === 'auto' || +cs.opacity === 0) continue;
        var h = el.offsetHeight, r = el.getBoundingClientRect();
        // Only lift for a bar that's actually on screen right now (a hidden one that slides in later moves it up on scroll).
        if (h > 0 && h < vh * 0.4 && el.offsetWidth > vw * 0.5 && r.top < vh - 4 && r.bottom > vh - 80) need = Math.max(need, vh - r.top);
      }
      box.style.bottom = (need ? need + 10 : (vw <= 640 ? 10 : 16)) + 'px';
    }
    function show(){
      if (shown >= MAX_PER_PAGE) return;
      var s = list[i % list.length]; i++; shown++;
      try { sessionStorage.setItem('bcSoldIdx', i % list.length); } catch (e) {}
      document.getElementById('bc-sold-h').textContent = daysAgo(s) <= 1 ? 'Just sold' : 'Sold';
      document.getElementById('bc-sold-t').textContent = s.title;
      var ic = document.getElementById('bc-sold-i');
      if (s.photo) { ic.innerHTML = ''; var im = new Image(); im.alt = ''; im.src = /^https?:/.test(s.photo) ? s.photo : BASE + s.photo; ic.appendChild(im); } else ic.innerHTML = '&#128715;';
      var who = s.who ? s.who.replace(/[<>&]/g, '') : '';
      document.getElementById('bc-sold-s').innerHTML = s.saved
        ? '<b style="color:#2e7d4f">' + (who || 'Someone') + ' saved $' + s.saved + ' on their couch</b> ' + ago(s) + ' &middot; <a href="https://order.billyscouches.com">Shop the sale</a>'
        : (who ? who + ' bought it ' : 'Sold ') + ago(s) + ' &middot; <a href="/currentinventory">See what&rsquo;s left</a>';
      if (s.saved) document.getElementById('bc-sold-h').textContent = 'Just sold \u00b7 $' + s.saved + ' off';
      lift(); box.classList.add('on');
      timer = setTimeout(function(){ box.classList.remove('on'); timer = setTimeout(show, GAP); }, SHOW_FOR);
    }
    var lq = 0; addEventListener('scroll', function(){ if (lq || !box.classList.contains('on')) return; lq = setTimeout(function(){ lq = 0; lift(); }, 250); }, { passive: true });
    document.getElementById('bc-sold-x').onclick = function(){ clearTimeout(timer); box.classList.remove('on'); try { sessionStorage.setItem('bcSoldOff', '1'); } catch (e) {} };
    setTimeout(show, FIRST_DELAY);
  }).catch(function(){});
})();
// Visit page floor grid: show the first 12 couches, then "Showing 12 of 25 · See all 25" opens the rest right there
// (so people see everything without leaving the booking page).
var LIVE_SHOW = 12, liveOpen = false;
function liveMore(){
  var g = document.getElementById('bcLiveGrid'); if (!g) return;
  var cards = g.querySelectorAll('.bc-live-card'), n = cards.length;
  for (var i = 0; i < n; i++) cards[i].style.display = liveOpen || i < LIVE_SHOW ? '' : 'none';
  var f = document.getElementById('bcLiveMore');
  if (n <= LIVE_SHOW) { if (f) f.remove(); return; }
  if (!f) {
    f = document.createElement('div'); f.id = 'bcLiveMore';
    f.style.cssText = 'text-align:center;margin:22px auto 6px;grid-column:1/-1';
    f.innerHTML = '<p style="margin:0 0 12px;font-size:15px;color:#6b5f57"></p><button type="button" style="border:0;cursor:pointer;background:#2b1d16;color:#fff;font:inherit;font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px"></button>';
    f.querySelector('button').addEventListener('click', function(){ liveOpen = true; liveMore(); });
    g.parentNode.insertBefore(f, g.nextSibling);
  }
  f.querySelector('p').innerHTML = liveOpen ? 'Showing all <b style="color:#2b1d16">' + n + '</b> couches on the floor right now.' : 'Showing ' + LIVE_SHOW + ' of <b style="color:#2b1d16">' + n + '</b> couches on the floor right now.';
  var b = f.querySelector('button'); b.textContent = 'See all ' + n + ' \u25BE'; b.style.display = liveOpen ? 'none' : '';
}
window.bcLiveMore = liveMore;
// Floor previews on /firstdibs (#fdGrid) and /visitshowroom (#bcLiveGrid): filled from Billy's HQ inventory
// (the Current Inventory page is now built by HQ, so the old page-scraping code finds nothing).
(function(){
  var grids = [['fdGrid', 4], ['bcLiveGrid', 12]].map(function(g){ return [document.getElementById(g[0]), g[1], g[0]]; }).filter(function(g){ return g[0]; });
  if (!grids.length) return;
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(n){ return '$' + Math.round(n).toLocaleString('en-US'); }
  function img(u, w){ return /images\.squarespace-cdn\.com/.test(u) ? u + '?format=' + w + 'w' : u; }
  fetch('https://hq.billyscouches.com/public/inventory', { cache: 'no-store' }).then(function(r){ return r.json(); }).then(function(d){
    var list = (d && d.couches) || []; if (!list.length) return;
    list = list.filter(function (c) { return !c.stored; }).concat(list.filter(function (c) { return c.stored; }));   // warehouse couches last, same as Current Inventory
    var WT = '<span style="position:absolute;left:8px;bottom:8px;z-index:2;background:#e8b94a;color:#1b1410;font-weight:800;font-size:11px;border-radius:6px;padding:4px 8px">In warehouse</span>';
    grids.forEach(function(g){
      var el = g[0], fd = g[2] === 'fdGrid', items = fd ? list.slice(0, g[1]) : list;   // Visit page gets every couch; extras stay folded behind "See all"
      var html = items.map(function(c){
        var t = esc(c.title), ph = (c.photos || [])[0], pr = c.was ? '<span style="color:#8f2b23">' + money(c.price) + '</span><s style="color:#8a8078">' + money(c.was) + '</s> <span style="display:inline-block;background:#8f2b23;color:#fff;font-size:11px;font-weight:800;border-radius:99px;padding:2px 8px;vertical-align:middle">$' + c.saleOff + ' OFF</span>' : money(c.price) + (c.retail > c.price ? '<s>' + money(c.retail) + '</s>' : '');
        return fd
          ? '<a class="fd-card" href="/currentinventory#couch-' + esc(c.id) + '"><div class="im" style="position:relative">' + (c.stored ? WT : '') + (ph ? '<img loading="lazy" src="' + esc(img(ph, 500)) + '" alt="' + t + '">' : '') + '</div><div class="bd"><p class="t">' + t + '</p><div class="pr">' + pr + '</div></div></a>'
          : '<a class="bc-live-card" href="/currentinventory#couch-' + esc(c.id) + '"><div class="bc-live-img" style="position:relative">' + (c.stored ? WT : '') + (ph ? '<img loading="lazy" src="' + esc(img(ph, 750)) + '" alt="' + t + '">' : '') + '</div><div class="bc-live-body"><p class="bc-live-t">' + t + '</p><div class="bc-live-p">' + pr + '</div>' + (c.stored ? '<span class="bc-live-cta" style="color:#8a6a1f">In our back warehouse &middot; online purchase only &rarr;</span>' : '<span class="bc-live-cta">Book a time to sit on it &rarr;</span>') + '</div></a>';
      }).join('');
      var card = fd ? '.fd-card' : '.bc-live-card';
      function fill(){ if (!el.querySelector(card)) el.innerHTML = html; el.style.display = ''; el.style.width = ''; if (!fd) liveMore(); }
      fill(); setTimeout(fill, 1500); setTimeout(fill, 4000);   // the page's old script may overwrite it with "See everything..."
    });
  }).catch(function(){});
})();
// Any other page whose old "on the floor" preview gave up ("See everything on our Current Inventory page"):
// swap that message for live couch cards from HQ. Works on pages we don't know the grid id for (e.g. the showing thank-you page).
(function(){
  var RX = /^see everything (on the floor )?on our current inventory page\.?$/i;
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(n){ return '$' + Math.round(n).toLocaleString('en-US'); }
  function img(u){ return /images\.squarespace-cdn\.com/.test(u) ? u + '?format=500w' : u; }
  var list = null, css = false;
  function addCss(){ if (css) return; css = true; var st = document.createElement('style');
    st.textContent = '.bcf-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;width:100%;grid-column:1/-1;margin:0}'
      + '.bcf-card{display:block;background:#fff;border:1px solid #e8e0d6;border-radius:14px;overflow:hidden;text-decoration:none!important;color:#1f1a17!important;transition:transform .15s}.bcf-card:hover{transform:translateY(-2px)}'
      + '.bcf-card .im{aspect-ratio:4/3;background:#f2ede7}.bcf-card img{width:100%;height:100%;object-fit:cover;display:block}'
      + '.bcf-card .bd{padding:10px 12px 12px}.bcf-card .t{margin:0 0 4px!important;font-size:14px!important;line-height:1.35!important;font-weight:600;letter-spacing:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
      + '.bcf-card .p{font-size:15px!important;font-weight:700;line-height:1.3}.bcf-card s{color:#b0524c;font-weight:400;margin-left:6px;font-size:13px}'
      + '@media(max-width:640px){.bcf-grid{grid-template-columns:1fr 1fr;gap:10px}.bcf-card .t{font-size:13px!important}.bcf-card .bd{padding:8px 10px 10px}}';
    document.head.appendChild(st); }
  function scan(){
    if (!list || !list.length) return;
    var els = document.querySelectorAll('div,p,span');
    for (var i = 0; i < els.length; i++) {
      var el = els[i]; if (el.children.length > 2 || el.querySelector('div,p,span') || !RX.test((el.textContent || '').replace(/\s+/g, ' ').trim())) continue;
      var box = el.parentElement; if (!box || box.id === 'fdGrid' || box.id === 'bcLiveGrid' || box.querySelector('.bcf-card, .fd-card, .bc-live-card')) continue;
      addCss(); box.style.display = 'block'; box.style.width = '100%';
      box.innerHTML = '<div class="bcf-grid">' + list.slice(0, 8).map(function(c){ var ph = (c.photos || [])[0];
        return '<a class="bcf-card" href="/currentinventory#couch-' + esc(c.id) + '"><div class="im">' + (ph ? '<img loading="lazy" src="' + esc(img(ph)) + '" alt="' + esc(c.title) + '">' : '') + '</div>'
          + '<div class="bd"><div class="t">' + esc(c.title) + '</div><div class="p">' + (c.was ? '<span style="color:#8f2b23">' + money(c.price) + '</span><s style="color:#8a8078">' + money(c.was) + '</s>' : money(c.price) + (c.retail > c.price ? '<s>' + money(c.retail) + '</s>' : '')) + '</div></div></a>'; }).join('') + '</div>';
    }
  }
  fetch('https://hq.billyscouches.com/public/inventory', { cache: 'no-store' }).then(function(r){ return r.json(); }).then(function(d){
    list = (d && d.couches) || []; scan(); setTimeout(scan, 1500); setTimeout(scan, 4000); setTimeout(scan, 8000);
    // also catch the message whenever the page's own script writes it
    var t, mo = new MutationObserver(function(){ clearTimeout(t); t = setTimeout(scan, 200); });
    mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function(){ mo.disconnect(); }, 20000);
  }).catch(function(){});
})();

// Visit Showroom "Ask to stop by now" now lives inside the booking form itself (showing.html), on every step.
// Visit Showroom cleanup: hide the extra buttons (See Inventory, Text Billy, FaceTime tour), move the store photo +
// address + directions to right under the reviews, and make the jump between form steps instant (no scroll animation).
(function(){
  if (location.pathname.replace(/\/$/, '') !== '/visitshowroom') return;
  var st = document.createElement('style');
  st.textContent = '.bc-vs-ctas,.bc-vs-tour{display:none!important}.bc-vs-map.bc-moved{max-width:1100px;margin:16px auto 0}';
  document.head.appendChild(st);
  var tries = 0;
  (function move(){
    var m = document.querySelector('.bc-vs-map'), r = document.querySelector('[class*="elfsight-app-c198d1b1"]');
    if (!m || !r) { if (++tries < 40) setTimeout(move, 250); return; }
    if (!m.classList.contains('bc-moved')) { r.parentNode.insertBefore(m, r.nextSibling); m.classList.add('bc-moved'); }
  })();
  // When the form moves to its next step, jump straight to the top of the form (no animation). We do the jump
  // ourselves, a moment later so it lands after iPhone finishes its own scrolling, and skip the page's smooth scroll.
  var flag = 0, orig = window.scrollTo.bind(window);
  function jump(){
    var f = document.getElementById('bcShowFrame'); if (!f) return;
    var h = document.documentElement, was = h.style.scrollBehavior; h.style.scrollBehavior = 'auto';   // the site's CSS makes every scroll smooth
    orig(0, Math.max(0, f.getBoundingClientRect().top + window.pageYOffset - 100)); h.style.scrollBehavior = was;
  }
  addEventListener('message', function(e){ if (e.data && e.data.bcShowTop) { flag = Date.now(); jump(); setTimeout(jump, 60); setTimeout(jump, 250); } }, true);
  window.scrollTo = function(a, b){
    var inForm = document.activeElement && document.activeElement.id === 'bcShowFrame';
    if (a && typeof a === 'object' && a.behavior === 'smooth' && (inForm || Date.now() - flag < 400)) return;   // the page's own smooth scroll: skip it
    return orig(a, b);
  };
})();

// Meet Billy video (Visit page): show the video's thumbnail + a play button right away instead of a heavy YouTube
// player that sits black on phones while it loads. Tapping it swaps in the real player.
(function(){
  // Newer cut of a video than the one embedded in Squarespace: old id -> new id (no need to edit the Squarespace block).
  var VID = { hnSqFK4Rd_Y: 'PB91efq__X4' };   // Meet Billy, updated 12/9
  function go(){
    document.querySelectorAll('.bcx-vid-frame iframe[src*="youtube.com/embed/"]').forEach(function(f){
      var m = f.src.match(/embed\/([\w-]{6,})/); if (!m) return;
      var id = VID[m[1]] || m[1], w = f.offsetWidth, h = f.offsetHeight, cs = getComputedStyle(f), b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Play: ' + (f.title || 'video'));
      b.style.cssText = 'position:relative;display:block;width:100%;border:0;padding:0;margin:0;cursor:pointer;background:#2b1d16 url(https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg) center/cover no-repeat;border-radius:' + cs.borderRadius + ';aspect-ratio:' + (w && h ? w + '/' + h : '9/16');
      b.innerHTML = '<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:72px;height:72px;border-radius:50%;background:rgba(176,82,76,.95);box-shadow:0 6px 20px rgba(0,0,0,.35)"><span style="position:absolute;left:28px;top:21px;border-left:22px solid #fff;border-top:15px solid transparent;border-bottom:15px solid transparent"></span></span>';
      b.onclick = function(){ var n = f.cloneNode(); n.removeAttribute('loading'); n.style.aspectRatio = b.style.aspectRatio; n.style.width = '100%'; n.style.height = 'auto';
        n.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1'; b.replaceWith(n); };
      f.replaceWith(b);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

// "Come sit on any of these" (Visit page): put the brand-new sectionals first in the on-the-floor grid.
// The grid is built from the Like New inventory page, which doesn't include brand new, so they're added here.
(function(){
  var tries = 0;
  function add(){
    var g = document.getElementById('bcLiveGrid');
    if (!g || !g.querySelector('.bc-live-card')) { if (++tries < 40) setTimeout(add, 250); return; }
    if (g.querySelector('[data-bn]')) return;
    fetch('https://hq.billyscouches.com/public/brand-new').then(function(r){ return r.json(); }).then(function(d){
      if (!d || !d.live) return;
      var ps = (d.products || []).filter(function(p){ return p.left > 0 || p.eta; }); if (!ps.length) return;   // sold-out models on the way still have a floor model to sit on
      var html = ps.map(function(p){
        var name = p.name.replace(' 5-Piece Sectional', ''), img = 'https://hq.billyscouches.com' + p.photos[0] + '?w=600';
        return '<a class="bc-live-card" data-bn="1" href="/currentinventory#new"><div class="bc-live-img" style="position:relative"><img loading="lazy" src="' + img + '" alt="' + name + ' brand-new sectional">'
          + '<span style="position:absolute;top:8px;left:8px;background:#2e7d4f;color:#fff;font-size:11px;font-weight:800;letter-spacing:.05em;padding:4px 9px;border-radius:999px">BRAND NEW</span></div>'
          + '<div class="bc-live-body"><p class="bc-live-t">' + name + ' 5-Piece Sectional (Brand New, ' + p.color + ')</p><div class="bc-live-p">$' + Number(p.price).toLocaleString('en-US') + '</div><span class="bc-live-cta">Book a time to sit on it →</span></div></a>';
      }).join('');
      g.insertAdjacentHTML('afterbegin', html);
      if (window.bcLiveMore) window.bcLiveMore();   // first 12 show, the rest fold behind "See all"
    }).catch(function(){});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
// First Dibs popup: shows once, 8 seconds in, on browsing pages only (never on sign-up, booking, thanks or checkout pages).
// Signed up = never again. Closed = hidden for 30 days. Plain red border (holiday candy canes turned off 12/26).
(function(){
  var HQ = 'https://hq.billyscouches.com', DELAY = 8000;
  var path = location.pathname.replace(/\/$/, '') || '/';
  if (window.top !== window || /firstdibs|showing|showroom|thank|confirm|cart|checkout|commerce|order|schedul|book|hiring|airbnb|apply|agree|config/i.test(path)) return;
  // Testing: add #fdtest to any page address to see the popup again (skips the signed-up / closed checks, shows after 1 second).
  var FDTEST = /fdtest/.test(location.hash + location.search);
  try { if (!FDTEST && (localStorage.getItem('bcFdDone') || Date.now() - (+localStorage.getItem('bcFdSkip') || 0) < 30 * 864e5 || sessionStorage.getItem('bcFdSeen'))) return; } catch (e) {}
  var t0 = Date.now(), xmas = false;   // holiday look off (candy canes + snow); set back to a date check next November
  var R = '#b0524c', C = '#faf7f3', INK = '#2b1d16';
  var st = document.createElement('style');
  st.textContent = '#bcfd{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(30,20,15,.55);opacity:0;transition:opacity .3s;font-family:inherit}#bcfd.on{opacity:1}'
    + '#bcfd .b{position:relative;width:100%;max-width:400px;padding:22px;background:' + (xmas ? 'repeating-linear-gradient(-45deg,' + R + ' 0 18px,' + C + ' 18px 36px)' : R) + ';box-shadow:0 30px 80px rgba(0,0,0,.4);transform:translateY(20px);transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}#bcfd.on .b{transform:none}'
    + '#bcfd .in{position:relative;background:' + C + ';padding:30px 24px 28px;text-align:center;color:' + INK + '}'
    + '#bcfd .x{position:absolute;left:10px;top:6px;border:0;background:none;font-size:30px;line-height:1;color:' + INK + ';cursor:pointer;padding:6px}'
    + '#bcfd img{width:150px;height:auto;margin:0 auto 6px;display:block}'
    + '#bcfd .tag{display:inline-block;margin:4px 0 16px;border:1.5px dashed ' + R + ';color:' + R + ';font-weight:800;font-size:11.5px;letter-spacing:.12em;padding:6px 12px;border-radius:999px}'
    + '#bcfd h2{font-family:inherit;font-weight:900;font-size:30px;line-height:1.08;margin:0 0 10px;color:' + INK + ';letter-spacing:-.01em}'
    + '#bcfd p{color:#6b5d55;font-size:15px;line-height:1.45;margin:0 0 20px}'
    + '#bcfd input{box-sizing:border-box;width:100%;border:1.5px solid #e1d6cd;background:#fff;border-radius:10px;padding:13px;font:inherit;font-size:16px;color:' + INK + ';margin:0 0 9px}'
    + '#bcfd .go{width:100%;border:0;background:' + R + ';color:#fff;border-radius:12px;padding:16px;font:inherit;font-weight:800;font-size:19px;cursor:pointer}'
    + '#bcfd .no{display:inline-block;border:0;background:none;color:' + INK + ';font:inherit;font-size:14px;margin-top:18px;text-decoration:underline;line-height:1.4;cursor:pointer}'
    + '#bcfd .fine{font-size:11px;color:#9a8f86;margin-top:12px}#bcfd .err{color:#b3261e;font-size:13px;min-height:16px;margin:2px 0 6px}#bcfd .hp{position:absolute;left:-9999px}';
  var logo = '<img width="150" height="68" src="' + HQ + '/public/logo.png" alt="Billy\'s Couches">';
  function step1(){ return '<button class="x" aria-label="Close">&times;</button>' + logo + '<div><span class="tag">NEW COUCHES EVERY WEEK</span></div>'
    + '<h2>Don\'t Miss New Couches &amp; Deals!</h2><p>Get alerted when new couches land, before they hit the website.</p>'
    + '<button class="go" data-a="2">Get Alerted</button><br><button class="no">No thanks,<br>I\'ll miss the good ones.</button>'; }
  function step2(){ return '<button class="x" aria-label="Close">&times;</button>' + logo
    + '<h2 style="font-size:26px;margin-top:10px">Almost there!</h2><p style="margin-bottom:14px">Where should we send new arrivals and deals?</p>'
    + '<form novalidate><input type="text" name="fname" placeholder="First name" autocomplete="given-name"><input type="email" name="email" placeholder="Email address" autocomplete="email" required><input type="tel" name="phone" placeholder="Phone, text me special deals (optional)" autocomplete="tel">'
    + '<input class="hp" name="bc_hp_fld" tabindex="-1" autocomplete="off"><div class="err"></div><button class="go" type="submit">Sign Me Up</button></form>'
    + '<div class="fine">Unsubscribe anytime. Adding a phone means you agree to get texts. Msg &amp; data rates may apply. Reply STOP to opt out.</div>'; }
  var box;
  // Snow falling behind the popup (holiday season only; off for people who turn off motion).
  function snow(host){
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    host.insertBefore(cv, host.firstChild); var cx = cv.getContext('2d'), W, H, F = [];
    function size(){ W = cv.width = host.clientWidth; H = cv.height = host.clientHeight; }
    size(); addEventListener('resize', size);
    for (var i = 0; i < 70; i++) F.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3, s: .4 + Math.random() * 1.1, d: Math.random() * 6.28 });
    (function tick(){ if (!host.isConnected) return removeEventListener('resize', size);
      cx.clearRect(0, 0, W, H); cx.fillStyle = 'rgba(255,255,255,.85)'; cx.beginPath();
      F.forEach(function(f){ f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .4; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } cx.moveTo(f.x, f.y); cx.arc(f.x, f.y, f.r, 0, 6.28); });
      cx.fill(); requestAnimationFrame(tick); })();
  }
  function close(){ try { if (!localStorage.getItem('bcFdDone')) localStorage.setItem('bcFdSkip', Date.now()); } catch (e) {} box.classList.remove('on'); setTimeout(function(){ box.remove(); }, 300); document.removeEventListener('keydown', esc); }
  function esc(e){ if (e.key === 'Escape') close(); }
  function show(){
    if (document.getElementById('bcfd') || document.querySelector('.sqs-popup-overlay.visible, .sqs-edit-mode')) return;
    try { sessionStorage.setItem('bcFdSeen', 1); sessionStorage.setItem('bcPopSeen', 1); } catch (e) {}
    document.head.appendChild(st);
    box = document.createElement('div'); box.id = 'bcfd'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Get First Dibs');
    box.innerHTML = '<div class="b"><div class="in">' + step1() + '</div></div>'; document.body.appendChild(box);
    requestAnimationFrame(function(){ box.classList.add('on'); }); document.addEventListener('keydown', esc);
    if (xmas) snow(box);
    var inn = box.querySelector('.in');
    box.addEventListener('click', function(e){
      if (e.target === box || e.target.closest('.x') || e.target.closest('.no')) return close();
      if (e.target.closest('[data-a="2"]')) { inn.innerHTML = step2(); setTimeout(function(){ inn.querySelector('input').focus(); }, 50); }
    });
    box.addEventListener('submit', function(e){
      e.preventDefault(); var f = e.target, err = f.querySelector('.err'), b = f.querySelector('.go');
      var fname = f.fname.value.trim(), email = f.email.value.trim(), phone = f.phone.value.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
      if (!fname) { err.textContent = 'Enter your first name.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Enter a valid email.'; return; }
      if (phone && phone.length !== 10) { err.textContent = 'Enter a 10-digit phone, or leave it blank.'; return; }
      err.textContent = ''; b.disabled = true; b.textContent = 'Signing you up...';
      fetch(HQ + '/public/fd-signup', { method: 'POST', body: JSON.stringify({ name: fname, email: email, phone: phone, page: path, t: Date.now() - t0, bc_hp_fld: f.bc_hp_fld.value }) })
        .then(function(r){ if (!r.ok) throw 0;
          try { localStorage.setItem('bcFdDone', 1); } catch (e) {}
          try { if (window.fbq) fbq('trackCustom', 'FirstDibsSignup', { src: 'popup' }); } catch (e) {}
          inn.innerHTML = '<button class="x" aria-label="Close">&times;</button>' + logo + '<h2 style="font-size:28px;margin-top:10px">You\'re on the list, ' + fname.replace(/[<>&"]/g, '') + '!</h2><p style="margin:0">' + (phone ? 'We\'ll email and text you when new couches land.' : 'Watch your inbox. We\'ll email you when new couches land.') + '</p>';
          setTimeout(close, 4000); })
        .catch(function(){ b.disabled = false; b.textContent = 'Sign Me Up'; err.textContent = 'Something went wrong. Try again.'; });
    });
  }
  setTimeout(show, FDTEST ? 1000 : DELAY);
})();

// Will it fit card: small slide-up card at the bottom, never on the same visit as the First Dibs popup.
// Shows on couch browsing pages after 45 seconds, or once they've opened 2 couches. Names the last couch opened.
// Tap goes to the /will-it-fit page (they enter name + phone there to get the tool). Closed = hidden 14 days. Tapped = never again.
(function(){
  var path = location.pathname.replace(/\/$/, '') || '/';
  if (window.top !== window || /will-it-fit|firstdibs|showing|showroom|thank|confirm|cart|checkout|commerce|order|schedul|book|hiring|airbnb|apply|agree|config/i.test(path)) {
    if (/will-it-fit/.test(path)) try { localStorage.setItem('bcWfDone', 1); } catch (e) {}
    return;
  }
  var TEST = /wftest/.test(location.hash + location.search), opened = 0, last = null, shown = false, t0 = Date.now();
  function ok(){
    if (TEST) return true;
    try {
      if (localStorage.getItem('bcWfDone') || Date.now() - (+localStorage.getItem('bcWfSkip') || 0) < 14 * 864e5) return false;
      if (sessionStorage.getItem('bcPopSeen') || sessionStorage.getItem('bcFdSeen')) return false;   // one popup per visit
      var fdWillShow = !localStorage.getItem('bcFdDone') && Date.now() - (+localStorage.getItem('bcFdSkip') || 0) >= 30 * 864e5;
      return !fdWillShow;   // First Dibs gets this visit; Will it fit waits for the next one
    } catch (e) { return false; }
  }
  var BRANDS = /^(thomasville|barcalounger|henredon|coddle|abbyson|sunset|true|innovations|lifestyle|bayside|costco|kuka|ashley|lazboy|la-z-boy|sauder|gilman|creek|members|mark|the)$/i;
  function short(n){ var w = String(n || '').replace(/[^A-Za-z\- ]/g, ' ').split(/\s+/).filter(Boolean);
    for (var i = 0; i < w.length; i++) if (!BRANDS.test(w[i]) && w[i].length > 2) return w[i].length <= 14 ? w[i] : ''; return ''; }
  window.addEventListener('bc:couch', function(e){ opened++; last = e.detail || null; if (shown) return name(); if (opened >= 2) show(); });
  function name(){ var b = document.getElementById('bcwf'); if (!b || !last) return; var nm = short(last.name); b.querySelector('b').textContent = 'Will ' + (nm ? 'the ' + nm : 'it') + ' fit?'; b.querySelector('.go').href = '/will-it-fit?couch=' + encodeURIComponent(last.id); }
  function onCouchPage(){ return !!document.querySelector('.bci-item, .bci-card'); }
  setTimeout(function(){ if (onCouchPage()) show(); }, TEST ? 1500 : 45000);
  function show(){
    if (shown || !ok() || document.getElementById('bcfd') || document.querySelector('.sqs-popup-overlay.visible, .sqs-edit-mode')) return;
    shown = true; try { sessionStorage.setItem('bcPopSeen', 1); } catch (e) {}
    var nm = last ? short(last.name) : '', href = '/will-it-fit' + (last && last.id ? '?couch=' + encodeURIComponent(last.id) : '');
    var st = document.createElement('style');
    st.textContent = '#bcwf{position:fixed;left:12px;right:12px;bottom:14px;max-width:440px;margin:0 auto;z-index:2147483000;background:#2b1d16;color:#fff;border-radius:16px;padding:14px 34px 14px 14px;box-shadow:0 14px 40px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center;font-family:inherit;transform:translateY(140%);transition:transform .35s ease}'
      + '#bcwf.on{transform:none}#bcwf .ic{width:46px;height:46px;border-radius:10px;background:#f6f0e8;flex:none;display:flex;align-items:center;justify-content:center;font-size:24px}'
      + '#bcwf b{display:block;font-size:16px;line-height:1.2;color:#fff}#bcwf small{display:block;color:#cdbfb2;font-size:12.5px;line-height:1.3;margin-top:3px}'
      + '#bcwf a.go{background:#c0392b;color:#fff!important;border-radius:10px;padding:10px 12px;font-weight:800;font-size:13.5px;white-space:nowrap;text-decoration:none!important}'
      + '#bcwf .x{position:absolute;right:6px;top:4px;border:0;background:none;color:#cdbfb2;font-size:20px;line-height:1;cursor:pointer;padding:4px 6px}'
      + 'html.bcwf-on #bc-sold{display:none!important}'   // the sold pop-up never sits on top of (or under) this card
      + '@media (max-width:767px){html.bci-lock #bcwf{bottom:calc(92px + env(safe-area-inset-bottom))}}'   // clear the Buy Now bar in an open couch
      + '@media (min-width:768px){#bcwf{left:auto;right:20px;bottom:20px;margin:0}}';
    document.head.appendChild(st);
    var b = document.createElement('div'); b.id = 'bcwf'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Will it fit');
    b.innerHTML = '<button class="x" aria-label="Close">&times;</button><div class="ic">📐</div><div style="flex:1;min-width:0"><b>Will ' + (nm ? 'the ' + nm : 'it') + ' fit?</b><small>Type your room size and see it to scale in 30 seconds.</small></div><a class="go" href="' + href + '">Check my space</a>';
    document.documentElement.classList.add('bcwf-on'); document.body.appendChild(b); requestAnimationFrame(function(){ requestAnimationFrame(function(){ b.classList.add('on'); }); });
    b.querySelector('.x').addEventListener('click', function(){ try { localStorage.setItem('bcWfSkip', Date.now()); } catch (e) {} b.classList.remove('on'); setTimeout(function(){ b.remove(); document.documentElement.classList.remove('bcwf-on'); }, 400); });
    b.querySelector('.go').addEventListener('click', function(){ try { localStorage.setItem('bcWfDone', 1); if (window.fbq) fbq('trackCustom', 'WillItFitCard', { couch: nm }); } catch (e) {} });
  }
})();

// ---- Weekend walk-in hours: a slim black status bar above the header (every page, tap for hours + directions),
// plus a "Billy's Couches Showroom" card at the top of the Current Inventory page.
// Walk-in Sat & Sun 11 AM - 3 PM (Central), starting Sun 12/13/2026, the day after the open house.
// Otherwise it says "By appointment" (never "Closed"). The old "Open Every Day By Appointment" bar is hidden.
(function(){
  var LAUNCH = '2026-12-13', OPEN = 11, CLOSE = 15, SPECIAL = {};
  var MAPS = 'https://maps.google.com/?q=126+E+Orleans+St,+Pacific,+MO+63069';
  var PHOTO = 'https://static1.squarespace.com/static/65b2b6660bfff9596a76d72e/t/6b15ab8e95593873df4f0956/1796582286987/image.jpg?format=1500w';   // showroom floor (home hero photo)
  var BOTTOM = /^\/(ways-to-pay|will-it-fit|ourstory|firstdibs)?\/?$/;   // pages that get the showroom card near the bottom
  function now(){
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).forEach(function(x){ p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, wd: p.weekday, h: (+p.hour % 24) + (+p.minute) / 60 };
  }
  function state(){
    var n = now(), wknd = n.wd === 'Sat' || n.wd === 'Sun', from = SPECIAL[n.date] || OPEN, live = n.date >= LAUNCH;
    if (live && wknd && n.h >= from && n.h < CLOSE) return { open: true, c: 'Open now', t: 'Open now · Walk in until 3 PM' };
    if (live && wknd && n.h < from) return { open: false, c: 'By appointment', t: 'By appointment · Walk-ins at ' + from + ' AM' };
    return { open: false, c: 'By appointment', t: n.date < LAUNCH ? 'By appointment · Walk-ins start Sun' : 'By appointment · Walk-ins Sat & Sun' };
  }
  function st0(){ return state(); }
  function css(){
    if (document.getElementById('bcHoursCss')) return;
    var s = document.createElement('style'); s.id = 'bcHoursCss';
    s.textContent = '.sqs-announcement-bar-dropzone{display:none!important}'
      + '.bc-sb,.bc-sb *{pointer-events:auto!important}'   // the phone header turns off taps for everything inside it
      + '.bc-sb{background:#161210;color:#fff;font-size:13px;line-height:1}.bc-sb-in{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 3vw}'
      + '.bc-sb .loc{display:flex;align-items:center;gap:6px;font-weight:600;white-space:nowrap}'
      + '.bc-hw{position:relative}.bc-hc{display:inline-flex;align-items:center;gap:7px;border:1px solid rgba(255,255,255,.28);background:transparent;color:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-weight:600;cursor:pointer;white-space:nowrap;-webkit-text-fill-color:currentColor}.bc-sb .bc-hc{color:#fff!important}.bc-hc span{color:inherit!important}'
      + '.bc-show .bc-hc{color:#2b1d16!important;border-color:rgba(43,29,22,.25);background:#fff;font-size:14px;padding:8px 14px}.bc-show .bc-hd{left:0;right:auto}'
      + '.bc-hc b{font-size:9px;opacity:.7}.bc-dot{width:8px;height:8px;border-radius:50%;flex:none;background:#e0483d;display:inline-block;animation:bcPulseR 1.6s ease-out infinite}.bc-on .bc-dot{background:#3fbf6b;animation-name:bcPulseG}'
      + '@keyframes bcPulseR{0%{box-shadow:0 0 0 0 rgba(224,72,61,.6)}70%{box-shadow:0 0 0 7px rgba(224,72,61,0)}100%{box-shadow:0 0 0 0 rgba(224,72,61,0)}}@keyframes bcPulseG{0%{box-shadow:0 0 0 0 rgba(63,191,107,.6)}70%{box-shadow:0 0 0 7px rgba(63,191,107,0)}100%{box-shadow:0 0 0 0 rgba(63,191,107,0)}}'
      + '.bc-hc .more{display:inline-flex;align-items:center;gap:4px;margin-left:4px;background:#fff;color:#161210!important;-webkit-text-fill-color:#161210;border-radius:999px;padding:4px 9px;font-size:11.5px;font-weight:700}'
      + '.bc-show .st{display:flex;align-items:center;gap:9px;font-weight:700;font-size:15px}.bc-show .st .bc-dot{width:10px;height:10px}'
      + '.bc-hd{display:none;position:absolute;right:0;top:calc(100% + 8px);width:260px;max-width:calc(100vw - 24px);background:#f6f0e8;border:1px solid #e2d8cb;border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.2);padding:14px;z-index:99999;text-align:left;color:#2b1d16;font-size:13.5px;line-height:1.45}'
      + '.bc-hd.bc-pop{display:block;position:absolute;right:auto}.bc-hd .s{display:flex;align-items:center;gap:7px;font-weight:800;font-size:14.5px;margin-bottom:4px}.bc-hd .h{color:#6b5f57;margin-bottom:12px}'
      + '.bch-btns{display:flex;gap:8px}.bch-btns a{flex:1;text-align:center;border-radius:8px;padding:11px 8px;font-weight:700;font-size:14px;text-decoration:none!important;border:1px solid #d6cabb;color:#2b1d16!important;background:#fff}.bch-btns a.p{background:#a3492e;border-color:#a3492e;color:#fff!important}'
      + '.bc-show{max-width:1100px;width:100%;box-sizing:border-box;margin:22px auto 24px;padding:0 4vw}.bc-show.bot{margin:48px auto}.bc-show-in{background:linear-gradient(rgba(243,236,227,.9),rgba(243,236,227,.82)),url(' + PHOTO + ') center/cover;border:1px solid #e6dccf;border-radius:16px;padding:22px;display:grid;grid-template-columns:1.1fr 1fr;gap:18px 28px;align-items:center;color:#2b1d16}'
      + '.bc-show .ey{color:#a3492e;font-weight:800;font-size:12px;letter-spacing:.1em}.bc-show h2{margin:4px 0 10px;font-size:30px;line-height:1.1;color:#2b1d16!important}.bc-show .st{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px}'
      + '.bc-show .r{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #e1d8cc;font-size:14.5px}.bc-show .r:first-child{border-top:1px solid #e1d8cc}.bc-show .r b{font-weight:700}.bc-show .bch-btns{margin-top:14px}'
      + '.bc-sb .ohm{display:flex;align-items:center;gap:9px;color:#fff!important;text-decoration:none!important;font-weight:500;white-space:nowrap;min-width:0}'
      + '.bc-sb .ohm .tag{background:#c8463b;color:#fff;font-weight:800;font-size:11px;letter-spacing:.08em;padding:4px 8px;border-radius:4px}'
      + '.bc-sb .ohm u{text-decoration:none;border-bottom:1px solid rgba(255,255,255,.6)}.bc-sb .ohm .s{display:none}'
      + '.bc-sb.bc-hasoh .loc{opacity:.7}'
      + '@media (max-width:359px){.bc-sb .ohm .s{display:none!important}}'
      + '@media (max-width:767px){.bc-sb.bc-hasoh .loc{display:none}.bc-sb .ohm .l{display:none}.bc-sb .ohm .s{display:inline}.bc-sb .ohm{gap:6px;font-size:12px}.bc-sb .ohm .tag{font-size:10px;padding:3px 6px}.bc-sb.bc-hasoh .bc-hc{font-size:12px;padding:5px 8px;gap:5px}.bc-sb.bc-hasoh .bc-sb-in{gap:6px;padding:7px 10px}}'
      + '.bc-walk .nw{display:inline-block;background:#a3492e;color:#fff;border-radius:999px;padding:2px 8px;margin-right:8px;letter-spacing:.06em;font-size:11px}.bc-show.bc-walk{margin:8px auto 36px}.bc-walk .bc-show-in{grid-template-columns:1fr;background:#f3ece3}.bc-walk .bc-show-in.has-ph{grid-template-columns:1fr 1fr;padding:0;overflow:hidden;gap:0}.bc-walk .bc-show-in.has-ph>div:first-child{padding:28px}.bc-walk .rows{margin-top:16px}.bc-walk .ph{align-self:stretch;min-height:320px;background:center/cover no-repeat}'
      + '@media (max-width:767px){.bc-walk .bc-show-in.has-ph{grid-template-columns:1fr}.bc-walk .bc-show-in.has-ph>div:first-child{padding:20px}.bc-walk .ph{min-height:220px;order:-1}}'
      + '@media (max-width:767px){.bc-sb-in{padding:7px 14px}.bc-show-in{grid-template-columns:1fr;padding:18px}.bc-show h2{font-size:25px}}';
    document.head.appendChild(s);
  }
  var BTNS = '<div class="bch-btns"><a class="p" href="' + MAPS + '" target="_blank" rel="noopener">Directions</a><a href="/visitshowroom">Book a time</a></div>';
  var DROP = '<div class="bc-hw"><button type="button" class="bc-hc"><span class="bc-dot"></span><span class="c"></span><span class="more">Hours ▾</span></button>'
    + '<div class="bc-hd"><div class="s"><span class="bc-dot"></span><span class="t"></span></div><div class="h">Walk-ins Sat &amp; Sun 11–3<br>By appointment every day<br>126 E Orleans St, Pacific</div>' + BTNS + '</div></div>';
  // The dropdown opens in a layer on <body>, so the header on phones can't clip or hide it.
  var pop = null, popFor = null;
  function closePop(){ if (pop) { pop.remove(); pop = null; } if (popFor) popFor.classList.remove('open'); popFor = null; }
  function openPop(w){
    closePop(); popFor = w; w.classList.add('open');
    pop = w.querySelector('.bc-hd').cloneNode(true); pop.className = 'bc-hd bc-pop' + (st0().open ? ' bc-on' : '');
    document.body.appendChild(pop);
    var r = w.querySelector('.bc-hc').getBoundingClientRect(), pw = pop.offsetWidth;
    var left = w.closest('.bc-show') ? r.left : r.right - pw;
    pop.style.top = (r.bottom + window.pageYOffset + 8) + 'px';
    pop.style.left = Math.max(12, Math.min(left, window.innerWidth - pw - 12)) + 'px';
  }
  function wire(root){ return root; }
  // One listener on the whole page (works even if the phone header copies or re-renders the bar).
  var openedAt = 0, openY = 0;
  document.addEventListener('click', function(e){
    var hc = e.target.closest && e.target.closest('.bc-hc');
    if (hc) { e.preventDefault(); var w = hc.closest('.bc-hw'); if (popFor === w) closePop(); else { openPop(w); openedAt = Date.now(); openY = window.pageYOffset; } return; }
    if (pop && !e.target.closest('.bc-pop')) closePop();
  }, true);
  window.addEventListener('scroll', function(){ if (pop && popFor && popFor.closest('.bc-sb') && Date.now() - openedAt > 600 && Math.abs(window.pageYOffset - openY) > 40) closePop(); }, { passive: true });
  function bar(){
    var b = document.createElement('div'); b.className = 'bc-sb';
    b.innerHTML = '<div class="bc-sb-in"><span class="loc">📍 Pacific, MO</span>' + DROP + '</div>';
    return wire(b);
  }
  // Fold the red open house bar (from Squarespace) into the middle of the black bar
  function mergeOH(){
    var oh = document.getElementById('bcOHBar'), sb = document.querySelector('.bc-sb');
    if (!oh || !sb || sb.querySelector('.ohm')) return;
    var head = ((oh.querySelector('b') || {}).textContent || '').replace(/open house/i, '').trim();   // "SAT, DEC 12"
    var m = head.match(/^([A-Za-z]{3})[a-z]*,?\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})/), MO = 'janfebmaraprmayjunjulaugsepoctnovdec';
    var day = m ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() : head;
    var date = m && MO.indexOf(m[2].toLowerCase()) >= 0 ? day + ' ' + (MO.indexOf(m[2].toLowerCase()) / 3 + 1) + '/' + m[3] : head;
    var rel = head.match(/today|tomorrow|happening now/i);   // the injected bar switches to TOMORROW / TODAY / HAPPENING NOW
    if (rel) { day = date = rel[0].charAt(0).toUpperCase() + rel[0].slice(1).toLowerCase(); }
    var tm = (oh.textContent.match(/\d{1,2}(:\d\d)?\s*[AP]M\s*[–-]\s*\d{1,2}(:\d\d)?\s*[AP]M/i) || [''])[0];
    var short = tm.replace(/\s*[AP]M/gi, '').replace(/\s+/g, '');
    var a = document.createElement('a'); a.className = 'ohm'; a.href = oh.getAttribute('href') || '/openhouse';
    a.innerHTML = '<span class="tag">OPEN HOUSE</span><span class="l">' + date + (tm ? ' · ' + tm : '') + ' · <u>Save my spot →</u></span><span class="s">' + day + (short ? ' ' + short : '') + '</span>';
    var inn = sb.querySelector('.bc-sb-in'); inn.insertBefore(a, inn.querySelector('.loc').nextSibling);
    sb.classList.add('bc-hasoh'); oh.style.setProperty('display', 'none', 'important');
    window.dispatchEvent(new Event('resize'));
  }
  function card(bot){
    var c = document.createElement('section'); c.className = 'bc-show' + (bot ? ' bot' : '');
    c.innerHTML = '<div class="bc-show-in"><div><div class="ey">PACIFIC, MO</div><h2>Billy’s Couches Showroom</h2><div class="st"><span class="bc-dot"></span><span class="t"></span></div></div>'
      + '<div><div class="r"><b>Walk-ins</b><span>Sat &amp; Sun · 11 AM – 3 PM</span></div><div class="r"><b>Appointments</b><span>Every day</span></div><div class="r"><b>Address</b><span>126 E Orleans St</span></div>' + BTNS + '</div></div>';
    return wire(c);
  }
  // Homepage: "Now open every weekend" walk-in hours card right under the Google reviews (same look as the showroom card).
  var WALK_PHOTO = '';
  function walkCard(){
    var c = card(); c.classList.add('bc-walk');
    c.querySelector('.ey').innerHTML = '<span class="nw">NEW</span>WALK-IN HOURS';
    c.querySelector('h2').textContent = 'Now open every weekend.';
    var t = c.querySelector('.st .t'); t.className = 'tw'; t.textContent = 'Walk-ins Sat & Sun · No appointment needed';
    c.querySelector('.bc-show-in > div:last-child').remove();
    c.querySelector('.bc-show-in > div').insertAdjacentHTML('beforeend', '<div class="rows"><div class="r"><b>Saturday</b><span>11 AM – 3 PM</span></div><div class="r"><b>Sunday</b><span>11 AM – 3 PM</span></div>'
      + '<div class="r"><b>Every day</b><span>By appointment</span></div><div class="r"><b>Address</b><span>126 E Orleans St</span></div>'
      + '<div class="bch-btns"><a class="p" href="' + MAPS + '" target="_blank" rel="noopener">Directions</a><a href="/currentinventory">See what’s on the floor</a></div></div>');
    return c;
  }
  // Animated fireworks behind an element (New Year's Sale). Respects reduced motion (one still frame).
  window.bcFireworks = function(b){ fireworks(b); };
  function fireworks(box){
    var c = document.createElement('canvas'); box.insertBefore(c, box.firstChild);
    var x = c.getContext('2d'), W, H, P = [], R = [], cols = ['#e9c46a','#f3dfa8','#ffffff','#d9795f','#a8463a'];
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function sz(){ W = c.width = Math.max(1, box.clientWidth) * 2; H = c.height = Math.max(1, box.clientHeight) * 2; x.fillStyle = '#241a15'; x.fillRect(0, 0, W, H); }
    sz(); window.addEventListener('resize', sz);
    function burst(bx, by){ var col = cols[Math.random() * cols.length | 0], n = 44, k = H / 300 + .6; for (var i = 0; i < n; i++) { var g = i / n * Math.PI * 2, s = (2 + Math.random() * 3) * k; P.push({ x: bx, y: by, vx: Math.cos(g) * s, vy: Math.sin(g) * s, l: 1, c: col }); } }
    function step(){
      x.fillStyle = 'rgba(36,26,21,.24)'; x.fillRect(0, 0, W, H);
      if (Math.random() < .035) R.push({ x: W * (.08 + .84 * Math.random()), y: H, vy: -(H / 45 + Math.random() * H / 90), ty: H * (.15 + .45 * Math.random()) });
      R = R.filter(function(r){ r.y += r.vy; x.fillStyle = 'rgba(233,196,106,.8)'; x.fillRect(r.x, r.y, 2.5, 7); if (r.y < r.ty) { burst(r.x, r.y); return false; } return true; });
      P = P.filter(function(p){ p.x += p.vx; p.y += p.vy; p.vy += .05; p.vx *= .985; p.vy *= .985; p.l -= .011; if (p.l > 0) { x.globalAlpha = p.l * .75; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 2.4, 0, 7); x.fill(); x.globalAlpha = 1; } return p.l > 0; });
    }
    for (var k = 0; k < 4; k++) { burst(W * (.1 + .8 * Math.random()), H * (.2 + .5 * Math.random())); for (var t = 0; t < 12 + k * 6; t++) step(); }
    if (still) return; (function loop(){ if (!document.body.contains(box)) return; step(); requestAnimationFrame(loop); })();
  }
  // Homepage New Year's Sale section: Fri 1/1 6 PM until the sale ends (counts down to the start, then to the end).
  var NY_SHOW = Date.parse('2027-01-01T18:00:00-06:00');
  function nySection(){
    var inv = /^\/currentinventory\/?$/.test(location.pathname);
    if ((location.pathname !== '/' && !inv) || Date.now() < NY_SHOW || Date.now() >= SALE_END || document.querySelector('.bc-ny')) return;
    var secs = [].filter.call(document.querySelectorAll('section.page-section'), function(x){ return !x.closest('footer'); }), first = inv ? document.getElementById('bc-inventory') : (secs[0] || document.querySelector('#sections > section, main section')); if (!first) return;   // home: under the hero; Current Inventory: right under the couch grid   // the hero, so the sale sits right under it, above the reviews
    var s = document.createElement('section'); s.className = 'bc-ny';
    s.innerHTML = '<style>#bc-inventory.bci-isnew+.bc-ny{display:none!important}.bc-ny{background:#f7f2ec;padding:34px 16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;-webkit-font-smoothing:antialiased}'
      + '.bc-ny .c{position:relative;overflow:hidden;background:#241a15;color:#fff;border-radius:26px;padding:56px 52px;display:grid;grid-template-columns:1.25fr 1fr;gap:40px;align-items:center;max-width:1160px;margin:0 auto}.bc-ny .c>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.bc-ny .c>div{position:relative}'
      + '.bc-ny .eb{display:inline-flex;align-items:center;gap:8px;background:rgba(233,196,106,.14);border:1px solid rgba(233,196,106,.45);color:#e9c46a;font-weight:800;font-size:12px;letter-spacing:.12em;border-radius:999px;padding:7px 14px}'
      + '.bc-ny h2{font-family:inherit!important;font-size:clamp(36px,4.2vw,58px)!important;font-weight:900!important;line-height:1.02!important;margin:18px 0 14px!important;letter-spacing:-.02em;color:#fff!important}.bc-ny h2 span{color:#e9c46a}'
      + '.bc-ny p{font-size:18px;color:#d9cfc4;margin:0 0 24px;max-width:520px;line-height:1.5}.bc-ny .cta{display:flex;gap:12px;flex-wrap:wrap}'
      + '.bc-ny .go{display:inline-flex;align-items:center;justify-content:center;background:#a8463a;color:#fff!important;text-decoration:none!important;font-weight:800;font-size:17px;border-radius:999px;padding:17px 30px;box-shadow:0 8px 22px rgba(168,70,58,.4)}.bc-ny .go2{display:inline-flex;align-items:center;justify-content:center;border:1.5px solid rgba(255,255,255,.5);color:#fff!important;text-decoration:none!important;font-weight:700;font-size:16px;border-radius:999px;padding:15px 26px}'
      + '.bc-ny .ch{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}.bc-ny .ch span{font-size:13px;font-weight:700;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:7px 12px;color:#efe6dc}'
      + '.bc-ny .vs{display:grid;gap:12px}.bc-ny .vc{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px}.bc-ny .vc .l{font-size:14px;color:#cdbfb3}.bc-ny .vc .l b{display:block;color:#fff;font-size:17px;margin-bottom:2px}'
      + '.bc-ny .vc .r{text-align:right}.bc-ny .vc .r s{display:block;color:#a89a8f;font-size:14px}.bc-ny .vc .r b{font-size:30px;font-weight:900;color:#e9c46a}'
      + '.bc-ny .cb{background:#fff;color:#241a15;border-radius:18px;padding:16px 18px}.bc-ny .lb{font-size:12px;font-weight:800;letter-spacing:.1em;color:#a8463a;margin-bottom:10px}.bc-ny .cdb{display:flex;gap:8px}.bc-ny .cdb div{flex:1;background:#f7f2ec;border-radius:12px;text-align:center;padding:10px 4px}.bc-ny .cdb b{display:block;font-size:28px;font-weight:900;font-variant-numeric:tabular-nums}.bc-ny .cdb em{font-style:normal;font-size:11px;font-weight:700;letter-spacing:.08em;color:#6b6259}'
      + '.bc-ny .fine{font-size:12.5px;color:#a89a8f;margin-top:4px}@media (max-width:820px){.bc-ny{padding:16px 12px}.bc-ny .c{grid-template-columns:1fr;padding:30px 20px;gap:22px;border-radius:22px}.bc-ny h2{font-size:38px!important}.bc-ny p{font-size:16px}.bc-ny .go,.bc-ny .go2{width:100%}.bc-ny .ch{display:none}}</style>'
      + '<div class="c"><div><span class="eb">&#10022; KICKING OFF 2027</span><h2>Free delivery.<br><span>First time ever.</span></h2>'
      + '<p>Order any couch, brand new or like-new, by Sunday night and delivery is free within 50 miles. Your delivery is scheduled for next week, so you don&rsquo;t need to be home this weekend.</p>'
      + '<div class="cta"><a class="go" href="' + (inv ? '#top" onclick="window.scrollTo({top:0,behavior:\'smooth\'});return false' : '/currentinventory') + '">' + (inv ? 'Back to the couches &uarr;' : 'Shop the sale &rarr;') + '</a><a class="go2" href="/visitshowroom">Visit the showroom, 11&ndash;3</a></div>'
      + '<div class="ch"><span>&#10003; Carried in &amp; set up</span><span>&#10003; Stairs included</span><span>&#10003; Brand new + like-new</span></div></div>'
      + '<div class="vs"><div class="vc"><div class="l"><b>Like-new delivery</b>Within 50 miles</div><div class="r"><s>$199</s><b>$0</b></div></div>'
      + '<div class="vc"><div class="l"><b>Brand-new white-glove</b>Boxes &amp; trash hauled away</div><div class="r"><s>$249</s><b>$0</b></div></div>'
      + '<div class="cb"><div class="lb"></div><div class="cdb"></div></div><div class="fine">Order by Sunday 1/3 at midnight. Deliveries go out next week. Past 50 miles, just the per-mile difference.</div></div></div>';
    first.parentNode.insertBefore(s, first.nextSibling); fireworks(s.querySelector('.c'));
    var tick = function(){ var now = Date.now(), pre = now < SALE_START, t = (pre ? SALE_START : SALE_END) - now; if (t <= 0 && !pre) { s.remove(); return; }
      s.querySelector('.lb').textContent = pre ? 'STARTS SATURDAY IN' : 'ORDER BY SUNDAY AT MIDNIGHT';
      var d = Math.floor(t / 864e5), h = Math.floor(t / 36e5) % 24, m = Math.floor(t / 6e4) % 60, x = Math.floor(t / 1e3) % 60, p = function(v){ return (v < 10 ? '0' : '') + v; };
      s.querySelector('.cdb').innerHTML = (d ? [[d, 'DAYS']] : []).concat([[h, 'HRS'], [m, 'MIN'], [x, 'SEC']]).map(function(v){ return '<div><b>' + p(v[0]) + '</b><em>' + v[1] + '</em></div>'; }).join(''); };
    tick(); setInterval(tick, 1000);
  }
  // Sale bar: sits right above the black status bar, with a live countdown. Now: New Year's Sale, free delivery Sat 1/2 - Sun 1/3/2027.
  var SALE_START = Date.parse('2027-01-02T00:00:00-06:00'), SALE_END = Date.parse('2027-01-04T00:00:00-06:00');
  function saleBar(){
    var sb = document.querySelector('.bc-sb'), have = document.querySelector('.bc-sale');
    if (Date.now() >= SALE_END || Date.now() < SALE_START) { if (have) { have.remove(); window.dispatchEvent(new Event('resize')); } return; }
    // Open house page: its own section under the hero that breaks the sale down (Warehouse Overflow Sale only, off now).
    var ohS = null;
    if (ohS && !document.querySelector('.bc-ohsale')) {
      var o = document.createElement('div'); o.className = 'bc-ohsale';
      var tier = function(a, b){ return '<div class="tr"><span>' + a + '</span><b>' + b + '</b></div>'; };
      o.innerHTML = '<style>.bc-ohsale{max-width:1100px;margin:28px auto 8px;padding:0 4vw;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;color:#1b1410}'
        + '.bc-ohsale .in{background:#fff8e1;border:1px solid #f2c230;border-radius:18px;padding:28px;display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:center}'
        + '.bc-ohsale .k{display:inline-block;background:#1b1410;color:#f2c230;font-weight:900;font-size:12px;letter-spacing:.08em;border-radius:999px;padding:6px 12px}'
        + '.bc-ohsale h2{font-size:34px;line-height:1.1;margin:12px 0 10px;color:#1b1410!important}.bc-ohsale p{margin:0 0 14px;font-size:16px;line-height:1.5;color:#4a3d35}'
        + '.bc-ohsale .cdw{font-size:14px;color:#4a3d35}.bc-ohsale .cdw b{font-variant-numeric:tabular-nums;color:#1b1410}'
        + '.bc-ohsale .go{display:inline-block;margin-top:16px;background:#1b1410;color:#fff!important;text-decoration:none!important;font-weight:700;border-radius:999px;padding:13px 22px}'
        + '.bc-ohsale .tb{background:#fff;border-radius:14px;padding:6px 18px;box-shadow:0 2px 10px rgba(0,0,0,.05)}.bc-ohsale .tr{display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid #f0e6cf;font-size:16px}.bc-ohsale .tr:last-of-type{border-bottom:0}.bc-ohsale .tr b{font-weight:900}'
        + '.bc-ohsale .nt{font-size:12.5px;color:#7a6b60;margin:8px 0 6px}'
        + '@media (max-width:767px){.bc-ohsale .in{grid-template-columns:1fr;padding:22px;gap:18px}.bc-ohsale h2{font-size:27px}}</style>'
        + '<div class="in"><div><span class="k">THIS WEEKEND ONLY</span><h2>Warehouse Overflow Sale</h2>'
        + '<p>Our warehouse and showroom are completely full, so we&rsquo;re marking down every like-new couch to make room for the next truck. Come to the open house Saturday or walk in Sunday 11&ndash;3.</p>'
        + '<div class="cdw">Ends Sunday at 3 PM &middot; <b class="cd"></b> left</div><a class="go" href="/currentinventory">See sale prices &rarr;</a></div>'
        + '<div><div class="tb">' + tier('Under $500', '$50 off') + tier('$500 &ndash; $1,499', '$150 off') + tier('$1,500 &ndash; $2,499', '$250 off') + tier('$2,500 and up', '$400 off') + '</div>'
        + '<div class="nt">Already taken off the price you see. Like-new couches only; brand-new Hazel and Ozark stay at their regular price.</div></div></div>';
      var after = document.getElementById('bcSave') || ohS; after.parentNode.insertBefore(o, after.nextSibling);   // below the "Get a reminder text" section
      var ot = function(){ var t = SALE_END - Date.now(), el = o.querySelector('.cd'); if (t <= 0) { o.remove(); return; }
        var d = Math.floor(t / 864e5), h = Math.floor(t / 36e5) % 24, m = Math.floor(t / 6e4) % 60, x = Math.floor(t / 1e3) % 60, p = function(v){ return (v < 10 ? '0' : '') + v; };
        el.textContent = (d ? d + 'd ' : '') + p(h) + ':' + p(m) + ':' + p(x); };
      ot(); setInterval(ot, 1000);
    }
    var hdr = document.querySelector('header'), hidden = !!hdr && getComputedStyle(hdr).display === 'none';   // ad landing pages (Visit Showroom) hide the header
    if (have) { if (hidden && have.parentNode !== document.body) { have.classList.add('top'); document.body.insertBefore(have, document.body.firstChild); } return; }
    if (!sb && !hidden) return;
    if (!document.getElementById('bcSaleCss')) { var st = document.createElement('style'); st.id = 'bcSaleCss';
      st.textContent = '.bc-sale,.bc-sale *{pointer-events:auto!important}.bc-sale{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:14px;background:#241a15;color:#fff!important;text-decoration:none!important;font:700 14px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;padding:10px 14px;text-align:center}'
        + '.bc-sale>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none!important}.bc-sale>span{position:relative}'
        + '.bc-sale .pl{white-space:nowrap;background:#e9c46a;color:#241a15;font-weight:900;font-size:11.5px;letter-spacing:.1em;border-radius:999px;padding:5px 11px}.bc-sale .tx b{color:#e9c46a}'
        + '.bc-sale .cd{display:flex;gap:4px}.bc-sale .cd i{font-style:normal;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:7px;padding:3px 7px;font-weight:800;font-variant-numeric:tabular-nums;font-size:13px}.bc-sale .cd em{font-style:normal;font-weight:600;color:#cdbfb3;font-size:11px;margin-left:1px}'
        + '.bc-sale .go{background:#a8463a;color:#fff;font-weight:800;border-radius:999px;padding:7px 15px;font-size:13px;box-shadow:0 6px 16px rgba(168,70,58,.4);white-space:nowrap}.bc-sale.top{position:sticky;top:0;z-index:9999}.bc-sale .m{display:none}'
        + '@media (max-width:767px){.bc-sale{gap:8px;padding:9px 10px;font-size:12.5px}.bc-sale .l{display:none}.bc-sale .pl{font-size:10.5px;padding:5px 9px}.bc-sale .m{display:inline}}';
      document.head.appendChild(st); }
    var a = document.createElement('a'); a.className = 'bc-sale'; a.href = '/currentinventory';
    a.innerHTML = '<span class="pl">NEW YEAR&rsquo;S SALE</span><span class="tx"><span class="l">First time ever: </span><b>Free delivery</b><span class="l"> on every order placed this weekend</span><span class="m"> on orders this weekend</span></span><span class="cd"></span><span class="go l">Shop now &rarr;</span>';
    fireworks(a);
    if (hidden) { a.classList.add('top'); document.body.insertBefore(a, document.body.firstChild); } else sb.parentNode.insertBefore(a, sb);
    window.dispatchEvent(new Event('resize'));
    var tick = function(){ var t = SALE_END - Date.now(), el = a.querySelector('.cd'); if (t <= 0) { a.remove(); window.dispatchEvent(new Event('resize')); return; }
      var d = Math.floor(t / 864e5), h = Math.floor(t / 36e5) % 24, m = Math.floor(t / 6e4) % 60, x = Math.floor(t / 1e3) % 60, p = function(v){ return (v < 10 ? '0' : '') + v; };
      var mob = window.innerWidth < 768, u = [[d, 'd'], [h, 'h'], [m, 'm'], [x, 's']].filter(function(v, i){ return i ? true : v[0] > 0; });
      if (mob) u = u.slice(0, 2);
      el.innerHTML = u.map(function(v){ return '<i>' + (v[1] === 'd' ? v[0] : p(v[0])) + '<em>' + v[1] + '</em></i>'; }).join(''); };
    tick(); setInterval(tick, 1000);
  }
  function render(){
    css();
    var header = document.querySelector('header#header, header.header, header'), added = false;
    if (header && !document.querySelector('.bc-sb')) {
      var oh = document.getElementById('bcOHBar'), b = bar();
      if (oh && oh.parentNode) oh.parentNode.insertBefore(b, oh.nextSibling); else header.insertBefore(b, header.firstChild);
      added = true;
    }
    mergeOH(); saleBar(); nySection();
    if (/^\/currentinventory/.test(location.pathname) && !document.querySelector('.bc-show:not(.bc-walk)')) {
      var first = document.querySelector('#sections > section, main section'), cw = first && (first.querySelector('.content-wrapper > .content') || first.querySelector('.content-wrapper'));
      if (cw) { cw.insertBefore(card(), cw.firstChild); added = true; }   // inside the first section, above its page content (no gap)
    }
    if (location.pathname === '/' && !document.querySelector('.bc-walk')) {
      var rev = [].slice.call(document.querySelectorAll('section.page-section')).filter(function(x){ return /REAL CUSTOMERS/i.test(x.textContent); })[0];
      if (rev) { var after = rev.nextElementSibling && rev.nextElementSibling.tagName === 'SECTION' ? rev.nextElementSibling : rev; after.parentNode.insertBefore(walkCard(), after.nextSibling); added = true; }
    }
    if (location.pathname === '/') {   // "Come sit on it before you buy" is replaced by the walk-in card: hide it (not deleted in Squarespace) and reuse its storefront photo
      var sit = [].slice.call(document.querySelectorAll('section.page-section')).filter(function(x){ return /Come sit on it before you buy/i.test(x.textContent); })[0];
      if (sit) { var si = sit.querySelector('img[alt*="storefront" i]') || sit.querySelector('img'), src = si && (si.currentSrc || si.src || si.getAttribute('data-src'));
        if (src) WALK_PHOTO = src; sit.style.setProperty('display', 'none', 'important'); }
      var wk = document.querySelector('.bc-walk');
      if (wk && WALK_PHOTO && !wk.querySelector('.ph')) { var ph = document.createElement('div'); ph.className = 'ph'; ph.style.backgroundImage = 'url("' + WALK_PHOTO + '")'; var wi = wk.querySelector('.bc-show-in'); wi.classList.add('has-ph'); wi.appendChild(ph); }
    }
    var foot = document.querySelector('footer');
    if (BOTTOM.test(location.pathname) && foot && !document.querySelector('.bc-show:not(.bc-walk)')) { foot.parentNode.insertBefore(card(true), foot); added = true; }
    if (added) setTimeout(function(){ window.dispatchEvent(new Event('resize')); }, 50);   // let Squarespace re-measure the header
    var st = state();
    document.querySelectorAll('.bc-sb, .bc-show').forEach(function(el){ el.classList.toggle('bc-on', st.open); el.querySelectorAll('.t').forEach(function(t){ t.textContent = st.t; }); el.querySelectorAll('.c').forEach(function(t){ t.textContent = st.c; }); });
    return !!document.querySelector('.bc-sb') && (!(/^\/currentinventory/.test(location.pathname) || BOTTOM.test(location.pathname)) || !!document.querySelector('.bc-show:not(.bc-walk)')) && (location.pathname !== '/' || !!document.querySelector('.bc-walk'));
  }
  var tries = 0, t = setInterval(function(){ if (render() || ++tries > 40) clearInterval(t); }, 250);
  setTimeout(render, 1500); setInterval(render, 60000);
})();
