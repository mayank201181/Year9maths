/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'surface-area-volume';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Bound to Overflow",
      "words": [
        [
          "Sector perimeter",
          "Curved arc length plus both straight radii enclosing the slice."
        ],
        [
          "Area unit scaling",
          "Square the length conversion factor: 1 m² equals 10,000 cm²."
        ],
        [
          "Perpendicular height",
          "Vertical height straight up to a cone's apex, used for volume."
        ],
        [
          "Error interval",
          "Range LB ≤ x < UB capturing all values rounding to a measurement."
        ]
      ],
      "qs": [
        {
          "q": "A pizza slice of radius 12 cm has curved crust 4π cm. What is its total perimeter, and what is 3 m² in cm²?",
          "o": [
            "4π cm and 300 cm²",
            "4π + 24 cm and 30,000 cm²",
            "4π + 12 cm and 3,000 cm²",
            "28π cm and 30,000 cm²"
          ],
          "a": 1,
          "e": "Perimeter adds both 12 cm straight radii (4π + 12 + 12 = 4π + 24 cm), and 3 m² = 3 × 100² = 30,000 cm²."
        },
        {
          "q": "For a length measured as 14 cm to the nearest cm, why is 13.5 ≤ x < 14.5 correct instead of 13.5 ≤ x ≤ 14.49?",
          "o": [
            "14.49 rounds up to 15 cm",
            "13.5 should also use a strict < sign",
            "Values like 14.499 are bigger than 14.49 and still round to 14",
            "14.5 is included because it rounds down to 14"
          ],
          "a": 2,
          "e": "14.499 is larger than 14.49 and still rounds to 14, while 14.5 rounds up to 15 — so we use strict < 14.5."
        }
      ]
    },
    "sectors": {
      "title": "Circle sectors & perimeters",
      "words": [
        [
          "Sector",
          "Pie-slice region of a circle bounded by two radii and an arc."
        ],
        [
          "Arc length",
          "Curved outer edge of a sector: (θ/360) × 2πr."
        ],
        [
          "Sector area",
          "Fraction of full circle area: (θ/360) × πr²."
        ],
        [
          "ARC + TWO ARMS",
          "Memory hook: sector perimeter equals arc length plus 2r."
        ],
        [
          "Exact in terms of π",
          "Keep π symbolic and never merge unlike terms like 4π + 12."
        ]
      ],
      "qs": [
        {
          "q": "A sector has radius 6 cm and central angle 120°. What are its exact area and total perimeter in terms of π?",
          "o": [
            "Area 12π cm², perimeter 4π + 12 cm",
            "Area 12π cm², perimeter 16π cm",
            "Area 4π cm², perimeter 4π + 12 cm",
            "Area 12π cm², perimeter 4π cm"
          ],
          "a": 0,
          "e": "120/360 = 1/3, so area = (1/3)π(6²) = 12π cm², arc = (1/3)(12π) = 4π cm, and perimeter = 4π + 6 + 6 = 4π + 12 cm."
        },
        {
          "q": "A sector has radius 10 cm and central angle 72°. What is its perimeter to 1 decimal place?",
          "o": [
            "12.6 cm",
            "22.6 cm",
            "31.4 cm",
            "32.6 cm"
          ],
          "a": 3,
          "e": "72/360 = 1/5, so arc = (1/5) × 20π = 4π ≈ 12.566 cm. Adding both 10 cm radii gives 4π + 20 ≈ 32.566 → 32.6 cm."
        }
      ]
    },
    "prisms": {
      "title": "Prisms & unrolled cylinders",
      "words": [
        [
          "Prism",
          "3D solid with an identical cross-section at every parallel slice."
        ],
        [
          "Prism volume",
          "Cross-sectional area multiplied by the prism's length."
        ],
        [
          "Curved surface area",
          "Cylinder label unrolled into a 2πr by h rectangle: 2πrh."
        ],
        [
          "Closed cylinder SA",
          "Two circular ends plus curved wall: 2πr² + 2πrh."
        ],
        [
          "Open-topped cylinder SA",
          "Only one circular base plus curved wall: πr² + 2πrh."
        ]
      ],
      "qs": [
        {
          "q": "A right-angled triangular prism has perpendicular legs 6 cm and 8 cm, hypotenuse 10 cm, and length 12 cm. What are its volume and total surface area?",
          "o": [
            "Volume 576 cm³, total SA 336 cm²",
            "Volume 288 cm³, total SA 336 cm²",
            "Volume 288 cm³, total SA 312 cm²",
            "Volume 480 cm³, total SA 336 cm²"
          ],
          "a": 1,
          "e": "Triangle area = ½ × 6 × 8 = 24 cm², so volume = 24 × 12 = 288 cm³. Perimeter = 24 cm, so SA = 2(24) + 24 × 12 = 336 cm²."
        },
        {
          "q": "A closed cylinder has radius 4 cm and height 10 cm. What are its exact volume and total surface area in terms of π?",
          "o": [
            "Volume 160π cm³, SA 96π cm²",
            "Volume 80π cm³, SA 112π cm²",
            "Volume 160π cm³, SA 112π cm²",
            "Volume 160π cm³, SA 80π cm²"
          ],
          "a": 2,
          "e": "V = π(4²)(10) = 160π cm³. Two ends = 2π(16) = 32π and curved wall = 2π(4)(10) = 80π, giving 112π cm²."
        }
      ]
    },
    "cones": {
      "title": "Cones & reverse volume",
      "words": [
        [
          "Cone volume",
          "One-third of the matching cylinder: V = (1/3)πr²h using perpendicular h."
        ],
        [
          "Slant height (l)",
          "Sloping edge from apex to rim, found via l² = r² + h²."
        ],
        [
          "High Volume, Slanted Surface",
          "Perpendicular h goes into volume; slant l goes into CSA = πrl."
        ],
        [
          "Solid cone total SA",
          "Circular base plus curved surface: πr² + πrl."
        ],
        [
          "Reverse volume",
          "Substitute given V into the formula and solve for the missing dimension."
        ]
      ],
      "qs": [
        {
          "q": "A solid cone has base radius 6 cm and perpendicular height 8 cm. What are its exact volume and exact total surface area in terms of π?",
          "o": [
            "Volume 96π cm³, total SA 96π cm²",
            "Volume 288π cm³, total SA 96π cm²",
            "Volume 96π cm³, total SA 60π cm²",
            "Volume 120π cm³, total SA 84π cm²"
          ],
          "a": 0,
          "e": "V = (1/3)π(6²)(8) = 96π cm³. Slant l = √(6² + 8²) = 10 cm, so Total SA = π(36) + π(6)(10) = 36π + 60π = 96π cm²."
        },
        {
          "q": "A cylinder has volume 250π cm³ and height 10 cm. What is its base radius r?",
          "o": [
            "25 cm",
            "12.5 cm",
            "10 cm",
            "5 cm"
          ],
          "a": 3,
          "e": "Set 10πr² = 250π, divide both sides by 10π to get r² = 25, then take the positive square root: r = 5 cm."
        }
      ]
    },
    "units": {
      "title": "Area, volume & capacity units",
      "words": [
        [
          "Power on the Unit",
          "Square length factor k for area (k²) and cube it for volume (k³)."
        ],
        [
          "1 m² in cm²",
          "100² = 10,000 cm² (100 squares across by 100 rows up)."
        ],
        [
          "1 m³ in cm³",
          "100³ = 1,000,000 cm³ (100 stacked layers of 10,000 cubes)."
        ],
        [
          "Capacity bridge",
          "1 ml = 1 cm³, 1 litre = 1,000 cm³, 1 m³ = 1,000 litres."
        ],
        [
          "Convert lengths first",
          "Match all dimensions to the target unit before multiplying for volume."
        ]
      ],
      "qs": [
        {
          "q": "Convert 3.4 m² into cm², and convert 45,000 mm² into cm².",
          "o": [
            "340 cm² and 4,500 cm²",
            "34,000 cm² and 450 cm²",
            "34,000 cm² and 4,500 cm²",
            "3,400 cm² and 450 cm²"
          ],
          "a": 1,
          "e": "1 m² = 100² = 10,000 cm², so 3.4 × 10,000 = 34,000 cm². 1 cm² = 10² = 100 mm², so 45,000 ÷ 100 = 450 cm²."
        },
        {
          "q": "A rectangular aquarium measures 60 cm by 30 cm by 40 cm. How many litres of water does it hold?",
          "o": [
            "7.2 litres",
            "720 litres",
            "72 litres",
            "72,000 litres"
          ],
          "a": 2,
          "e": "Volume = 60 × 30 × 40 = 72,000 cm³. Since 1 litre = 1,000 cm³, divide by 1,000 to get 72 litres."
        }
      ]
    },
    "bounds": {
      "title": "Accuracy & error intervals",
      "words": [
        [
          "Rounding unit (u)",
          "The place value a measurement was rounded to; halve it for max error."
        ],
        [
          "Lower bound (LB)",
          "Measured value minus half the rounding unit, included with ≤."
        ],
        [
          "Upper bound (UB)",
          "Measured value plus half the rounding unit, excluded with strict <."
        ],
        [
          "Truncation",
          "Chopping digits without rounding: truncated 6.3 s gives 6.3 ≤ t < 6.4."
        ],
        [
          "Max difference",
          "Largest bound of a subtraction: biggest minus smallest, UB₁ − LB₂."
        ]
      ],
      "qs": [
        {
          "q": "A concert attendance N is reported as 30,000 correct to 1 significant figure. What is the error interval for N?",
          "o": [
            "29,500 ≤ N < 30,500",
            "29,995 ≤ N < 30,005",
            "25,000 ≤ N ≤ 35,000",
            "25,000 ≤ N < 35,000"
          ],
          "a": 3,
          "e": "1 s.f. puts the rounding unit in the ten-thousands column (10,000); half is 5,000, giving 25,000 ≤ N < 35,000."
        },
        {
          "q": "A digital stopwatch displays 6.3 s, TRUNCATED to 1 decimal place. What is the error interval for the true time t?",
          "o": [
            "6.3 ≤ t < 6.4",
            "6.25 ≤ t < 6.35",
            "6.3 ≤ t ≤ 6.39",
            "6.2 ≤ t < 6.3"
          ],
          "a": 0,
          "e": "Truncation chops off digits without rounding, so any time from 6.3 up to (but excluding) 6.4 displays as 6.3."
        }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
