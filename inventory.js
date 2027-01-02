/* Billy's Couches - Current Inventory page, built live from Billy's HQ (Drops tab).
   Squarespace: on /currentinventory add ONE Code Block with:
     <div id="bc-inventory"></div>
     <script src="https://hq.billyscouches.com/public/inventory.js" defer></script>
   Couches appear when you tap "Go live" in HQ and disappear when you mark them Sold. */
(function () {
  var FEED = 'https://hq.billyscouches.com/public/inventory';
  var ORDER_URL = 'https://order.billyscouches.com/';
  var SHOWING_URL = '/visitshowroom#book';
  var FIT_URL = '/will-it-fit';   // your Squarespace "Will it fit?" page
  var PHONE = '+13148997503';
  var TAX = 0.0968, FEE = 0.06;
  var GRADE = {
    A: ['Like New', 'Open-box or barely used. No visible wear.', '#2e7d4f'],
    B: ['Excellent', 'Light use. Any small flaws are listed below.', '#2f5d8a'],
    C: ['Good', 'Visible wear, priced to match. Flaws listed below.', '#b7791f']
  };

  var root = document.getElementById('bc-inventory');
  if (!root) { root = document.createElement('div'); root.id = 'bc-inventory'; (document.currentScript && document.currentScript.parentNode || document.body).appendChild(root); }

  var css = ''
    + '#bc-inventory{--red:#a74d4a;--ink:#1f1a17;--mut:#6b5d54;--cream:#efe9e2;--line:#e7ded4;font-family:inherit;color:var(--ink);max-width:1180px;margin:0 auto;padding:0 0 40px}'
    + '#bc-inventory *{box-sizing:border-box}'
    + '.bci-top{display:flex;flex-wrap:nowrap;gap:0;align-items:center;justify-content:center;font-size:clamp(11px,3.1vw,14px);white-space:nowrap;color:var(--mut);margin:6px 0 28px;text-align:center}'
    + '.bci-top span+span:before{content:"\\00b7";margin:0 .6em;opacity:.6}'   // all three on one line, dot between
    + '.bci-top b{color:var(--ink)}'
    + '.bci-fit{display:flex;align-items:center;gap:14px;max-width:820px;margin:8px auto 20px;padding:12px 16px;border:1px solid var(--line);border-radius:12px;background:#faf7f3;color:var(--ink);text-decoration:none}'
    + '.bci-fit svg{flex:none;width:58px;height:42px}.bci-fit b{display:block;font-size:15px}.bci-fit span{font-size:13.5px;color:var(--mut)}.bci-fit i{margin-left:auto;font-style:normal;color:var(--red);font-weight:700;white-space:nowrap;font-size:14px}'
    + '@media(max-width:600px){.bci-fit{margin:8px 0 20px}.bci-fit i{display:none}}'
    + '.bci-fitl{display:inline-block;margin-top:2px;color:var(--red);font-weight:600}'
    + '.bci-chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:-14px auto 36px}'
    + '.bci-chips button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:6px 14px;font:inherit;font-size:13.5px;font-weight:600;color:var(--ink);cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}'
    + '.bci-chips button i{font-style:normal;color:#8a7d73;font-weight:500;margin-left:4px}.bci-chips button.on{background:var(--ink);border-color:var(--ink);color:#fff}.bci-chips button.on i{color:#cfc4ba}'
    + '@media(max-width:600px){.bci-chips{margin:-16px 0 28px;gap:5px}.bci-chips button{padding:5px 11px;font-size:12.5px}}'
    + '.bci-item{padding:0 0 56px;margin:0 0 56px;border-bottom:1px solid var(--line)}'
    // Grid of compact cards (photo, title, price); tapping one opens the full couch in a pop-up.
    + '.bci-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 22px;margin:0 auto 48px}'
    + '@media (max-width:900px){.bci-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:600px){.bci-grid{gap:22px 10px;margin-bottom:32px}}'
    + '.bci-grid .bci-card{margin:0;padding:0;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.bci-card .bci-gal{aspect-ratio:1/1;margin:0 0 10px;max-width:none;border-radius:10px;background:#f4efe9}.bci-card .bci-track img{object-fit:cover}.bci-track img.cut{object-fit:contain!important;padding:6% 7% 10%;box-sizing:border-box;background:radial-gradient(ellipse 42% 7% at 50% 78%,rgba(70,45,25,.28),rgba(70,45,25,0) 70%),linear-gradient(180deg,#f7f1e9 0%,#eadfcf 100%)}'
    + '.bci-card .bci-arr{width:30px;height:30px;line-height:30px;font-size:17px;opacity:0;transition:opacity .15s}.bci-card:hover .bci-arr{opacity:1}.bci-card .bci-dots{bottom:8px}.bci-card .bci-dots i{width:6px;height:6px}'
    + '@media (hover:none){.bci-card .bci-arr{display:none}}'
    + '.bci-tag{position:absolute;left:8px;top:8px;z-index:2;background:#1b1410;color:#f2c230;font-weight:900;font-size:12px;letter-spacing:.02em;border-radius:6px;padding:5px 8px}'
    + '.bci-ct{font-size:15px;font-weight:500;line-height:1.35;margin:0 0 4px;color:var(--ink)}.bci-cp{font-size:17px;font-weight:700;color:var(--ink)}.bci-cp s{color:var(--red);font-weight:400;font-size:14px;margin-left:6px}'
    + '@media (max-width:600px){.bci-ct{font-size:13px}.bci-cp{font-size:15px}.bci-cp s{font-size:12.5px;margin-left:4px}.bci-tag{font-size:10.5px;padding:4px 6px;left:6px;top:6px}}'
    + '.bci-mod{--red:#a74d4a;--ink:#1f1a17;--mut:#6b5d54;--cream:#efe9e2;--line:#e7ded4;position:fixed;inset:0;z-index:100000;background:rgba(20,15,12,.55);display:none;overflow-y:auto;-webkit-overflow-scrolling:touch;color:var(--ink)}.bci-mod.open{display:block}'
    + '.bci-modb{position:relative;background:#fff;max-width:1000px;margin:40px auto;border-radius:16px;padding:52px 28px 32px}.bci-mod .bci-item{margin:0;padding:0;border:0}'
    + '.bci-modx{position:absolute;top:12px;right:12px;z-index:7;width:44px;height:44px;border-radius:50%;border:0;background:rgba(36,26,21,.88);color:#fff;font-size:28px;line-height:44px;cursor:pointer;box-shadow:0 2px 12px rgba(0,0,0,.35)}'
    + '.bci-cnt{position:absolute;right:12px;bottom:12px;z-index:3;background:rgba(36,26,21,.75);color:#fff;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}'
    + '.bci-fp{display:flex;align-items:baseline;flex-wrap:wrap;gap:10px;margin:0 0 4px}.bci-fp b{font-size:28px;font-weight:800}.bci-fp s{color:#9a8f86;font-size:17px}.bci-save{background:#e8f4ec;color:#2e7d4f;font-weight:800;font-size:12.5px;padding:4px 10px;border-radius:999px}'
    + '.bci-nyd{position:relative;overflow:hidden;background:#241a15;border-radius:16px;margin:14px 0 6px;color:#fff}.bci-nyd>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.bci-nyd .in{position:relative;padding:16px 18px;display:flex;flex-direction:column;gap:4px}.bci-nyd .k{align-self:flex-start;background:#e9c46a;color:#241a15;font-weight:900;font-size:11px;letter-spacing:.1em;border-radius:999px;padding:4px 10px}.bci-nyd b{font-size:19px;color:#fff;margin-top:4px}.bci-nyd .pr{font-size:13.5px;color:#d9cfc4}.bci-nyd .pr s{color:#a89a8f;margin-right:2px}'
    + '.bci-fch{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}.bci-fch>*{background:#f4efe8!important;border:0;border-radius:999px;padding:8px 13px!important;margin:0!important;font:inherit;font-size:13px!important;font-weight:600;color:#241a15!important;display:inline-flex;align-items:center;gap:6px;cursor:default;line-height:1.2}.bci-fch .bci-sw,.bci-fch .bci-q2{cursor:pointer}.bci-fch .bci-del:not([style*=flex]){display:none!important}'
    + '.bci-fch .bci-sw{width:auto!important;flex:none}.bci-full .bci-right>.bci-sw{display:none}.bci-full .bci-title{font-weight:700}.bci-full .bci-track img{object-fit:cover}'
    + '.bci-bar{display:none}'
    + '@media (max-width:767px){.bci-modb{margin:0;border-radius:0;min-height:100%;padding:52px 0 28px}.bci-mod .bci-body{padding:0 16px}.bci-modx{position:fixed}'
    + '.bci-modb.full{padding:0 0 110px}.bci-full .bci-right .bci-buy,.bci-full .bci-right .bci-show{display:none}'
    + '.bci-mod.open .bci-modb.full .bci-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:6;gap:10px;background:#fff;border-top:1px solid #eee;padding:12px 16px calc(14px + env(safe-area-inset-bottom));box-shadow:0 -6px 20px rgba(0,0,0,.08)}'
    + '.bci-bar a{flex:1;display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:999px;font-weight:800;font-size:15px;text-decoration:none!important}.bci-bar .b1{background:#a74d4a;color:#fff!important}.bci-bar .b2{border:1.5px solid #a74d4a;color:#a74d4a!important}}'
    + 'html.bci-lock,html.bci-lock body{overflow:hidden}'
    + '.bci-item:last-child{border-bottom:0}'
    + '.bci-gal{position:relative;max-width:820px;margin:0 auto 28px;aspect-ratio:4/3;background:#f4efe9;border-radius:6px;overflow:hidden;touch-action:pan-y}'
    + '.bci-track{display:flex;height:100%;transition:transform .35s ease}'
    + '.bci-track img{flex:0 0 100%;width:100%;height:100%;object-fit:contain;display:block;user-select:none;-webkit-user-drag:none}'
    + '.bci-arr{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.88);color:var(--ink);font-size:22px;line-height:42px;text-align:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.15);padding:0}'
    + '.bci-arr.l{left:12px}.bci-arr.r{right:12px}'
    + '.bci-dots{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:6px}'
    + '.bci-dots i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.6);box-shadow:0 0 2px rgba(0,0,0,.4)}.bci-dots i.on{background:#fff}'
    + '.bci-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);grid-template-areas:"info btns" "acc btns";gap:0 48px;max-width:1100px;margin:0 auto;align-items:start}'
    + '.bci-left{grid-area:info}.bci-right{grid-area:btns}.bci-accw{grid-area:acc}'
    + '.bci-title{font-size:22px;font-weight:400;line-height:1.5;margin:0 0 6px;font-family:inherit;color:var(--ink);letter-spacing:0}'
    + '.bci-rt{font-size:13px;color:#8a8078;margin:2px 0 6px}'
    + '.bci-sale{display:inline-block;margin-left:10px;vertical-align:middle;background:#39ff14;color:#111;font-size:12px;font-weight:800;letter-spacing:.04em;border-radius:99px;padding:4px 10px;white-space:nowrap}'
    + '.bci-price{font-size:22px;font-weight:700;margin:0 0 6px}.bci-price s{color:var(--red);font-weight:400;margin-left:8px;font-size:19px}'
    + '.bci-grade{display:flex;align-items:center;gap:10px;margin:8px 0 2px;max-width:440px}'
    + '.bci-badge{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;color:#fff;line-height:1}.bci-badge b{font-size:15px}'
    + '.bci-gtxt{font-size:13px;color:var(--mut);line-height:1.35}'
    + '.bci-q{background:none;border:0;padding:0;font:inherit;font-size:12px;font-weight:600;color:#b0524c;text-decoration:underline;text-underline-offset:2px;cursor:pointer;white-space:nowrap}'
    + '.bci-k{background:var(--cream);border-radius:12px;padding:12px 14px;margin-top:10px;max-width:440px}'
    + '.bci-del{display:none;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#2e5c3e;margin:0 0 6px}.bci-del .dot{width:8px;height:8px;border-radius:50%;background:#22a15a;flex-shrink:0}'
    + '.bci-km{display:flex;align-items:center;gap:12px}.bci-ki{flex:1;min-width:0}.bci-kr{font-size:14px;line-height:1.35}'
    + '.bci-kf{font-size:11px;color:#8a7f75;margin-top:3px;line-height:1.3}'
    + '.bci-kdiv{border-top:1px solid #e3d9ce;margin:10px 0}.bci-kb.bci-snap{background:#1f5f8b}'
    + '.bci-kb{flex:0 0 auto;background:#b0524c;font-size:12px;font-weight:600;line-height:1;padding:7px 12px;border-radius:999px;white-space:nowrap;color:#fff!important;text-decoration:none!important}'
    + '.bci-acc{margin-top:26px;max-width:440px;border-top:1px solid #222}'
    + '.bci-acc details{border-bottom:1px solid #222}'
    + '.bci-acc summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:18px 0;font-size:22px;color:var(--red)}'
    + '.bci-acc summary::-webkit-details-marker{display:none}.bci-acc summary:after{content:"+";color:#222;font-size:22px;font-weight:300}.bci-acc details[open] summary:after{content:"\\2013"}'
    + '.bci-acc .in{padding:0 0 18px;font-size:14.5px;line-height:1.6}.bci-acc .in p{margin:0 0 10px}.bci-acc .in ul{margin:0;padding-left:18px}'
    + '.bci-acc .in a{color:var(--red)}'
    + '.bci-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:60px;border-radius:300px;font-size:16px;text-decoration:none!important;margin:0 0 12px;transition:opacity .15s}'
    + '.bci-btn:hover{opacity:.9}.bci-buy{background:var(--red);color:#fff!important}.bci-show{border:1.5px solid var(--red);color:var(--red)!important;background:transparent}'
    + '.bci-swap{display:flex;align-items:center;gap:8px;background:#f3f8f4;border:1px solid #cfe5d6;border-radius:10px;padding:9px 12px;font-size:13.5px;line-height:1.35;color:var(--ink)!important;text-decoration:none!important;margin:0 0 14px}'
    + '.bci-swap b{color:#1f6b3d}.bci-swap i{margin-left:auto;font-style:normal;color:#1f6b3d;font-weight:700;white-space:nowrap;font-size:13px}'
    + '.bci-ft{text-align:center;font-size:14px;line-height:1.4;margin-top:6px}.bci-ft span{display:block;color:#777;font-size:13px;margin-bottom:2px}'
    + '.bci-ft a{color:#b0524c!important;font-weight:600;text-decoration:underline;text-underline-offset:3px}'
    + '.bci-ft svg{display:inline-block;width:16px;height:16px;vertical-align:-3px;margin-right:5px}'
    + '.bci-empty{text-align:center;padding:60px 16px;color:var(--mut);font-size:16px}.bci-empty a{color:var(--red)}'
    + '.bci-gm{position:fixed;inset:0;z-index:100010;background:rgba(20,12,8,.55);display:none;align-items:center;justify-content:center;padding:16px}.bci-gm.open{display:flex}'
    + '.bci-gmb{background:#fff;border-radius:18px;max-width:440px;width:100%;padding:24px 22px 20px;position:relative;color:#222;box-shadow:0 20px 50px rgba(0,0,0,.25)}'
    + '.bci-gmb h3{font-size:20px;margin:0 0 4px}.bci-gmb .sub{font-size:13px;color:var(--mut);margin:0 0 14px;line-height:1.45}'
    + '.bci-gmx{position:absolute;top:10px;right:12px;background:none;border:0;font-size:26px;line-height:1;color:#8a7f75;cursor:pointer}'
    + '.bci-gmr{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid #eee5db}'
    + '.bci-gmr span{flex:0 0 auto;color:#fff;font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;min-width:66px;text-align:center}'
    + '.bci-gmr p{margin:0;font-size:13px;line-height:1.45;color:#3d3833}.bci-gmf{font-size:12px;color:#8a7f75;margin:10px 0 0}'
    + '.bci-pill{display:inline-flex;align-items:center;gap:8px;background:#2b211c;color:#fff;border-radius:99px;padding:7px 13px;font-size:13px;font-weight:600;margin:0 0 10px}.bci-pill i{width:8px;height:8px;border-radius:50%;background:#5bd17f}.bci-pill.st i{background:#e8b94a}.bci-whn{font-size:13px;line-height:1.45;color:#6b5a4c;background:#fbf3e2;border:1px solid #efd9a8;border-radius:10px;padding:9px 12px;margin:-2px 0 12px}.bci-wtag{position:absolute;left:6px;bottom:6px;z-index:2;background:#e8b94a;color:#1b1410;font-weight:800;font-size:10.5px;border-radius:6px;padding:4px 7px}.bci-atag{position:absolute;right:8px;top:8px;z-index:3;background:#c0392b;color:#fff;font-weight:800;font-size:12px;border-radius:999px;padding:5px 10px;box-shadow:0 2px 8px rgba(0,0,0,.25)}.bci-atag.l{right:auto;left:12px;top:12px}'
    + '.bci-pts{display:flex;flex-direction:column;gap:6px;margin:4px 0 12px}.bci-pts .bci-del{margin:0}.bci-pt{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#2e5c3e}.bci-pt .dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}.bci-pt .bci-q{font-weight:500;color:var(--mut)}'
    + '.bci-bf{display:flex;align-items:center;gap:12px;background:#fff8e1;border:1px solid #f2c230;border-radius:12px;padding:9px 12px 9px 9px;max-width:440px;color:#1b1410}'
    + '.bci-bf .off{background:#1b1410;color:#f2c230;font-weight:900;font-size:15px;border-radius:8px;padding:8px 11px;white-space:nowrap;letter-spacing:.02em}'
    + '.bci-bf .nm{font-weight:800;font-size:12px;letter-spacing:.06em;line-height:1.3}.bci-bf .nm small{display:block;font-weight:600;font-size:12.5px;letter-spacing:0;color:#6b5d54;margin-top:2px}.bci-bf .cd{font-variant-numeric:tabular-nums;font-weight:700;color:#1b1410;white-space:nowrap}'
    + '.bci-ways{border:1.5px solid var(--line);border-radius:14px;background:#fff;padding:2px 14px;margin:2px 0 12px}'
    + '.bci-wh{padding:10px 0;border-bottom:1px solid #eee3d6;font-size:12px;font-weight:800;letter-spacing:2px;color:#5d4637}'
    + '.bci-wr{display:grid;grid-template-columns:110px 1fr;gap:10px;padding:11px 0;font-size:13.5px;line-height:1.4}.bci-wr+.bci-wr{border-top:1px solid #eee3d6}.bci-wr a{color:var(--red)!important;font-weight:700;text-decoration:none!important;white-space:nowrap}.bci-wr small{display:block;font-size:11px;color:#8a7f75;margin-top:2px}'
    + '.bci-sw{display:block;width:100%;background:none;border:0;padding:4px 0;font:inherit;text-align:center;font-size:13.5px;color:#3d3833;cursor:pointer}.bci-sw b{color:#1f6b3d}.bci-sw u{color:#1f6b3d;font-weight:700;text-underline-offset:2px}'
    + '.bci-sst{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid #eee5db;font-size:13.5px;line-height:1.4}.bci-sst span{flex:none;width:24px;height:24px;border-radius:50%;background:#2e7d4f;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}'
    + '.bci-sfee{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.bci-sfee div{border:1px solid #e7ded4;border-radius:10px;padding:8px 10px;font-size:12px;color:#6b5d54}.bci-sfee b{display:block;color:#a74d4a;font-size:17px}'
    + '.bci-gmf a{color:#a74d4a}'
    + '@media (max-width:767px){.bci-body{grid-template-columns:1fr;grid-template-areas:"info" "btns" "acc";gap:0}.bci-right{margin-top:16px}.bci-item{padding-bottom:40px;margin-bottom:40px}.bci-gal{margin-bottom:18px;border-radius:0}'
    + '.bci-acc{margin-top:18px}.bci-acc summary{font-size:19px;padding:15px 0}.bci-btn{min-height:54px}.bci-arr{width:36px;height:36px;line-height:36px;font-size:19px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function saleDay(iso) { var d = new Date(iso); return d.getTime() - Date.now() < 864e5 ? 'TONIGHT' : d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(); }
  function img(u, w) { return /images\.squarespace-cdn\.com/.test(u) ? u + '?format=' + w + 'w' : u; }

  var gm = document.createElement('div');
  gm.className = 'bci-gm';
  gm.innerHTML = '<div class="bci-gmb" role="dialog" aria-label="How we grade couches"><button type="button" class="bci-gmx" aria-label="Close">&times;</button>'
    + '<h3>How we grade every couch</h3><p class="sub">Every couch is inspected and cleaned before it hits the floor, then graded honestly so there are no surprises.</p>'
    + ['A', 'B', 'C'].map(function (g) { return '<div class="bci-gmr"><span style="background:' + GRADE[g][2] + '">Grade ' + g + '</span><p><b>' + GRADE[g][0] + '.</b> ' + GRADE[g][1] + '</p></div>'; }).join('')
    + '<p class="bci-gmf">Want a closer look? Come sit on it or text Billy at (314) 899-7503 for more photos.</p></div>';
  document.body.appendChild(gm);
  // "Get first dibs" on couches still in the back warehouse: saves their number in HQ and texts them the First Dibs signup.
  document.addEventListener('submit', function (e) {
    var w = e.target.closest && e.target.closest('.bci-wd'); if (!w) return; e.preventDefault();
    var inp = w.querySelector('input'), btn = w.querySelector('button'), msg = w.querySelector('.bci-wdm'); btn.disabled = true; msg.textContent = '';
    fetch('https://hq.billyscouches.com/public/warehouse-dibs', { method: 'POST', body: JSON.stringify({ id: w.getAttribute('data-wd'), phone: inp.value }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.ok) { w.querySelector('form').style.display = 'none'; msg.className = 'bci-wdm ok'; msg.textContent = 'You\u2019re on the list. Check your texts.'; }
        else { btn.disabled = false; msg.className = 'bci-wdm'; msg.textContent = (j && j.error) || 'Something went wrong. Text Billy at (314) 899-7503.'; }
      }).catch(function () { btn.disabled = false; msg.textContent = 'Something went wrong. Text Billy at (314) 899-7503.'; });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.bci-q')) { e.preventDefault(); gm.classList.add('open'); }
    else if (e.target === gm || (e.target.closest && e.target.closest('.bci-gmx'))) gm.classList.remove('open');
  });
  var sm = document.createElement('div');
  sm.className = 'bci-gm';
  sm.innerHTML = '<div class="bci-gmb" role="dialog" aria-label="7-Day Swap"><button type="button" class="bci-gmx" aria-label="Close">&times;</button>'
    + '<h3>7-Day Swap</h3><p class="sub">Doesn&rsquo;t fit or not loving it? Within 7 days of delivery or pickup, swap it for any couch we have, now or from our next drop.</p>'
    + '<div class="bci-sst"><span>1</span>Text us within 7 days with a few photos.</div>'
    + '<div class="bci-sst"><span>2</span>Pick a couch in stock or wait for the next drop.</div>'
    + '<div class="bci-sst"><span>3</span>We pick up the old one and drop off the new one in one trip.</div>'
    + '<div class="bci-sfee"><div><b>$99</b>Restocking fee</div><div><b>$199</b>Swap delivery</div></div>'
    + '<p class="bci-gmf">Your credit is the couch price you paid. Pricier couch? Pay the difference + tax. Cheaper? The rest stays as credit for 30 days. No cash refunds. Couch must come back in the condition we delivered it. <a href="/policy">Full policy</a></p></div>';
  document.body.appendChild(sm);
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.bci-sw')) { e.preventDefault(); sm.classList.add('open'); }
    else if (e.target === sm || (e.target.closest && e.target.closest('.bci-gmx'))) sm.classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { gm.classList.remove('open'); sm.classList.remove('open'); } });
  function tick() { Array.prototype.forEach.call(document.querySelectorAll('.bci-bf .cd'), function (el) {
    var t = Date.parse(el.getAttribute('data-end')) - Date.now(); if (!(t > 0)) { el.textContent = 'today'; return; }
    var d = Math.floor(t / 864e5), h = Math.floor(t / 36e5) % 24, m = Math.floor(t / 6e4) % 60, x = Math.floor(t / 1e3) % 60, p = function (v) { return (v < 10 ? '0' : '') + v; };
    el.textContent = (d ? d + 'd ' : '') + p(h) + ':' + p(m) + ':' + p(x); }); }
  setInterval(tick, 1000);

  // Couch type for the filter pills: chairs/recliners, sectionals (incl. modulars and anything with a chaise), everything else is a sofa (sofas, loveseats, sets, sleepers).
  function kind(c) { var t = String(c.title || '');
    if (/\b(chair|recliner)\b/i.test(t) && !/sofa|sectional|loveseat/i.test(t)) return 'chair';
    return /sectional|modular|chaise/i.test(t) ? 'sectional' : 'sofa'; }
  function chips(list) { var n = { sectional: 0, sofa: 0, chair: 0 }; list.forEach(function (c) { n[kind(c)]++; });
    var b = function (k, label, cnt) { return cnt ? '<button type="button" data-k="' + k + '"' + (k === 'all' ? ' class="on"' : '') + '>' + label + '<i>' + cnt + '</i></button>' : ''; };
    return '<div class="bci-chips">' + b('all', 'All', list.length) + b('sectional', 'Sectionals', n.sectional) + b('sofa', 'Sofas', n.sofa) + b('chair', 'Chairs', n.chair) + '</div>'; }
  function item(c, fee) {
    var per = Math.ceil(c.price * (1 + TAX) * (1 + FEE) / 4);
    var buy = ORDER_URL + '?couch=' + encodeURIComponent(c.title);   // the order app opens with this couch already picked
    var g = GRADE[c.grade];
    var photos = (c.photos || []).length ? c.photos : [];
    var details = '<p>Delivery Pricing<br>&bull; Delivery within 50 miles of Pacific, MO: ' + (fee === 0 ? '$0 during our New Year&rsquo;s Sale, through Sunday' : '$' + fee) + '<br>Further out? <a href="/contact">Contact Billy</a> for a quote.</p>'
      + '<p>Delivery pricing may increase for recliners, sleepers, or specialty deliveries.</p>'
      + (c.details.length ? '<p>' + c.details.map(esc).join('<br>') + '</p>' : '')
      + (g ? '<p>Condition: Grade ' + c.grade + ' &ndash; ' + g[0] + '</p>' : '');
    return '<article class="bci-item" data-type="' + kind(c) + '" id="couch-' + esc(c.id) + '">'
      + (photos.length ? '<div class="bci-gal" data-n="' + photos.length + '"><div class="bci-track">'
        + photos.map(function (u, i) { return '<img src="' + esc(img(u, 1500)) + '" srcset="' + esc(img(u, 750)) + ' 750w, ' + esc(img(u, 1500)) + ' 1500w" sizes="(max-width:767px) 100vw, 820px" alt="' + esc(c.title) + (i ? ' photo ' + (i + 1) : '') + '"' + (i ? ' loading="lazy"' : '') + '>'; }).join('')
        + '</div>' + (photos.length > 1 ? '<button class="bci-arr l" aria-label="Previous photo">&#8249;</button><button class="bci-arr r" aria-label="Next photo">&#8250;</button><div class="bci-dots">' + photos.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' : '')
        + '</div>' : '')
      + '<div class="bci-body"><div class="bci-left">'
      + (c.stored ? '<span class="bci-pill st"><i></i>In our back warehouse &middot; online purchase only</span><div class="bci-whn">We&rsquo;re still processing this one, so it isn&rsquo;t available to see in person yet. Online purchase only for now.</div>' : '<span class="bci-pill"><i></i>In our showroom &middot; come sit on it</span>')
      + '<h2 class="bci-title">' + esc(c.title) + '</h2>'
      + '<div class="bci-price">' + money(c.price) + (c.was ? '<s>' + money(c.was) + '</s>' : c.retail > c.price ? '<s>' + money(c.retail) + '</s>' : '') + '</div>'
      + (c.was && c.retail > c.price ? '<div class="bci-rt">Retail ' + money(c.retail) + ' &middot; You save ' + money(c.retail - c.price) + '</div>' : '')
      + '<div class="bci-pts">' + (g ? '<div class="bci-pt"><span class="dot" style="background:' + g[2] + '"></span>Grade ' + c.grade + ' &middot; ' + g[0] + ' <button type="button" class="bci-q">what&rsquo;s this?</button></div>' : '') + '<div class="bci-del"></div></div>'
      + (c.was ? '<div class="bci-bf"><span class="off">$' + c.saleOff + ' OFF</span><span class="nm">' + esc(c.saleName || 'BLACK FRIDAY') + '<small>Ends in <span class="cd" data-end="' + esc(c.saleEnds || '') + '"></span></small></span></div>' : '')
      + '</div><div class="bci-accw"><div class="bci-acc"><details><summary>Details</summary><div class="in">' + details + '</div></details>'
      + '<details><summary>Imperfections</summary><div class="in">' + (c.imperfections.length ? (c.imperfections.length > 1 ? '<ul>' + c.imperfections.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(c.imperfections[0]) + '</p>') : '<p>None</p>') + '</div></details>'
      + '<details><summary>Dimensions</summary><div class="in"><p>' + (esc(c.dimensions) || 'Ask Billy for exact measurements.') + '</p><a class="bci-fitl" href="' + FIT_URL + '?couch=' + encodeURIComponent(c.id) + '">Will it fit your room? See it to scale &rarr;</a></div></details></div>'
      + '</div><div class="bci-right">'
      + '<a class="bci-btn bci-buy" href="' + esc(buy) + '">Buy Now</a>'
      + '<a class="bci-btn bci-show" href="' + SHOWING_URL + '">Schedule a Showing</a>'
      + '<div class="bci-ways"><div class="bci-wh">WAYS TO PAY</div>'
      + '<div class="bci-wr"><b>Pay in 4</b><span>4 payments of $' + per + ' with <b>Klarna</b>. <a href="' + esc(buy) + '">Pay with Klarna &rarr;</a><small>Incl. tax + 6% fee. Subject to approval.</small></span></div>'
      + '<div class="bci-wr"><b>No credit needed*</b><span>Lease-to-own. <a href="https://bk.snapfinance.com/origination?paramId=3w%2FEWVFzVGcQioSdKn1vuqdr2hNr3A1xiMt4CtG%2BqOUszvGSlDph262lEkK1hZ0tog9ZSjNG2GyQln5HQrzShOzYiaK%2FnFnEZXfXtyBXVEw%3D" target="_blank" rel="noopener noreferrer">Apply with Snap &rarr;</a><small>*Lease-to-own with Snap, not a loan. Not all applicants approved.</small></span></div></div>'
      + '</div></div></article>';
  }

  // Product pop-up: photo, price with savings, quick-fact chips, a cream Details card, ways to pay, and (on phones) Buy / See it buttons pinned to the bottom.
  function dimTiles(dim) { var m = String(dim || '').match(/(\d+(?:\.\d+)?)\s*(?:in\.?|")?\s*[x\u00d7]\s*(\d+(?:\.\d+)?)\s*(?:in\.?|")?\s*[x\u00d7]\s*(\d+(?:\.\d+)?)/i);
    if (!m) return ''; var v = [+m[1], +m[2], +m[3]].sort(function (a, b) { return b - a; }), f = function (x) { return Math.round(x) + '&quot;'; };
    return '<div class="bci-cdt"><div><b>' + f(v[0]) + '</b><span>wide</span></div><div><b>' + f(v[1]) + '</b><span>deep</span></div><div><b>' + f(v[2]) + '</b><span>tall</span></div></div>'; }
  // "Complete the set": couches that match each other (same leather/collection). Shown only while both are for sale.
  var PAIRS = {};  // Keira set retired 1/1/2027 (loveseat sold, recliners sold separately)
  function setCard(c) {
    var p = PAIRS[c.id], o = p && LIST.filter(function (x) { return String(x.id) === p.id; })[0]; if (!o) return '';
    var ow = o.was || (o.retail > o.price ? o.retail : 0), ph = (o.photos || [])[0];
    var one = ORDER_URL + '?couch=' + encodeURIComponent(c.title), two = one + '&couch=' + encodeURIComponent(o.title);
    return '<div class="bci-set" data-one="' + esc(one) + '" data-two="' + esc(two) + '" data-p1="' + c.price + '" data-p2="' + o.price + '">'
      + '<div class="bci-sett"><div class="k">Complete the set</div><span>Matches perfectly</span></div>'
      + '<div class="bci-seti">' + (ph ? '<img src="' + esc(ph) + '" alt="' + esc(o.title) + '" loading="lazy">' : '') + '<div><h3>' + esc(o.title) + '</h3><p>' + esc(p.line) + '</p>'
      + '<div class="bci-setp"><b>' + money(o.price) + '</b>' + (ow > o.price ? '<s>' + money(ow) + '</s>' : '') + '<button type="button" class="bci-setv" data-open="' + esc(o.id) + '">See photos &rarr;</button></div></div></div>'
      + '<label class="bci-setg"><span>' + esc(p.add) + ' <em>+' + money(o.price) + '</em></span><input type="checkbox"><i></i></label>'
      + '<div class="bci-sets"><span>' + esc(p.both) + '</span><b>' + money(c.price + o.price) + '</b><a class="bci-btn bci-buy" href="' + esc(two) + '">Buy the set</a></div></div>';
  }
  function setToggle(box, on) {
    var s = box.querySelector('.bci-set'); if (!s) return; s.classList.toggle('on', on);
    Array.prototype.forEach.call(box.querySelectorAll('.bci-bar .b1, .bci-right .bci-buy'), function (a) { a.href = on ? s.getAttribute('data-two') : s.getAttribute('data-one'); if (a.classList.contains('b1')) a.textContent = on ? 'Buy the set' : 'Buy now'; });
  }
  function full(c, fee) {
    var base = item(c, fee), g0 = base.indexOf('<div class="bci-gal"'), g1 = base.indexOf('<div class="bci-body">'), r0 = base.indexOf('<div class="bci-right">');
    var gal = g0 > -1 && g1 > g0 ? base.slice(g0, g1) : '', n = (c.photos || []).length;
    if (gal && n > 1) gal = gal.replace('<div class="bci-track">', '<span class="bci-cnt">1 / ' + n + '</span><div class="bci-track">');
    if (gal && c.avail > 1) gal = gal.replace('<div class="bci-track">', '<span class="bci-atag l">' + c.avail + ' available</span><div class="bci-track">');
    var right = base.slice(r0, base.lastIndexOf('</div></div></article>') + 6);
    var buy = ORDER_URL + '?couch=' + encodeURIComponent(c.title), g = GRADE[c.grade], was = c.was || (c.retail > c.price ? c.retail : 0);
    var flaws = (c.imperfections || []).filter(function (x) { return x && !/^none$/i.test(x); });
    var rows = [];
    if (g) rows.push(['Condition', 'Grade ' + esc(c.grade) + ' &middot; ' + esc(g[0]) + ' <button type="button" class="bci-q">what&rsquo;s this?</button>']);
    rows.push(['Flaws', flaws.length ? flaws.map(esc).join('<br>') : 'None noted']);
    if ((c.details || []).length) rows.push(['Features', c.details.map(esc).join('<br>')]);
    rows.push(['Size', (esc(c.dimensions) || 'Ask Billy for exact measurements') + '<br><a href="' + FIT_URL + '?couch=' + encodeURIComponent(c.id) + '">Will it fit your room? &rarr;</a>']);
    rows.push(['Delivery', (fee === 0 ? '<b>$0 until Sunday</b> &middot; New Year&rsquo;s Sale. Within 50 miles of Pacific, MO.' : '$' + fee + ' within 50 miles of Pacific, MO.') + ' Further out? <a href="/contact">Ask Billy</a>']);
    return '<article class="bci-item bci-full" data-cid="' + esc(c.id) + '">' + gal + '<div class="bci-body"><div class="bci-left">'
      + (c.stored ? '<span class="bci-pill st"><i></i>In our back warehouse &middot; online purchase only</span><div class="bci-whn">We&rsquo;re still processing this one, so it isn&rsquo;t available to see in person yet. Online purchase only for now.</div><div class="bci-wd" data-wd="' + esc(c.id) + '"><b>Want first dibs on this one?</b><p>Leave your number and Billy will text you the moment it&rsquo;s ready to see.</p><form><input type="tel" inputmode="tel" autocomplete="tel" placeholder="Your cell number" required><button type="submit">Get first dibs</button></form><div class="bci-wdm"></div></div>' : '<span class="bci-pill"><i></i>In our showroom &middot; come sit on it</span>')
      + '<h2 class="bci-title">' + esc(c.title) + '</h2>'
      + '<div class="bci-fp"><b>' + money(c.price) + '</b>' + (was > c.price ? '<s>' + money(was) + '</s><span class="bci-save">Save ' + money(was - c.price) + '</span>' : '') + '</div>'
      + (c.was ? '<div class="bci-bf"><span class="off">$' + c.saleOff + ' OFF</span><span class="nm">' + esc(c.saleName || 'SALE') + '<small>Ends in <span class="cd" data-end="' + esc(c.saleEnds || '') + '"></span></small></span></div>' : '')
      + '<div class="bci-fch">' + (g ? '<span>Grade ' + esc(c.grade) + ' &middot; ' + esc(g[0]) + '</span>' : '') + '<span class="bci-del"></span></div>'
      + (fee === 0 ? '<div class="bci-nyd"><div class="in"><span class="k">NEW YEAR&rsquo;S SALE</span><b>Free delivery on this couch</b><span class="pr"><s>$199</s> $0 within 50 miles &middot; order by Sunday at midnight</span></div></div>' : '')
      + '<div class="bci-cd"><div class="bci-cdh">Details</div>' + dimTiles(c.dimensions) + rows.map(function (r) { return '<div class="bci-cdr"><span>' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join('') + '</div>'
      + '</div>' + right + '</div>'
      + (c.video ? '<div class="bci-fv"><div class="bci-fvt"><div class="k">Filmed in our showroom</div><h3>' + esc(c.video.h) + '</h3><p>Real footage from our Pacific showroom, not a stock video.</p><ul>'
        + (c.video.pts || []).map(function (p) { return '<li><b>&#10003;</b>' + esc(p) + '</li>'; }).join('') + '<li><b>&#10003;</b>Come try it in person before you buy</li></ul></div>'
        + '<div class="bci-fvf"><video src="' + esc(c.video.src) + '" poster="' + esc(c.video.poster) + '" muted loop playsinline controls preload="metadata"></video></div></div>' : '')
      + setCard(c)
      + '<div class="bci-bar">' + (c.stored ? '' : '<a class="b2" href="' + SHOWING_URL + '">See it in person</a>') + '<a class="b1" href="' + esc(buy) + '">Buy now</a></div></article>';
  }

  function card(c, fee) {
    var full = item(c, fee), g0 = full.indexOf('<div class="bci-gal"'), g1 = full.indexOf('<div class="bci-body">');
    var gal = g0 > -1 && g1 > g0 ? full.slice(g0, g1) : '';
    if (gal && c.was) gal = gal.replace('<div class="bci-track">', '<span class="bci-tag">$' + c.saleOff + ' OFF</span><div class="bci-track">');
    if (gal && c.stored) gal = gal.replace('<div class="bci-track">', '<span class="bci-wtag">In warehouse</span><div class="bci-track">');
    if (gal && c.avail > 1) gal = gal.replace('<div class="bci-track">', '<span class="bci-atag">' + c.avail + ' available</span><div class="bci-track">');
    return '<article class="bci-item bci-card" data-type="' + kind(c) + '" id="couch-' + esc(c.id) + '" data-id="' + esc(c.id) + '">' + gal
      + '<h2 class="bci-ct">' + esc(c.title) + '</h2><div class="bci-cp">' + money(c.price) + (c.was ? '<s>' + money(c.was) + '</s>' : c.retail > c.price ? '<s>' + money(c.retail) + '</s>' : '') + '</div></article>';
  }
  var mod = document.createElement('div'); mod.className = 'bci-mod';
  mod.innerHTML = '<div class="bci-modb" role="dialog" aria-modal="true"><button type="button" class="bci-modx" aria-label="Close">&times;</button><div class="bci-modc"></div></div>';
  document.body.appendChild(mod);
  var LIST = [], DFEE = 150, DEL = '';
  function openCouch(id) {
    var c = LIST.filter(function (x) { return String(x.id) === String(id); })[0]; if (!c) return;
    var box = mod.querySelector('.bci-modc'); box.innerHTML = full(c, DFEE); var nyd = box.querySelector('.bci-nyd'); if (nyd && window.bcFireworks) window.bcFireworks(nyd); mod.querySelector('.bci-modb').classList.add('full');
    Array.prototype.forEach.call(box.querySelectorAll('.bci-gal'), slider); tick();
    if (DEL) Array.prototype.forEach.call(box.querySelectorAll('.bci-del'), function (el) { el.innerHTML = DEL; el.style.display = 'flex'; });
    mod.classList.add('open'); mod.scrollTop = 0; document.documentElement.classList.add('bci-lock');
    try { history.replaceState(null, '', '#couch-' + c.id); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('bc:couch', { detail: { id: c.id, name: c.title } })); } catch (e) {}
  }
  function closeCouch() { mod.classList.remove('open'); document.documentElement.classList.remove('bci-lock'); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  mod.addEventListener('click', function (e) { if (e.target === mod || (e.target.closest && e.target.closest('.bci-modx'))) closeCouch(); });
  mod.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('.bci-setg')) setToggle(mod.querySelector('.bci-modc'), e.target.checked); });
  // "See photos" on the Complete the set card: a photo pop-up over the listing (swipe through, price, close), never leaves the page.
  var spop = document.createElement('div'); spop.className = 'bci-spop'; document.body.appendChild(spop);
  function setPhotos(id) {
    var o = LIST.filter(function (x) { return String(x.id) === String(id); })[0]; if (!o) return;
    var ph = o.photos || [], ow = o.was || (o.retail > o.price ? o.retail : 0);
    spop.innerHTML = '<div class="bci-spb" role="dialog" aria-modal="true"><button type="button" class="bci-spx" aria-label="Close">&times;</button>'
      + '<div class="bci-spk">Complete the set</div><div class="bci-sps">' + ph.map(function (u) { return '<img src="' + esc(u) + '" alt="' + esc(o.title) + '">'; }).join('') + '</div>'
      + (ph.length > 1 ? '<div class="bci-spn">Swipe for more &middot; ' + ph.length + ' photos</div>' : '')
      + '<div class="bci-spt"><b>' + esc(o.title) + '</b><span>' + money(o.price) + (ow > o.price ? ' <s>' + money(ow) + '</s>' : '') + '</span></div></div>';
    spop.classList.add('open');
  }
  spop.addEventListener('click', function (e) { if (e.target === spop || (e.target.closest && e.target.closest('.bci-spx'))) spop.classList.remove('open'); });
  mod.addEventListener('click', function (e) { var v = e.target.closest && e.target.closest('.bci-setv'); if (v) { e.preventDefault(); setPhotos(v.getAttribute('data-open')); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mod.classList.contains('open')) closeCouch(); });
  root.addEventListener('click', function (e) { var cd = e.target.closest && e.target.closest('.bci-card'); if (!cd || e.target.closest('.bci-arr')) return; openCouch(cd.getAttribute('data-id')); });

  function slider(gal) {
    var n = +gal.getAttribute('data-n'); if (n < 2) return;
    var tr = gal.querySelector('.bci-track'), dots = gal.querySelectorAll('.bci-dots i'), i = 0, x0 = null;
    function go(k) { i = (k + n) % n; tr.style.transform = 'translateX(' + (-100 * i) + '%)'; for (var d = 0; d < dots.length; d++) dots[d].className = d === i ? 'on' : ''; var cn = gal.querySelector('.bci-cnt'); if (cn) cn.textContent = (i + 1) + ' / ' + n; }
    gal.querySelector('.l').onclick = function () { go(i - 1); };
    gal.querySelector('.r').onclick = function () { go(i + 1); };
    gal.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    gal.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  root.innerHTML = '<div class="bci-empty">Loading couches&hellip;</div>';
  // Like New / Brand New switch. Brand New is the HQ brand-new page in a frame, loaded quietly in the background
  // so tapping the switch only swaps which section is showing (no reload, no wait).
  var BN_SRC = 'https://hq.billyscouches.com/brand-new?embed=1';
  var segCss = document.createElement('style');
  segCss.textContent = '.bci-seg{display:flex;justify-content:center;margin:4px 0 26px}.bci-seg div{display:inline-flex;background:#efe9e2;border-radius:999px;padding:5px;gap:4px;box-shadow:inset 0 1px 2px rgba(0,0,0,.06)}'
    + '.bci-seg button{border:0;background:transparent;border-radius:999px;padding:11px 28px;font:inherit;font-weight:700;font-size:16px;line-height:1.15;color:#6b5d54;cursor:pointer;transition:background .15s,color .15s;-webkit-tap-highlight-color:transparent}'
    + '.bci-seg button small{display:block;font-size:11.5px;font-weight:600;opacity:.75;margin-top:2px}'
    + '.bci-seg button.on{background:#1f1a17;color:#fff;box-shadow:0 4px 12px rgba(31,26,23,.25)}'
    + '.bci-seg button{position:relative}.bci-seg .bci-nw{position:absolute;top:-9px;right:6px;background:#2e7d4f;color:#fff;font-size:10px;font-weight:800;letter-spacing:.06em;padding:3px 8px;border-radius:999px;box-shadow:0 2px 6px rgba(46,125,79,.35);animation:bciPl 1.8s infinite}@keyframes bciPl{70%{box-shadow:0 0 0 7px rgba(46,125,79,0)}100%{box-shadow:0 0 0 0 rgba(46,125,79,0)}}'
    + '@media(max-width:600px){.bci-seg button{padding:9px 12px;font-size:14px}.bci-seg button small{font-size:10px}.bci-seg .bci-nw{right:2px;font-size:9px;padding:2px 6px}}'
    + '.bci-pane{animation:bciIn .18s ease-out}@keyframes bciIn{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){.bci-pane{animation:none}}'
    + '#bc-new iframe{display:block;width:100%;border:0;min-height:900px}'
    + '#bc-new{--red:#a74d4a;--ink:#1f1a17;--mut:#6b5d54;--cream:#efe9e2;--line:#e7ded4;color:var(--ink);max-width:1180px;margin:0 auto;padding:0 0 40px}#bc-new *{box-sizing:border-box}'
    + '.bci-bnh{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--red);font-weight:800;margin:6px 0 14px}.bci-bns+.bci-bns{margin-top:36px}'
    + '.bci-csw{display:flex;align-items:center;gap:7px;margin:6px 0 2px}.bci-csw button{width:20px;height:20px;border-radius:50%;border:1px solid rgba(0,0,0,.18);padding:0;cursor:pointer;box-shadow:0 0 0 2px #fff inset}.bci-csw button.on{outline:2px solid #241a15;outline-offset:2px}.bci-csw span{font-size:12.5px;color:#6b6259;margin-left:3px}'
    + '.bci-cd{background:#f7f2ec;color:#241a15;border:1px solid #ece3d8;border-radius:16px;padding:16px;margin-top:18px;max-width:460px}.bci-cdh{font-size:11.5px;letter-spacing:.16em;text-transform:uppercase;color:#a8463a;font-weight:700;margin-bottom:12px}'
    + '.bci-cdt{display:grid;grid-template-columns:repeat(auto-fit,minmax(64px,1fr));gap:6px;margin-bottom:6px}.bci-cdt div{background:#fff;border:1px solid #ece3d8;border-radius:10px;padding:10px 4px;text-align:center}.bci-cdt b{display:block;font-size:19px;font-weight:800;color:#241a15}.bci-cdt span{font-size:11px;color:#8a7d70}'
    + '.bci-cdr{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid #e6ddd2;font-size:14px;line-height:1.45}.bci-cdr span:first-child{color:#8a7d70;flex:none}.bci-cdr span:last-child{text-align:right}.bci-cdr i{font-style:normal;color:#9a8f86}.bci-cdr a{color:#a8463a}'
    + '.bci-ntag{position:absolute;left:6px;bottom:6px;z-index:2;color:#fff;font-weight:800;font-size:10.5px;letter-spacing:.03em;border-radius:6px;padding:4px 7px}.bci-ntag.in{background:#2e7d4f}.bci-ntag.eta{background:#c0392b}.bci-ntag.cs{background:#1f1a17}.bci-ntag.out{background:#8a7f78}'
    + '.bci-csub{font-size:12.5px;color:var(--mut);margin-top:3px}.bci-pill.cs i{background:#f2c230}.bci-csb{color:var(--mut);font-size:15px;line-height:1.5;margin:6px 0 14px}'
    + '.bci-csf{background:#faf6f0;border:1px solid var(--line);border-radius:14px;padding:18px}.bci-csf h3{margin:0 0 4px;font-size:19px}.bci-csf p{margin:0 0 12px;color:var(--mut);font-size:13.5px;line-height:1.45}'
    + '.bci-csf input,.bci-csf select{display:block;width:100%;box-sizing:border-box;border:1px solid #ddd2c6;border-radius:9px;padding:12px;font:inherit;font-size:16px;margin:0 0 9px;background:#fff;color:var(--ink)}'
    + '.bci-csf button{width:100%;border:0;cursor:pointer;background:var(--red);color:#fff;font:inherit;font-weight:700;font-size:16px;border-radius:300px;min-height:54px}.bci-csf button[disabled]{opacity:.6}'
    + '.bci-csf .msg{font-size:13.5px;margin-top:8px;color:var(--red)}.bci-csok{font-size:15px;line-height:1.5}.bci-csok b{display:block;font-size:19px;margin-bottom:4px}'
    + '.bci-csi{text-align:center;margin:0 0 20px}.bci-csi h2{font-size:26px;margin:0 0 6px}.bci-csi p{margin:0;color:var(--mut);font-size:15px}.bci-how{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0 6px}.bci-how div{background:#f7f2ec;border:1px solid #ece3d8;border-radius:12px;padding:10px 14px;font-size:13px;color:var(--mut);max-width:310px;text-align:left}.bci-how b{color:var(--ink);display:block;font-size:14px;margin-bottom:2px}'
    + '.bci-cbt{display:grid;gap:7px;margin-top:10px}.bci-cbt button{border-radius:999px;padding:11px 8px;font:inherit;font-weight:800;font-size:14px;cursor:pointer}.bci-cbt .r{background:var(--red);color:#fff;border:0}.bci-cbt .d{background:#fff;color:var(--ink);border:1.5px solid var(--ink)}.bci-wait{font-size:12.5px;color:var(--red);font-weight:700;margin-top:4px}'
    + '.bci-ctg{display:flex;background:#efe9e2;border-radius:999px;padding:4px;margin:0 0 12px}.bci-ctg button{flex:1;border:0;background:none;border-radius:999px;padding:9px 6px;font:inherit;font-weight:700;font-size:14px;color:var(--mut);cursor:pointer}.bci-ctg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.1)}'
    + '.bci-csf label.ag{display:flex;gap:9px;align-items:flex-start;font-size:13px;color:var(--mut);line-height:1.4;margin:4px 0 12px;cursor:pointer}.bci-csf label.ag input{display:inline-block;width:18px;height:18px;margin:2px 0 0;padding:0;flex:none}.bci-csf .fine{font-size:12px;color:var(--mut);text-align:center;margin-top:8px}'
    + '.bci-wd{margin:10px 0 12px;border:1px solid #e3c9a8;background:#fff8ef;border-radius:14px;padding:14px 16px;color:#241a15}.bci-wd b{display:block;font-size:16px;margin-bottom:4px}.bci-wd p{margin:0 0 10px;font-size:13.5px;color:#6b5d55;line-height:1.45}.bci-wd form{display:flex;gap:8px;margin:0}.bci-wd input{flex:1;min-width:0;padding:11px 12px;border:1px solid #d9cbbb;border-radius:10px;font-size:15px;background:#fff}.bci-wd button{background:#a8463a;color:#fff;border:0;border-radius:10px;padding:0 16px;font-weight:800;font-size:14px;white-space:nowrap;cursor:pointer}.bci-wd button:disabled{opacity:.6}.bci-wdm{font-size:13.5px;color:#a8463a;margin-top:6px}.bci-wdm:empty{display:none}.bci-wdm.ok{color:#2e7d4f;font-weight:700;margin-top:0}'
    + '.bci-set{margin:18px 0 8px;background:#fbf8f4;border:1px solid #ece3d8;border-radius:18px;overflow:hidden;color:#241a15}.bci-sett{display:flex;justify-content:space-between;align-items:center;padding:18px 22px 0}.bci-sett .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#a8463a}.bci-sett span{font-size:12.5px;font-weight:700;color:#2e7d4f}'
    + '.bci-seti{display:flex;gap:16px;align-items:center;padding:14px 22px 18px}.bci-seti img{width:150px;height:110px;object-fit:cover;border-radius:12px;flex:none}.bci-seti h3{margin:0 0 6px;font-size:18px;line-height:1.25}.bci-seti p{margin:0 0 8px;color:#6b5d55;font-size:14px;line-height:1.45}.bci-setp{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.bci-setp b{font-size:19px}.bci-setp s{color:#a8463a;font-size:14px}'
    + '.bci-spop{display:none;position:fixed;inset:0;z-index:2147483600;background:rgba(20,14,10,.72);align-items:center;justify-content:center;padding:18px}.bci-spop.open{display:flex}.bci-spb{position:relative;background:#fff;border-radius:18px;width:min(760px,100%);max-height:92vh;overflow:hidden;color:#241a15;box-shadow:0 20px 60px rgba(0,0,0,.35)}'
    + '.bci-spx{position:absolute;top:10px;right:10px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.92);font-size:24px;line-height:1;cursor:pointer;color:#241a15}.bci-spk{position:absolute;top:14px;left:14px;z-index:2;background:#241a15;color:#fff;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:6px 11px}'
    + '.bci-sps{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;background:#f3ede6}.bci-sps img{flex:0 0 100%;width:100%;max-height:62vh;object-fit:cover;scroll-snap-align:center}.bci-spn{text-align:center;font-size:12.5px;color:#6b5d55;padding:8px 0 0}'
    + '.bci-spt{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:12px 18px 18px}.bci-spt b{font-size:16px;line-height:1.3}.bci-spt span{font-size:19px;font-weight:800;white-space:nowrap}.bci-spt s{color:#a8463a;font-size:14px;font-weight:400}'
    + '.bci-setv{background:none;border:0;padding:0;margin-left:6px;color:#a8463a;font-weight:700;font-size:13.5px;cursor:pointer;text-decoration:underline}'
    + '.bci-setg{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#fff;border-top:1px solid #ece3d8;padding:15px 22px;cursor:pointer;font-weight:700;font-size:15px;margin:0}.bci-setg em{font-style:normal;font-weight:500;color:#6b5d55}.bci-setg input{position:absolute;opacity:0;pointer-events:none}.bci-setg i{flex:none;width:48px;height:28px;border-radius:999px;background:#d8cfc4;position:relative;transition:background .2s}.bci-setg i:after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}.bci-set.on .bci-setg i{background:#2e7d4f}.bci-set.on .bci-setg i:after{left:23px}'
    + '.bci-sets{display:none;align-items:center;gap:14px;flex-wrap:wrap;background:#fff;border-top:1px solid #ece3d8;padding:14px 22px 18px}.bci-set.on .bci-sets{display:flex}.bci-sets span{font-weight:700;flex:1}.bci-sets b{font-size:20px}.bci-sets .bci-buy{flex:1 1 100%;text-align:center;margin:4px 0 0}'
    + '@media (max-width:820px){.bci-sett,.bci-seti,.bci-setg,.bci-sets{padding-left:16px;padding-right:16px}.bci-seti img{width:110px;height:82px}.bci-seti h3{font-size:16px}}'
    + '.bci-fv{margin:26px 0 8px;background:#fff;border:1px solid #ece3d8;border-radius:18px;padding:24px 26px;display:grid;grid-template-columns:1fr 1.35fr;gap:28px;align-items:center;color:#241a15}.bci-fv .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#a8463a;margin-bottom:8px}.bci-fv h3{margin:0 0 10px;font-size:24px;line-height:1.2}.bci-fv p{margin:0 0 14px;color:#6b5d55;line-height:1.55;font-size:15px}.bci-fv ul{margin:0;padding:0;list-style:none}.bci-fv li{padding:7px 0;border-top:1px solid #ece3d8;font-size:14.5px}.bci-fv li b{color:#2e7d4f;margin-right:8px}.bci-fvf{border-radius:16px;overflow:hidden;background:#000;aspect-ratio:16/9;box-shadow:0 14px 34px rgba(43,29,22,.18)}.bci-fvf video{display:block;width:100%;height:100%;object-fit:cover}@media (max-width:820px){.bci-fv{grid-template-columns:1fr;padding:18px 16px;gap:16px}.bci-fvf{order:-1}}'
    + '.bci-bnback{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:#fff;font:inherit;font-weight:700;font-size:15px;color:var(--ink);cursor:pointer;padding:11px 18px;border-radius:999px;margin:4px 0 16px;box-shadow:0 2px 8px rgba(31,26,23,.06)}.bci-bnback:hover{background:var(--cream)}';
  document.head.appendChild(segCss);
  var seg = document.createElement('div'); seg.className = 'bci-seg';
  seg.innerHTML = '<div role="tablist"><button type="button" role="tab" data-t="used" class="on">Like New<small>Up to 50% off retail</small></button><button type="button" role="tab" data-t="new"><span class="bci-nw">JUST LANDED</span>Brand New<small>In stock in Pacific</small></button></div>';
  root.parentNode.insertBefore(seg, root);
  var nw = document.createElement('div'); nw.id = 'bc-new'; nw.style.display = 'none';
  root.parentNode.insertBefore(nw, root.nextSibling);
  // Bottom of the page: First Dibs sign-up + first-come note (replaces the two old Squarespace sections, which are hidden here).
  (function () {
    var FD = 'https://script.google.com/macros/s/AKfycbx3xXIMqZiYgB5ijDi4MrkofyGbmOzeDATrKcE5kvhc_UC7UQOByUNrpCDChv_NOS46/exec';
    var hide = document.createElement('style');
    hide.textContent = 'section[data-section-id="6ad2604555b802453bf3c9b4"],section[data-section-id="697a9b9ce5eb0c259f1a44dd"]{display:none!important}'
      + '.bci-foot{max-width:760px;margin:10px auto 40px;padding:0 16px;font-family:inherit}'
      + '.bci-fd{background:#241a15;color:#fff;border-radius:22px;padding:34px 34px 30px}.bci-fd .k{font-size:12px;font-weight:800;letter-spacing:.14em;color:#e3a196;text-transform:uppercase}'
      + '.bci-fd h2{margin:10px 0 8px;font-size:30px;line-height:1.15;color:#fff}.bci-fd p{margin:0 0 20px;color:#d8cec4;line-height:1.55;font-size:15.5px}'
      + '.bci-fd form{display:flex;gap:10px}.bci-fd input[type=email]{flex:1;min-width:0;border:0;border-radius:999px;padding:15px 20px;font-size:16px;font-family:inherit}'
      + '.bci-fd button{border:0;border-radius:999px;background:#a74d4a;color:#fff;font-weight:800;font-size:15.5px;padding:15px 24px;cursor:pointer;font-family:inherit;white-space:nowrap}'
      + '.bci-fd .sm{margin-top:12px;font-size:12.5px;color:#a99a8e}.bci-fd .ms{margin-top:12px;font-size:15px;font-weight:700}'
      + '.bci-fc{background:#efe9e2;border:1px solid #e7ded4;border-radius:22px;padding:30px;color:#1f1a17}.bci-fc .k{font-size:12px;font-weight:800;letter-spacing:.14em;color:#a74d4a;text-transform:uppercase}'
      + '.bci-fc h3{margin:10px 0 14px;font-size:22px;color:#1f1a17}.bci-fc ul{margin:0;padding:0;list-style:none}.bci-fc li{display:flex;gap:10px;padding:9px 0;border-top:1px solid #e0d5c9;font-size:14.5px;line-height:1.45;color:#4a3f38}.bci-fc li b{color:#a74d4a}'
      + '.bci-fd .fcs{margin-top:22px;padding-top:18px;border-top:1px solid rgba(255,255,255,.14);font-size:14px;line-height:1.55;color:#cbbfb4}.bci-fd .fcs b{color:#fff}'
      + '@media(max-width:820px){.bci-fd{padding:26px 20px}.bci-fd h2{font-size:26px}.bci-fd form{flex-direction:column}.bci-fc{padding:24px 20px}}';
    document.head.appendChild(hide);
    var ft = document.createElement('div'); ft.className = 'bci-foot';
    ft.innerHTML = '<div class="bci-fd"><div class="k">The First Dibs list</div><h2>Didn&rsquo;t see the one?</h2><p>New sectionals land every week and the best ones sell in days. Join the list and we&rsquo;ll send you the next load before it goes on this page.</p>'
      + '<form novalidate><input type="email" name="email" placeholder="your@email.com" autocomplete="email" required><input type="text" name="bc_hp_fld" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><button type="submit">Get First Dibs</button></form>'
      + '<div class="ms" role="status"></div><div class="sm">A few emails a month. Unsubscribe anytime.</div>'
      + '<div class="fcs"><b>First come, first served.</b> Couches go to whoever pays first. Full payment reserves it under your name. Want to see it first? Book a showing or walk in Sat &amp; Sun 11&ndash;3.</div></div>';
    nw.parentNode.insertBefore(ft, nw.nextSibling);
    var f = ft.querySelector('form'), ms = ft.querySelector('.ms'), t0 = Date.now();
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var em = f.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { ms.style.color = '#e08a80'; ms.textContent = 'Enter a valid email.'; return; }
      var b = f.querySelector('button'); b.disabled = true; b.textContent = 'Joining...';
      fetch(FD, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ email: em, page: location.pathname + ' (bottom of inventory)', website: f.bc_hp_fld.value || '', t: String(Date.now() - t0) }) })
        .then(function () { f.style.display = 'none'; ms.style.color = '#9fd8b0'; ms.textContent = 'You’re on the list. You’ll see the next load first.'; })
        .catch(function () { b.disabled = false; b.textContent = 'Get First Dibs'; ms.style.color = '#e08a80'; ms.textContent = 'Something went wrong. Try again.'; });
    });
  })();
  var frame = null;
  // Jump straight there (Squarespace turns on smooth scrolling, which looks like the page sliding up).
  function jump(y) { y = Math.max(0, y); try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } }
  // Brand New: the same grid as Like New. In-stock sectionals open the full brand-new page (photos, ottoman, reserve/buy);
  // coming-soon models open a pop-up with a "Text me when it arrives" form, and sign-ups count per model in HQ.
  var HQ = 'https://hq.billyscouches.com', BNL = null, CSL = [], MODE = 'new', CSDEP = 100;
  var nwg = document.createElement('div'); nw.appendChild(nwg);
  var nwf = document.createElement('div'); nwf.style.display = 'none'; nwf.innerHTML = '<button type="button" class="bci-bnback">&larr; All brand-new sectionals</button>'; nw.appendChild(nwf);
  function bnGal(photos, title, tag) {
    return '<div class="bci-gal" data-n="' + photos.length + '">' + tag + '<div class="bci-track">'
      + photos.map(function (u, i) { return '<img' + (/\/bn-cut\//.test(u) ? ' class="cut"' : '') + ' src="' + esc(u) + '" alt="' + esc(title) + (i ? ' photo ' + (i + 1) : '') + '"' + (i ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>'
      + (photos.length > 1 ? '<button class="bci-arr l" aria-label="Previous photo">&#8249;</button><button class="bci-arr r" aria-label="Next photo">&#8250;</button><div class="bci-dots">' + photos.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' : '') + '</div>';
  }
  function csPh(p, c) { var k = '-' + String(c || '').toLowerCase(); var f = p.photos.filter(function (u) { return u.toLowerCase().indexOf(k) > -1; }); return f.length ? f : p.photos; }
  function csCol(p, c) { var o = p.colors.filter(function (x) { return x !== c; }); return esc(c) + (o.length ? ' <i>&middot; also ' + esc(o.join(' or ')) + '</i>' : ''); }
  function csSw(p, c) { return '<div class="bci-csw">' + p.colors.map(function (x, i) { return '<button type="button" data-sw="' + esc(x) + '" aria-label="' + esc(x) + '" title="' + esc(x) + '"' + (x === c ? ' class="on"' : '') + ' style="background:' + esc((p.swatch || [])[i] || '#999') + '"></button>'; }).join('') + '<span>' + esc(c) + '</span></div>'; }
  function csPick(root, p, c) { var g = root.querySelector('.bci-gal'), tag = g.querySelector('.bci-ntag'); var w = document.createElement('div'); w.innerHTML = bnGal(csPh(p, c), p.name, tag ? tag.outerHTML : ''); var ng = w.firstChild; g.parentNode.replaceChild(ng, g); slider(ng);
    var sw = root.querySelector('.bci-csw'); if (sw) sw.outerHTML = csSw(p, c); root.setAttribute('data-c', c); var cc = root.querySelector('.bci-ccol'); if (cc) cc.innerHTML = csCol(p, c); var sel = root.querySelector('select[name=color]'); if (sel) sel.value = c; }
  function abs(u) { return /^https?:/.test(u) ? u : HQ + u; }
  function renderNew(bn, cs) {
    var inS = bn.map(function (p) { var out = p.left === 0 && !p.eta;
      return '<article class="bci-item bci-card" data-bn="' + esc(p.id) + '">' + bnGal((p.cut ? [p.cut] : []).concat(p.cover && p.cover.length ? p.cover : p.photos).map(abs), p.name, (p.eta ? '<span class="bci-ntag eta">EST. ARRIVAL ' + esc(String(p.eta).toUpperCase()) + '</span>' : '<span class="bci-ntag ' + (out ? 'out">SOLD OUT' : 'in">IN STOCK') + '</span>'))
        + '<h2 class="bci-ct">' + esc(p.name) + '</h2><div class="bci-cp">' + money(p.price) + '</div><div class="bci-csub">' + (p.eta ? 'Floor model in our showroom &middot; yours arrives brand new, est. ' + esc(p.eta) : 'Brand new &middot; in our showroom') + '</div></article>'; }).join('');
    var soon = cs.map(function (p) {
      return '<article class="bci-item bci-card" data-cs="' + esc(p.id) + '" data-c="' + esc(p.colors[0] || '') + '">' + bnGal(csPh(p, p.colors[0]), p.name, '<span class="bci-ntag cs">COMING SOON &middot; ' + esc(String(p.eta || '').replace(/^([A-Za-z]{3})[A-Za-z]*/, '$1').toUpperCase()) + '</span>')
        + '<h2 class="bci-ct">' + esc(p.name) + '</h2><div class="bci-cp">' + money(p.price) + '</div>' + (p.ott ? '<div class="bci-csub">+ ' + money(p.ott) + ' matching storage ottoman (optional)</div>' : '') + csSw(p, p.colors[0]) + (p.count >= 3 ? '<div class="bci-wait">' + p.count + ' people waiting' + (p.reserved ? ' &middot; ' + p.reserved + ' reserved' : '') + '</div>' : '')
        + '<div class="bci-cbt"><button type="button" class="r" data-act="res">Reserve for $' + CSDEP + '</button><button type="button" class="d" data-act="dib">Get first dibs</button></div></article>'; }).join('');
    // Brand New tab: in-stock couches first, then the coming-soon models underneath.
    nwg.innerHTML = '<div class="bci-top"><span><b>' + bn.length + '</b> brand-new sectionals in stock</span><span>Sales tax applicable.</span></div>'
        + (bn.length ? '<div class="bci-grid">' + inS + '</div>' : '<div class="bci-empty">Nothing in stock right now. See what&rsquo;s coming soon below.</div>')
        + (cs.length ? '<div id="bci-soon" class="bci-csi" style="margin-top:44px;padding-top:34px;border-top:1px solid #e6ded5"><h2>Coming soon to the showroom</h2><p>Brand-new sectionals on our next truckloads. The most-wanted ones get ordered first.</p>'
        + '<div class="bci-how"><div><b>Get first dibs, free</b>We text you the day it lands, before it&rsquo;s posted anywhere.</div><div><b>Reserve one, $' + CSDEP + '</b>Held for you off the first truck. Comes off your price, fully refundable until it arrives.</div></div></div>'
        + '<div class="bci-grid">' + soon + '</div>' : '');
    Array.prototype.forEach.call(nwg.querySelectorAll('.bci-gal'), slider);
  }
  function loadNew() {
    if (BNL) return; BNL = []; nwg.innerHTML = '<div class="bci-empty">Loading couches&hellip;</div>';
    var j = function (u) { return fetch(u, { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; }); };
    Promise.all([j(HQ + '/public/brand-new'), j(HQ + '/public/coming-soon')]).then(function (a) {
      BNL = (a[0] && a[0].products) || []; CSL = (a[1] && a[1].products) || []; if (a[1] && a[1].deposit) CSDEP = a[1].deposit;
      if (!BNL.length && !CSL.length) { BNL = null; nwg.innerHTML = '<div class="bci-empty">Couldn&rsquo;t load brand-new couches. Text Billy at (314) 899-7503.</div>'; return; }
      renderNew(BNL, CSL);
    });
  }
  function showFrame(id) {
    nwg.style.display = 'none'; nwf.style.display = '';
    if (!frame) { frame = document.createElement('iframe'); frame.title = 'Brand new sectionals'; frame.setAttribute('scrolling', 'no'); nwf.appendChild(frame); }
    frame.src = BN_SRC + '&p=' + encodeURIComponent(id);
    var y = seg.getBoundingClientRect().top + window.pageYOffset - 110; jump(y);
  }
  nwf.querySelector('.bci-bnback').addEventListener('click', function () { nwf.style.display = 'none'; nwg.style.display = ''; var y = seg.getBoundingClientRect().top + window.pageYOffset - 110; if (window.pageYOffset > y) jump(y); });
  function fmtPhone(v) { var d = v.replace(/\D/g, '').replace(/^1/, '').slice(0, 10); return d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d.length ? '(' + d : ''; }
  function openCS(id, c, act) {
    var p = CSL.filter(function (x) { return x.id === id; })[0]; if (!p) return; c = c || p.colors[0];
    var first = p.name.split(' ')[0], box = mod.querySelector('.bci-modc');
    mod.querySelector('.bci-modb').classList.remove('full');
    box.innerHTML = '<article class="bci-item" data-c="' + esc(c) + '">' + bnGal(csPh(p, c), p.name, '')
      + '<div class="bci-body"><div class="bci-left"><span class="bci-pill cs"><i></i>Coming soon &middot; arriving ' + esc(p.eta) + '</span>'
      + '<h2 class="bci-title">' + esc(p.name) + '</h2><div class="bci-price">' + money(p.price) + '</div>' + csSw(p, c) + (p.ott ? '<label class="ag" style="display:flex;gap:8px;align-items:center;margin:10px 0 4px;font-weight:700"><input type="checkbox" class="bci-ott"> Add the matching storage ottoman <span style="margin-left:auto">+' + money(p.ott) + '</span></label>' : '') + '<p class="bci-csb">Brand new. ' + esc(p.blurb) + '</p>'
      + '<div class="bci-accw"><div class="bci-cd"><div class="bci-cdh">Details</div>' + (p.stats && p.stats.length ? '<div class="bci-cdt">' + p.stats.map(function (t) { return '<div><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div>' : '')
      + p.specs.filter(function (r) { return !/^(Seats|Overall width|Overall size|Depth|Height)$/.test(r[0]); }).map(function (r) { var col = /^Colou?rs?$/.test(r[0]); return '<div class="bci-cdr"><span>' + (col ? 'Color' : esc(r[0])) + '</span><span' + (col ? ' class="bci-ccol">' + csCol(p, c) : '>' + esc(r[1])) + '</span></div>'; }).join('') + '</div></div>'
      + '</div><div class="bci-right"><div class="bci-ctg"><button type="button" data-m="res">Reserve, $' + CSDEP + '</button><button type="button" data-m="dib">First dibs, free</button></div>'
      + '<form class="bci-csf" data-f="res" novalidate><h3>Reserve the ' + esc(first) + '</h3><p>$' + CSDEP + ' holds one for you off the ' + esc(p.eta) + ' truck. It comes off your total when you buy. Change your mind before it arrives? Full refund.</p>'
      + '<input name="name" placeholder="Full name" autocomplete="name"><input name="phone" placeholder="Phone" inputmode="tel" autocomplete="tel"><input name="email" placeholder="Email (for your receipt)" inputmode="email" autocomplete="email">'
      + (p.colors.length > 1 ? '<select name="color">' + p.colors.map(function (x) { return '<option' + (x === c ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>' : '')
      + '<label class="ag"><input type="checkbox" name="agree"><span>I understand I&rsquo;m paying a $' + CSDEP + ' deposit to hold one ' + esc(first) + '. The rest (<span class="bci-rest">' + money(p.price - CSDEP) + '</span> plus sales tax, and delivery if I want it) is due when it arrives. Refundable until it arrives.</span></label>'
      + '<button type="submit">Pay $' + CSDEP + ' deposit</button><div class="fine">Secure checkout by Stripe</div><div class="msg"></div></form>'
      + '<form class="bci-csf" data-f="dib" novalidate><h3>Get first dibs</h3><p>We&rsquo;ll text you the day the ' + esc(first) + ' lands, before it hits the website. No payment, no obligation.</p>'
      + '<input name="name" placeholder="Name" autocomplete="name"><input name="phone" placeholder="Phone" inputmode="tel" autocomplete="tel">'
      + (p.colors.length > 1 ? '<select name="color"><option value="">Color (optional)</option>' + p.colors.map(function (x) { return '<option' + (x === c ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>' : '')
      + '<button type="submit">Text me when it arrives</button><div class="msg"></div></form></div></div></article>';
    Array.prototype.forEach.call(box.querySelectorAll('.bci-gal'), slider);
    function mode(m) { Array.prototype.forEach.call(box.querySelectorAll('.bci-ctg button'), function (b) { b.classList.toggle('on', b.getAttribute('data-m') === m); });
      Array.prototype.forEach.call(box.querySelectorAll('form[data-f]'), function (f) { f.style.display = f.getAttribute('data-f') === m ? '' : 'none'; }); }
    mode(act === 'dib' ? 'dib' : 'res');
    box.onclick = function (e) { var t = e.target.closest && e.target.closest('.bci-ctg button'); if (t) { mode(t.getAttribute('data-m')); return; }
      var b = e.target.closest && e.target.closest('.bci-csw button'); if (b) csPick(box.querySelector('.bci-item'), p, b.getAttribute('data-sw')); };
    Array.prototype.forEach.call(box.querySelectorAll('form[data-f]'), function (f) {
      if (f.color) f.color.addEventListener('change', function () { if (f.color.value) csPick(box.querySelector('.bci-item'), p, f.color.value); });
      f.phone.addEventListener('input', function () { f.phone.value = fmtPhone(f.phone.value); });
    });
    var fr = box.querySelector('form[data-f="res"]'), fd = box.querySelector('form[data-f="dib"]');
    var oc = box.querySelector('.bci-ott'); if (oc) oc.addEventListener('change', function () { var t = p.price + (oc.checked ? p.ott : 0); box.querySelector('.bci-price').textContent = money(t); var rs = box.querySelector('.bci-rest'); if (rs) rs.textContent = money(t - CSDEP); });
    fr.addEventListener('submit', function (e) {
      e.preventDefault(); var m = fr.querySelector('.msg'), bt = fr.querySelector('button'); m.textContent = '';
      if (fr.name.value.trim().length < 2) { m.textContent = 'Add your full name.'; return; }
      if (fr.phone.value.replace(/\D/g, '').length !== 10) { m.textContent = 'Add a 10-digit phone number.'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fr.email.value.trim())) { m.textContent = 'Add a valid email.'; return; }
      if (!fr.agree.checked) { m.textContent = 'Tick the box to show you understand how the deposit works.'; return; }
      bt.disabled = true; bt.textContent = 'Opening checkout...';
      fetch(HQ + '/public/coming-soon/reserve', { method: 'POST', body: JSON.stringify({ item: p.id, ott: !!(box.querySelector('.bci-ott') && box.querySelector('.bci-ott').checked), name: fr.name.value, phone: fr.phone.value, email: fr.email.value, color: fr.color ? fr.color.value : (box.querySelector('.bci-item').getAttribute('data-c') || ''), agree: true }) })
        .then(function (r) { return r.json(); }).then(function (r) {
          if (!r.ok || !r.url) { m.textContent = r.error || 'Something went wrong. Text Billy at (314) 899-7503.'; bt.disabled = false; bt.textContent = 'Pay $' + CSDEP + ' deposit'; return; }
          try { window.top.location.href = r.url; } catch (x) { location.href = r.url; }
        }).catch(function () { m.textContent = 'Something went wrong. Text Billy at (314) 899-7503.'; bt.disabled = false; bt.textContent = 'Pay $' + CSDEP + ' deposit'; });
    });
    fd.addEventListener('submit', function (e) {
      e.preventDefault(); var m = fd.querySelector('.msg'), bt = fd.querySelector('button'); m.textContent = '';
      if (fd.name.value.trim().length < 2) { m.textContent = 'Add your name.'; return; }
      if (fd.phone.value.replace(/\D/g, '').length !== 10) { m.textContent = 'Add a 10-digit phone number.'; return; }
      bt.disabled = true; bt.textContent = 'Saving...';
      fetch(HQ + '/public/coming-soon/dibs', { method: 'POST', body: JSON.stringify({ item: p.id, name: fd.name.value, phone: fd.phone.value, color: fd.color ? fd.color.value : '' }) })
        .then(function (r) { return r.json(); }).then(function (r) {
          if (!r.ok) { m.textContent = r.error || 'Something went wrong. Text Billy at (314) 899-7503.'; bt.disabled = false; bt.textContent = 'Text me when it arrives'; return; }
          fd.innerHTML = '<div class="bci-csok"><b>You&rsquo;re on the list.</b>We&rsquo;ll text you the day the ' + esc(first) + ' lands, before anyone else sees it.</div>';
        }).catch(function () { m.textContent = 'Something went wrong. Text Billy at (314) 899-7503.'; bt.disabled = false; bt.textContent = 'Text me when it arrives'; });
    });
    mod.classList.add('open'); mod.scrollTop = 0; document.documentElement.classList.add('bci-lock');
  }
  nw.addEventListener('click', function (e) {
    if (!e.target.closest || e.target.closest('.bci-arr')) return;
    var ch = e.target.closest('.bci-chips button[data-k]');
    if (ch) { var k = ch.getAttribute('data-k'); Array.prototype.forEach.call(nwg.querySelectorAll('.bci-chips button'), function (x) { x.classList.toggle('on', x === ch); });
      Array.prototype.forEach.call(nwg.querySelectorAll('.bci-bns'), function (el) { el.style.display = k === 'all' || el.getAttribute('data-s') === k ? '' : 'none'; }); return; }
    var c = e.target.closest('.bci-card'); if (!c || !nwg.contains(c)) return;
    var sw = e.target.closest('.bci-csw button');
    if (sw && c.getAttribute('data-cs')) { var cp = CSL.filter(function (x) { return x.id === c.getAttribute('data-cs'); })[0]; if (cp) csPick(c, cp, sw.getAttribute('data-sw')); return; }
    var ab = e.target.closest('[data-act]');
    if (c.getAttribute('data-bn')) showFrame(c.getAttribute('data-bn')); else if (c.getAttribute('data-cs')) openCS(c.getAttribute('data-cs'), c.getAttribute('data-c'), ab ? ab.getAttribute('data-act') : 'dib');
  });
  function sendView() { if (!frame || !frame.contentWindow) return; var r = frame.getBoundingClientRect(); try { frame.contentWindow.postMessage({ bnView: { y: Math.max(0, -r.top), h: window.innerHeight } }, '*'); } catch (e) {} }
  window.addEventListener('message', function (e) {
    if (!frame || e.source !== frame.contentWindow || !e.data) return;
    if (e.data.bnH) frame.style.height = e.data.bnH + 'px';
    if (e.data.bnAsk) sendView();
    if (e.data.bnTop) { var y = seg.getBoundingClientRect().top + window.pageYOffset - 110; if (window.pageYOffset > y) jump(y); }
  });
  var vq = 0; window.addEventListener('scroll', function () { if (vq || nw.style.display === 'none') return; vq = requestAnimationFrame(function () { vq = 0; sendView(); }); }, { passive: true });
  function show(tab) {
    var isNew = tab === 'new' || tab === 'cs'; if (isNew) { var ch = MODE !== tab; MODE = tab; if (BNL && BNL.length + CSL.length && ch) { nwf.style.display = 'none'; nwg.style.display = ''; renderNew(BNL, CSL); } loadNew(); }
    Array.prototype.forEach.call(seg.querySelectorAll('button'), function (b) { var on = b.getAttribute('data-t') === tab; b.className = on ? 'on' : ''; b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    var a = isNew ? nw : root, b = isNew ? root : nw;
    var bi = document.getElementById('bc-inventory'); if (bi) bi.classList.toggle('bci-isnew', isNew);   // the New Year's sale section under the grid hides on the Brand New tab
    b.style.display = 'none'; a.style.display = ''; a.classList.remove('bci-pane'); void a.offsetWidth; a.classList.add('bci-pane');
    var y = seg.getBoundingClientRect().top + window.pageYOffset - 110; if (window.pageYOffset > y) jump(y);
    if (isNew) sendView();
    try { history.replaceState(null, '', location.pathname + location.search + (tab === 'new' ? '#new' : '')); } catch (e) {}
  }
  seg.addEventListener('click', function (e) { var b = e.target.closest('button[data-t]'); if (b) show(b.getAttribute('data-t')); });
  if (location.hash === '#new') show('new'); else if (location.hash === '#soon') { show('new'); (function go(n){ var el = document.getElementById('bci-soon'); if (el) jump(el.getBoundingClientRect().top + window.pageYOffset - 110); else if (n < 40) setTimeout(function(){ go(n + 1); }, 250); })(0); }
  // Preload Brand New once the page has settled, so the first tap is instant.
  if (document.readyState === 'complete') setTimeout(loadNew, 1200); else window.addEventListener('load', function () { setTimeout(loadNew, 1200); });
  fetch(FEED, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    var list = (d && d.couches) || [], fee = d.deliveryFee != null ? d.deliveryFee : 199;
    list = list.filter(function (c) { return !c.stored; }).concat(list.filter(function (c) { return c.stored; }));   // warehouse couches last
    LIST = list; DFEE = fee;
    var upd = d.updated ? new Date(d.updated).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' }) : '';
    if (!list.length) { root.innerHTML = '<div class="bci-empty">Everything sold! New couches drop to the First Dibs list first. <a href="/firstdibs">Join First Dibs</a></div>'; return; }
    root.innerHTML = '<div class="bci-top"><span><b>' + list.length + '</b> couches available</span>' + (upd ? '<span>Last updated: ' + upd + '</span>' : '') + '<span>Sales tax applicable.</span></div>'
      + chips(list)
      + '<div class="bci-grid">' + list.map(function (c) { return card(c, fee); }).join('') + '</div>'
      // Will it fit? sits at the end now (people scroll the couches first); each couch's Dimensions also links to it.
      + '<a class="bci-fit" href="' + FIT_URL + '"><svg viewBox="0 0 58 42"><rect x="1.5" y="1.5" width="55" height="39" fill="#fff" stroke="#1f1a17" stroke-width="2"/><path d="M12 3 H46 V12 H20 V30 H12 Z" fill="#b48f74"/><path d="M3 8 H11 M47 8 H55" stroke="#2e7d4f" stroke-width="1.5" stroke-dasharray="2 1.5"/></svg>'
      + '<div><b>Will it fit? Find out free.</b><span>Draw your room and try any of these couches, to scale.</span></div><i>Try it &rarr;</i></a>';
    Array.prototype.forEach.call(root.querySelectorAll('.bci-gal'), slider); tick();
    var ch = root.querySelector('.bci-chips'); if (ch) ch.addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (!b) return;
      var k = b.getAttribute('data-k'), n = 0; Array.prototype.forEach.call(ch.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
      Array.prototype.forEach.call(root.querySelectorAll('.bci-item'), function (el) { var show = k === 'all' || el.getAttribute('data-type') === k; el.style.display = show ? '' : 'none'; if (show) n++; });
      var c0 = root.querySelector('.bci-top span'); if (c0) c0.innerHTML = '<b>' + n + '</b> ' + (k === 'all' ? 'couches' : k === 'chair' ? (n === 1 ? 'chair' : 'chairs') : (n === 1 ? k : k + 's')) + ' available'; });
    if (/^#couch-/.test(location.hash)) openCouch(location.hash.slice(7));   // links from other pages open that couch's pop-up
    fetch('https://order.billyscouches.com/api/delivery-status').then(function (r) { return r.json(); }).then(function (s) {
      if (!s || !s.nextDate) return;
      var when = s.daysOut === 0 ? 'today' : s.daysOut === 1 ? 'tomorrow' : s.dayName.slice(0, 3) + ', ' + s.dateLabel;
      DEL = '<span class="dot"></span>Delivered as soon as ' + when; Array.prototype.forEach.call(mod.querySelectorAll('.bci-del'), function (el) { el.innerHTML = DEL; el.style.display = 'flex'; });
    }).catch(function () {});
  }).catch(function () {
    root.innerHTML = '<div class="bci-empty">Couldn\'t load the inventory right now. Text Billy at <a href="sms:' + PHONE + '">(314) 899-7503</a> for what\'s available.</div>';
  });
})();
