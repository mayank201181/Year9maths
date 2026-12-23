/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'angles-bearings';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Lost Our Bearings",
      "words": [
        [
          "Alternate angles",
          "Equal angles between parallel lines on opposite sides of a transversal."
        ],
        [
          "Exterior angle",
          "The straight-line turning angle outside a polygon corner, equal to 180° minus interior."
        ],
        [
          "Three-figure bearing",
          "A three-digit compass direction measured clockwise from North, padded with leading zeros."
        ],
        [
          "Back bearing",
          "The reverse direction between two points, always written from 000° up to 359°."
        ]
      ],
      "qs": [
        {
          "q": "Why did Zoe get 0 marks for 'Z-angle', and what is the true exterior angle of a regular pentagon (interior 108°)?",
          "o": [
            "Exam boards ban letter nicknames (write alternate angles); exterior is 180° − 108° = 72°",
            "Z-angles only work on triangles; exterior is 360° − 108° = 252°",
            "She should have written F-angle; exterior is 108° ÷ 2 = 54°",
            "Exam boards ban letter nicknames; exterior is 360° − 108° = 252°"
          ],
          "a": 0,
          "e": "Always write the exact geometric name (alternate angles), and exterior lies on a straight line: 180° − 108° = 72° (252° is the reflex angle)."
        },
        {
          "q": "How must a bearing of 45° be written, and what is the correct reverse bearing of 240°?",
          "o": [
            "45° and 420°",
            "045° and 420°",
            "045° and 060°",
            "450° and 060°"
          ],
          "a": 2,
          "e": "Bearings under 100° need a leading zero (045°), and reversing 240° (≥ 180°) subtracts 180° to give 060°."
        }
      ]
    },
    "parallel": {
      "title": "Parallel lines & exact reasons",
      "words": [
        [
          "Transversal",
          "A straight line cutting across two or more parallel lines marked with arrows."
        ],
        [
          "Corresponding angles",
          "Equal angles sitting in the same relative corner at each parallel intersection."
        ],
        [
          "Alternate angles",
          "Equal angles lying between parallel lines on opposite sides of the transversal."
        ],
        [
          "Co-interior angles",
          "Allied angles between parallel lines on the same side, summing to 180°."
        ],
        [
          "Helper parallel line",
          "A dashed line parallel to given parallels drawn through a zig-zag bend."
        ]
      ],
      "qs": [
        {
          "q": "Two co-interior angles between parallel lines measure (2x + 15)° and (3x + 25)°. What are x and the larger angle?",
          "o": [
            "x = 10 and larger angle = 55°",
            "x = 28 and larger angle = 109°",
            "x = 28 and larger angle = 71°",
            "x = 36 and larger angle = 133°"
          ],
          "a": 1,
          "e": "Co-interior angles sum to 180°: 5x + 40 = 180 → 5x = 140 → x = 28; the angles are 71° and 109°."
        },
        {
          "q": "Line AB is parallel to CD, and a zig-zag path A → E → C makes 38° with AB and 47° with CD. What is ∠AEC?",
          "o": [
            "9°",
            "95°",
            "76°",
            "85°"
          ],
          "a": 3,
          "e": "A dashed helper parallel line through E splits ∠AEC into alternate angles of 38° and 47°, summing to 38° + 47° = 85°."
        }
      ]
    },
    "polygons": {
      "title": "Interior & exterior polygon angles",
      "words": [
        [
          "Convex polygon",
          "A closed straight-sided shape with every corner pointing outwards."
        ],
        [
          "Exterior angle sum",
          "Always 360° for any convex polygon, regardless of how many sides it has."
        ],
        [
          "Interior angle sum",
          "Found by splitting an n-sided polygon into triangles: (n − 2) × 180°."
        ],
        [
          "Reflex angle",
          "An angle between 180° and 360°, such as 360° minus interior, NOT the exterior angle."
        ],
        [
          "Diagonal",
          "A straight line connecting one polygon corner to a non-adjacent corner."
        ]
      ],
      "qs": [
        {
          "q": "Why is the interior angle sum of any n-sided polygon equal to (n − 2) × 180°?",
          "o": [
            "Drawing n − 3 diagonals from one vertex splits it into n − 2 triangles of 180°",
            "Every polygon has n triangles worth 180° minus two exterior angles",
            "All interior angles always add up to 360° multiplied by n",
            "Each side of a polygon contributes 180° minus 2°"
          ],
          "a": 0,
          "e": "From one vertex you draw n − 3 diagonals to non-adjacent corners, creating n − 2 non-overlapping 180° triangles."
        },
        {
          "q": "Five interior angles of an irregular hexagon are 115°, 130°, 105°, 142°, and 118°. What is the sixth interior angle?",
          "o": [
            "90°",
            "120°",
            "110°",
            "100°"
          ],
          "a": 2,
          "e": "A hexagon (n = 6) has interior sum (6 − 2) × 180° = 720°; subtracting the known sum 610° leaves 720° − 610° = 110°."
        }
      ]
    },
    "regular": {
      "title": "Regular polygons & Exit via Exterior",
      "words": [
        [
          "Regular polygon",
          "A polygon with all sides equal in length and all angles equal in size."
        ],
        [
          "Exit via Exterior",
          "Find 360° ÷ n or 180° − Interior first to solve regular polygons rapidly."
        ],
        [
          "Divisibility test",
          "A regular polygon exists only if 180° − Interior divides 360° into an integer."
        ],
        [
          "Hexagonal tiling",
          "Three 120° regular hexagons meet cleanly at 360° around every vertex with zero gaps."
        ]
      ],
      "qs": [
        {
          "q": "Each interior angle of a regular polygon is 156°. Using Exit via Exterior, how many sides does it have?",
          "o": [
            "12 sides",
            "15 sides",
            "24 sides",
            "18 sides"
          ],
          "a": 1,
          "e": "Exterior angle = 180° − 156° = 24°, so number of sides n = 360° ÷ 24° = 15."
        },
        {
          "q": "Why can a regular polygon NOT have interior angles of 155°, and why do regular pentagons (108°) leave tiling gaps?",
          "o": [
            "155° is larger than 180°, and pentagons have exterior angles of 108°",
            "25° divides 360° into 14 sides, and 4 × 108° = 360° exactly",
            "Regular polygons cannot have odd interior angles, and pentagons only have 4 sides",
            "Exterior 25° gives 360° ÷ 25° = 14.4 (not an integer), and 3 × 108° = 324° leaves a 36° gap"
          ],
          "a": 3,
          "e": "A regular polygon needs 180° − I to divide 360° evenly (360 ÷ 25 = 14.4 fails), and three 108° pentagons total 324°, leaving a 36° gap."
        }
      ]
    },
    "bearings": {
      "title": "Three-figure bearings & compasses",
      "words": [
        [
          "N – C – 3",
          "Start from North (000°), turn Clockwise, and always write 3 digits."
        ],
        [
          "FROM point",
          "The exact starting vertex where you stand and draw your vertical North arrow."
        ],
        [
          "8-point compass",
          "Eight standard directions spaced 45° apart from North (000°) clockwise to NW (315°)."
        ],
        [
          "Reflex bearing",
          "A bearing over 180°. To draw it, measure 360° minus it anticlockwise from North."
        ],
        [
          "Map scale",
          "Ratio converting drawn lengths to real distances, such as 1 cm representing 4 km."
        ]
      ],
      "qs": [
        {
          "q": "Lighthouse L lies 32° anticlockwise from North as viewed from Harbour H. What is the three-figure bearing of L from H?",
          "o": [
            "032°",
            "148°",
            "328°",
            "212°"
          ],
          "a": 2,
          "e": "Stand at Harbour H (FROM point) and convert anticlockwise to clockwise from North: 360° − 32° = 328°."
        },
        {
          "q": "On a map with scale 1 cm : 4 km, Island K is 6.5 cm from Port P on bearing 072°. What are its real distance and quadrant?",
          "o": [
            "26 km in the North-East quadrant",
            "26 km in the South-East quadrant",
            "10.5 km in the North-East quadrant",
            "24 km in the North-West quadrant"
          ],
          "a": 0,
          "e": "Real distance = 6.5 × 4 = 26 km, and bearing 072° lies between 000° and 090° in the North-East quadrant."
        }
      ]
    },
    "backbear": {
      "title": "Back bearings & parallel Norths",
      "words": [
        [
          "Parallel North lines",
          "All map North arrows point straight up, unlocking co-interior and alternate angle rules."
        ],
        [
          "Back bearing (±180°)",
          "Add 180° when forward bearing < 180°; subtract 180° when forward bearing ≥ 180°."
        ],
        [
          "Leading zero pad",
          "Prepend 0 to back bearings under 100°, writing 074° instead of 74°."
        ],
        [
          "Multi-leg method",
          "Draw North at every point and combine parallel-line rules with 360° or triangle angles."
        ]
      ],
      "qs": [
        {
          "q": "The bearing of Airport Q from Airport P is 254°. What is the three-figure bearing of P from Q?",
          "o": [
            "434°",
            "074°",
            "106°",
            "74°"
          ],
          "a": 1,
          "e": "Since 254° ≥ 180°, subtract 180° to get 74°, then pad with a leading zero to write three digits: 074°."
        },
        {
          "q": "A yacht sails from A to B on bearing 065°, then from B to C on bearing 140°. What is the interior angle ∠ABC?",
          "o": [
            "75°",
            "115°",
            "205°",
            "105°"
          ],
          "a": 3,
          "e": "Co-interior at B is 180° − 65° = 115°; angles around B give 360° − 115° − 140° = 105° (matching 245° − 140° = 105°)."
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
