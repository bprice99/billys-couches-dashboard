/* Billy's Couches hiring page. Squarespace code block: <div id="bc-hire"></div><script src="https://hq.billyscouches.com/public/hire.js" defer></script> */
(function () {
  var root = document.getElementById('bc-hire'); if (!root || root.getAttribute('data-ok')) return; root.setAttribute('data-ok', '1');
  var B = (window.BC_HIRE_BASE || 'https://hq.billyscouches.com') + '/public/hire/';
  var APPLY = (window.BC_HIRE_BASE || 'https://hq.billyscouches.com') + '/apply';
  var img = function (f) { return B + f + '.jpg'; };
  var css = document.createElement('style');
  css.textContent = ''
    + '#bc-hire{--red:#a8463a;--red2:#8f3a30;--ink:#241a15;--mut:#6b6259;--cream:#f7f2ec;--line:#ece3d8;color:var(--ink);font-family:inherit;line-height:1.5;-webkit-font-smoothing:antialiased}'
    + '#bc-hire *{box-sizing:border-box}#bc-hire img{display:block;max-width:100%}'
    + '#bc-hire .w{max-width:1160px;margin:0 auto;padding:0 20px}'
    + '#bc-hire .k{font-size:12px;letter-spacing:.18em;font-weight:800;text-transform:uppercase;color:var(--red)}'
    + '#bc-hire h1,#bc-hire h2,#bc-hire h3{margin:0;line-height:1.08;letter-spacing:-.02em;color:inherit}'
    + '#bc-hire h2{font-size:clamp(30px,4.2vw,46px);font-weight:800;margin:10px 0 14px}'
    + '#bc-hire .lead{font-size:18px;color:var(--mut);max-width:640px}'
    + '#bc-hire .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--red);color:#fff!important;text-decoration:none!important;font-weight:800;font-size:17px;border-radius:999px;padding:17px 30px;box-shadow:0 8px 22px rgba(168,70,58,.32);transition:transform .15s,background .15s}#bc-hire .btn:hover{background:var(--red2);transform:translateY(-1px)}'
    + '#bc-hire .btn.o{background:transparent;box-shadow:none;border:2px solid #fff}#bc-hire .btn.o:hover{background:rgba(255,255,255,.12)}'
    + '#bc-hire .btn.d{background:var(--ink);box-shadow:none}'
    /* hero */
    + '#bc-hire .hero{position:relative;min-height:640px;display:flex;align-items:flex-end;color:#fff;background:#241a15 center 40%/cover no-repeat;border-radius:26px;overflow:hidden;margin:10px 16px 0}'
    + '#bc-hire .hero:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,14,11,.15) 0%,rgba(20,14,11,.35) 40%,rgba(20,14,11,.88) 100%)}'
    + '#bc-hire .hero .in{position:relative;padding:56px 48px;max-width:820px}'
    + '#bc-hire .pill{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.14);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:7px 14px;font-size:13px;font-weight:700;letter-spacing:.04em}#bc-hire .pill i{width:8px;height:8px;border-radius:50%;background:#4cd07d;box-shadow:0 0 0 0 rgba(76,208,125,.7);animation:bchp 1.8s infinite}@keyframes bchp{70%{box-shadow:0 0 0 8px rgba(76,208,125,0)}100%{box-shadow:0 0 0 0 rgba(76,208,125,0)}}'
    + '#bc-hire .hero h1{font-size:clamp(38px,5.8vw,66px);font-weight:900;margin:18px 0 16px}'
    + '#bc-hire .hero p{font-size:19px;color:#efe6dc;max-width:600px;margin:0 0 26px}'
    + '#bc-hire .cta{display:flex;gap:12px;flex-wrap:wrap}'
    + '#bc-hire .chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:24px}#bc-hire .chips span{font-size:14px;font-weight:700;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:7px 13px}'
    /* stats */
    + '#bc-hire .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:-46px auto 0;position:relative;max-width:1060px;padding:0 20px}'
    + '#bc-hire .stats div{background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px 16px;text-align:center;box-shadow:0 12px 30px rgba(36,26,21,.08)}#bc-hire .stats b{display:block;font-size:30px;font-weight:900;letter-spacing:-.02em}#bc-hire .stats span{font-size:14px;color:var(--mut)}'
    + '#bc-hire section{padding:86px 0 0}'
    /* roles */
    + '#bc-hire .roles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:30px}'
    + '#bc-hire .role{background:#fff;border:1px solid var(--line);border-radius:22px;overflow:hidden;display:flex;flex-direction:column;transition:transform .2s,box-shadow .2s}#bc-hire .role:hover{transform:translateY(-3px);box-shadow:0 16px 36px rgba(36,26,21,.1)}'
    + '#bc-hire .role .ph{height:220px;background:#ddd center/cover no-repeat;position:relative}#bc-hire .role .tag{position:absolute;left:14px;top:14px;background:var(--ink);color:#fff;font-size:12px;font-weight:800;letter-spacing:.06em;border-radius:999px;padding:6px 11px}'
    + '#bc-hire .role .bd{padding:22px 22px 24px;display:flex;flex-direction:column;flex:1}#bc-hire .role h3{font-size:24px;font-weight:800}#bc-hire .role .sub{color:var(--mut);font-size:15px;margin:6px 0 14px}'
    + '#bc-hire .role ul{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:9px;flex:1}#bc-hire .role li{display:flex;gap:10px;font-size:15px;line-height:1.4}#bc-hire .role li:before{content:"";flex:none;width:20px;height:20px;border-radius:50%;background:var(--cream) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27%3E%3Cpath d=%27M5.5 10.5l3 3 6-6.5%27 fill=%27none%27 stroke=%27%23a8463a%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/20px no-repeat;margin-top:1px}'
    + '#bc-hire .role .btn{width:100%;font-size:16px;padding:15px}'
    /* day on the team */
    + '#bc-hire .day{display:grid;grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:260px 260px;gap:12px;margin-top:30px}'
    + '#bc-hire .day figure{margin:0;border-radius:20px;overflow:hidden;position:relative;background:#ddd center/cover no-repeat}#bc-hire .day figure:first-child{grid-row:span 2}'
    + '#bc-hire .day figcaption{position:absolute;left:12px;bottom:12px;right:12px;color:#fff;font-weight:700;font-size:15px;text-shadow:0 1px 8px rgba(0,0,0,.5)}#bc-hire .day figcaption small{display:block;font-weight:600;font-size:13px;opacity:.85}'
    + '#bc-hire .day figure:after{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(180deg,transparent,rgba(0,0,0,.55))}#bc-hire .day figcaption{z-index:1}'
    /* perks */
    + '#bc-hire .perks{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px}'
    + '#bc-hire .perk{background:var(--cream);border:1px solid var(--line);border-radius:20px;padding:24px}#bc-hire .perk .ic{width:46px;height:46px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:23px;margin-bottom:14px;box-shadow:0 2px 6px rgba(0,0,0,.05)}#bc-hire .perk h3{font-size:19px;font-weight:800;margin-bottom:6px}#bc-hire .perk p{margin:0;color:var(--mut);font-size:15px}'
    /* billy */
    + '#bc-hire .note{display:grid;grid-template-columns:380px 1fr;gap:44px;align-items:center;background:var(--ink);color:#fff;border-radius:28px;padding:44px;margin-top:0}'
    + '#bc-hire .note .ph{border-radius:20px;overflow:hidden;aspect-ratio:4/5;background:#333 center 20%/cover no-repeat}'
    + '#bc-hire .note q{display:block;font-size:clamp(22px,2.6vw,30px);font-weight:700;line-height:1.3;letter-spacing:-.01em;quotes:none;margin:14px 0 20px}#bc-hire .note p{color:#d8cec4;font-size:17px;margin:0 0 14px}#bc-hire .note .sig{font-weight:800;color:#fff;margin-top:20px}#bc-hire .note .sig small{display:block;font-weight:600;color:#bfb4a9}'
    + '#bc-hire .note .k{color:#e8a296}'
    /* standards */
    + '#bc-hire .std{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start}'
    + '#bc-hire .mission{background:var(--cream);border-left:5px solid var(--red);border-radius:16px;padding:24px 26px;font-size:20px;font-weight:700;line-height:1.4;margin-top:18px}'
    + '#bc-hire .yes{display:grid;gap:10px}#bc-hire .yes div{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px}#bc-hire .yes b{display:block;font-size:16px}#bc-hire .yes span{font-size:14.5px;color:var(--mut)}#bc-hire .yes em{font-style:normal;flex:none;width:32px;height:32px;border-radius:10px;background:var(--red);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:15px}'
    /* steps */
    + '#bc-hire .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:30px;counter-reset:s}'
    + '#bc-hire .step{position:relative;background:#fff;border:1px solid var(--line);border-radius:20px;padding:24px 20px}#bc-hire .step:before{counter-increment:s;content:counter(s);display:flex;width:40px;height:40px;border-radius:50%;background:var(--ink);color:#fff;font-weight:900;align-items:center;justify-content:center;margin-bottom:14px}#bc-hire .step h3{font-size:18px;font-weight:800;margin-bottom:6px}#bc-hire .step p{margin:0;font-size:14.5px;color:var(--mut)}'
    + '#bc-hire .step .t{display:inline-block;margin-top:10px;font-size:12px;font-weight:800;color:var(--red);background:var(--cream);border-radius:999px;padding:4px 10px}'
    /* faq */
    + '#bc-hire .faq{max-width:820px;margin:26px auto 0}#bc-hire details{border-bottom:1px solid var(--line);padding:4px 0}#bc-hire summary{cursor:pointer;list-style:none;font-size:18px;font-weight:700;padding:18px 40px 18px 0;position:relative}#bc-hire summary::-webkit-details-marker{display:none}#bc-hire summary:after{content:"+";position:absolute;right:6px;top:12px;font-size:28px;font-weight:400;color:var(--red);transition:transform .2s}#bc-hire details[open] summary:after{transform:rotate(45deg)}#bc-hire details p{margin:0 0 18px;color:var(--mut);font-size:16px}'
    /* final */
    + '#bc-hire .final{position:relative;border-radius:28px;overflow:hidden;color:#fff;text-align:center;padding:96px 24px;background:#241a15 center 45%/cover no-repeat;margin:90px 16px 40px}#bc-hire .final:before{content:"";position:absolute;inset:0;background:rgba(20,14,11,.72)}#bc-hire .final>*{position:relative}#bc-hire .final h2{margin:8px auto 14px;max-width:760px}#bc-hire .final p{color:#efe6dc;font-size:18px;margin:0 auto 26px;max-width:560px}#bc-hire .final .k{color:#f0b2a7}#bc-hire .final small{display:block;margin-top:16px;color:#d8cec4;font-size:14px}#bc-hire .final small a{color:#fff}'
    + '#bc-hire .center{text-align:center}#bc-hire .center .lead{margin:0 auto}'
    /* sticky mobile apply */
    + '#bc-hire .sticky{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;display:none;transform:translateY(120%);transition:transform .25s}#bc-hire .sticky.on{transform:none}#bc-hire .sticky .btn{width:100%}'
    /* responsive */
    + '@media(max-width:900px){#bc-hire .roles,#bc-hire .perks{grid-template-columns:1fr}#bc-hire .steps{grid-template-columns:1fr 1fr}#bc-hire .note{grid-template-columns:1fr;padding:26px;gap:24px}#bc-hire .note .ph{aspect-ratio:1/1}#bc-hire .std{grid-template-columns:1fr;gap:26px}#bc-hire .day{grid-template-columns:1fr 1fr;grid-template-rows:220px 170px 170px}#bc-hire .day figure:first-child{grid-column:span 2;grid-row:auto}}'
    + '@media(max-width:640px){#bc-hire .hero{min-height:600px;margin:6px 8px 0;border-radius:20px}#bc-hire .hero .in{padding:34px 22px}#bc-hire .hero p{font-size:17px}#bc-hire .stats{grid-template-columns:1fr 1fr;margin-top:-30px}#bc-hire .stats b{font-size:24px}#bc-hire section{padding-top:64px}#bc-hire .steps{grid-template-columns:1fr}#bc-hire .final{margin:64px 8px 90px;padding:64px 20px}#bc-hire .sticky{display:block}#bc-hire .cta .btn{width:100%}}';
  document.head.appendChild(css);

  var roles = [
    { r: 'Couch Cleaner', t: 'Most hiring', ph: 'clean', s: 'Deep clean and refresh couches so they look brand new on the showroom floor.',
      li: ['Steam and spot clean sectionals with pro equipment', 'Take the photos that go on our website', '$20 bonus every week you hit 4 deep cleans', 'No experience needed. We train you.'] },
    { r: 'Driver', t: '17 ft box truck', ph: 'driver', s: 'Drive the Billy\u2019s Couches truck and deliver couches to happy customers around St. Louis.',
      li: ['Drive our 17 ft box truck (regular license)', 'Load, deliver and set up couches in homes', 'Weekday afternoons and evenings', 'Customers often tip the crew'] },
    { r: 'Forklift Operator', t: 'Truckload days', ph: 'warehouse', s: 'Unload truckloads of couches and keep the warehouse organized.',
      li: ['Unload full truckloads and pallets', 'Run the forklift safely and carefully', 'Stage couches for cleaning and the floor', 'Certification a plus, not required'] }
  ];
  var perks = [
    ['\ud83d\udcb5', 'Paid every Sunday', 'Hours run Monday to Sunday, and you get paid the same day the week ends.'],
    ['\ud83c\udfc6', 'Real bonuses', '$20 for every showing you host that ends in a sale. $20 extra any week you hit 4 deep cleans.'],
    ['\ud83d\udcc5', 'You pick your days', 'Block off the days you can\u2019t work. Great around school, sports or another job.'],
    ['\ud83c\udf93', 'Learn how a business runs', 'Billy\u2019s Couches Academy: lessons on money, sales and business, written by Billy.'],
    ['\ud83d\udcaa', 'Get stronger, not bored', 'You\u2019re moving, lifting and on the go. No sitting behind a register for 6 hours.'],
    ['\ud83d\udcc8', 'Room to grow', 'We\u2019re growing into a bigger store. People who step up get more hours and more responsibility.']
  ];
  var faq = [
    ['Do I need experience?', 'No. Most of our team had never moved or cleaned a couch before. Every role has a step-by-step guide and Billy trains you in person.'],
    ['How many hours a week?', 'Most of the team works about 8 to 12 hours a week, and drivers usually get more. Hours change with how busy we are, and you tell us which days you can\u2019t work.'],
    ['How and when do I get paid?', 'Every Sunday, for the week that just ended. You log your hours on a simple work log on your phone.'],
    ['Where do I work?', 'Our showroom and warehouse at 126 E Orleans St in Pacific, MO, plus deliveries in homes around St. Louis.'],
    ['Do I need my own car?', 'You need reliable transportation to get to the warehouse. Drivers need a valid driver\u2019s license. The truck is ours.'],
    ['What happens after I apply?', 'Billy reads every application and texts everyone back. If it\u2019s a fit, you come in for a quick warehouse walkthrough, then training.']
  ];
  var ck = function (a) { return a.map(function (x) { return '<li>' + x + '</li>'; }).join(''); };
  root.innerHTML = ''
    + '<div class="hero" style="background-image:url(' + img('carry') + ')"><div class="in">'
    + '<span class="pill"><i></i>Now hiring in Pacific, MO</span>'
    + '<h1>Get paid to move couches with a team that takes work seriously.</h1>'
    + '<p>Part-time jobs cleaning, delivering and unloading couches at Billy\u2019s Couches. Flexible hours, paid every Sunday, and bonuses on top.</p>'
    + '<div class="cta"><a class="btn" href="' + APPLY + '">Apply in 3 minutes &rarr;</a><a class="btn o" href="#bch-roles">See the jobs</a></div>'
    + '<div class="chips"><span>\u2713 No experience needed</span><span>\u2713 Paid weekly</span><span>\u2713 Pick your days</span></div></div></div>'
    + '<div class="stats"><div><b>Weekly</b><span>Paid every Sunday</span></div><div><b>$20</b><span>Bonuses on top</span></div><div><b>8\u201312</b><span>Hours a week, flexible</span></div><div><b>3 min</b><span>To apply</span></div></div>'

    + '<section id="bch-roles"><div class="w"><div class="k">Open positions</div><h2>Pick the job that fits you.</h2><p class="lead">Everyone on the team helps with a bit of everything. Pick the one you want to be great at.</p>'
    + '<div class="roles">' + roles.map(function (o) { return '<div class="role"><div class="ph" style="background-image:url(' + img(o.ph) + ')"><span class="tag">' + o.t + '</span></div><div class="bd"><h3>' + o.r + '</h3><div class="sub">' + o.s + '</div><ul>' + ck(o.li) + '</ul><a class="btn" href="' + APPLY + '?role=' + encodeURIComponent(o.r) + '">Apply for this job &rarr;</a></div></div>'; }).join('') + '</div></div></section>'

    + '<section><div class="w"><div class="k">A day on the team</div><h2>What the work actually looks like.</h2><p class="lead">Real photos of our crew. No stock photos.</p>'
    + '<div class="day">'
    + '<figure style="background-image:url(' + img('ramp') + ')"><figcaption>Loading the truck<small>Every couch wrapped, strapped and loaded with care</small></figcaption></figure>'
    + '<figure style="background-image:url(' + img('clean') + ')"><figcaption>Deep cleaning<small>Making couches look brand new</small></figcaption></figure>'
    + '<figure style="background-image:url(' + img('porch') + ')"><figcaption>Delivery day<small>Into the customer\u2019s home</small></figcaption></figure>'
    + '<figure style="background-image:url(' + img('deck') + ')"><figcaption>Set up right<small>Placed exactly where they want it</small></figcaption></figure>'
    + '<figure style="background-image:url(' + img('showroom') + ')"><figcaption>The showroom<small>126 E Orleans St, Pacific</small></figcaption></figure>'
    + '</div></div></section>'

    + '<section><div class="w center"><div class="k">Why work here</div><h2>More than a part-time job.</h2><p class="lead">Good pay, real bonuses and a team that\u2019s actually going somewhere.</p></div>'
    + '<div class="w"><div class="perks">' + perks.map(function (p) { return '<div class="perk"><div class="ic">' + p[0] + '</div><h3>' + p[1] + '</h3><p>' + p[2] + '</p></div>'; }).join('') + '</div></div></section>'

    + '<section><div class="w"><div class="note"><div class="ph" style="background-image:url(' + img('billy') + ')"></div><div>'
    + '<div class="k">A note from Billy</div><q>\u201cI don\u2019t care if you\u2019ve never moved a couch. I care if you show up, work hard and get the details right.\u201d</q>'
    + '<p>Most of our team started with zero experience. I\u2019ll teach you how to clean, load, deliver and treat customers like a pro, and along the way you\u2019ll see how a real business runs.</p>'
    + '<p>We\u2019re growing fast, and I want people who want to grow with us.</p>'
    + '<div class="sig">Billy Price<small>Owner, Billy\u2019s Couches</small></div></div></div></div></section>'

    + '<section><div class="w std"><div><div class="k">Our standard</div><h2>We carry ourselves like professionals.</h2><p class="lead">It\u2019s not just couches. It\u2019s how we show up.</p>'
    + '<div class="mission">\u201cWe perform at our best on every couch, every delivery, every time, and keep raising the bar, at work and in our personal lives.\u201d</div></div>'
    + '<div class="yes"><div><em>1</em><span><b>You show up on time</b>When you say you\u2019ll be there, you\u2019re there.</span></div>'
    + '<div><em>2</em><span><b>You get the details right</b>Clean means clean. Careful means no scratches on a customer\u2019s wall.</span></div>'
    + '<div><em>3</em><span><b>You take effort seriously</b>You work like it\u2019s your own business.</span></div>'
    + '<div><em>4</em><span><b>You\u2019re coachable</b>You take feedback and get better every week.</span></div>'
    + '<div><em>5</em><span><b>You\u2019ve got a good phone camera</b>Cleaners and drivers take photos for the website and customers.</span></div></div></div></section>'

    + '<section><div class="w center"><div class="k">How hiring works</div><h2>From application to first paycheck.</h2></div>'
    + '<div class="w"><div class="steps">'
    + '<div class="step"><h3>Apply online</h3><p>A few quick questions, your available days and a 30-second video about you.</p><span class="t">3 minutes</span></div>'
    + '<div class="step"><h3>Billy texts you</h3><p>Billy reads every application himself and texts everyone back.</p><span class="t">Usually within days</span></div>'
    + '<div class="step"><h3>Warehouse walkthrough</h3><p>Come see the showroom and warehouse, meet the team and ask anything.</p><span class="t">About 20 minutes</span></div>'
    + '<div class="step"><h3>Train and start</h3><p>Learn the job step by step, take a short quiz, then get on the schedule.</p><span class="t">Paid on Sunday</span></div>'
    + '</div></div></section>'

    + '<section><div class="w center"><div class="k">Questions</div><h2>Good to know.</h2></div><div class="w"><div class="faq">'
    + faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div></section>'

    + '<div class="final" style="background-image:url(' + img('truck-team') + ')"><div class="k">Join the team</div><h2>Ready to get to work?</h2><p>It takes 3 minutes. Billy reads every application and texts everyone back.</p>'
    + '<a class="btn" href="' + APPLY + '">Apply now &rarr;</a><small>Questions? Text Billy at <a href="sms:+13148997503">(314) 899-7503</a></small></div>'
    + '<div class="sticky"><a class="btn" href="' + APPLY + '">Apply in 3 minutes &rarr;</a></div>';

  var st = root.querySelector('.sticky'), hero = root.querySelector('.hero'), fin = root.querySelector('.final');
  function onS() { var h = hero.getBoundingClientRect().bottom < 0, f = fin.getBoundingClientRect(); st.classList.toggle('on', h && !(f.top < window.innerHeight && f.bottom > 0)); }
  window.addEventListener('scroll', onS, { passive: true }); onS();
  root.querySelector('a[href="#bch-roles"]').addEventListener('click', function (e) { e.preventDefault(); var t = document.getElementById('bch-roles'); window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' }); });
})();
