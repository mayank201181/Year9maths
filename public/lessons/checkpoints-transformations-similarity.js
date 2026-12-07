/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'transformations-similarity';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Out of Proportion",
      "words": [
        [
          "Vertical line x = 3",
          "A straight line going up and down through (3, 0); y = 3 is horizontal."
        ],
        [
          "Column vector (dx, dy)",
          "Stacked pair telling how far right or left (top) and up or down (bottom)."
        ],
        [
          "Scale factor k",
          "Image length divided by object length; a fraction between 0 and 1 shrinks shapes."
        ],
        [
          "Congruent vs similar",
          "Congruent shapes are exact clones; similar shapes share equal angles with scaled sides."
        ]
      ],
      "qs": [
        {
          "q": "Which statement fixes BOTH of Zoe's first two blunders from the grid board?",
          "o": [
            "x = 3 is vertical through (3, 0); write translation by column vector (4, −2)",
            "x = 3 is horizontal through (0, 3); write move by column vector (4, 2)",
            "x = 3 is vertical through (0, 3); write translation by column vector (−4, 2)",
            "y = 3 is vertical through (3, 0); write slide by vector (4, −2)"
          ],
          "a": 0,
          "e": "x = 3 is vertical passing through (3, 0), and exams require the single transformation name plus column vector (4, −2)."
        },
        {
          "q": "If a shape shrinks to half its size, what is its scale factor, and what does AAA prove for two triangles?",
          "o": [
            "Scale factor 2; AAA proves congruence",
            "Scale factor ½; AAA proves congruence",
            "Scale factor ½; AAA proves similarity only",
            "Scale factor −2; AAA proves similarity only"
          ],
          "a": 2,
          "e": "Scale factor is image ÷ object = ½ when a shape shrinks to half size, and equal angles (AAA) prove similarity only."
        }
      ]
    },
    "reftrans": {
      "title": "Reflections & translations",
      "words": [
        [
          "Mirror line",
          "The straight line a reflection flips across, keeping equal perpendicular distances on both sides."
        ],
        [
          "Diagonal y = x",
          "Mirror line that swaps coordinates directly, mapping (x, y) to (y, x)."
        ],
        [
          "Orientation",
          "The clockwise or anticlockwise order of vertices; reflections reverse it while translations keep it."
        ],
        [
          "Translation",
          "A rigid slide moving every vertex identically by one column vector without turning."
        ],
        [
          "Inverse vector",
          "Negating both vector components to slide an image straight back to the original."
        ]
      ],
      "qs": [
        {
          "q": "Point P(4, −1) is reflected in vertical line x = 1 to P′, then P′ is reflected in y = x to P″. What are P′ and P″?",
          "o": [
            "P′(4, 3) and P″(3, 4)",
            "P′(−2, −1) and P″(−1, −2)",
            "P′(−2, 1) and P″(1, −2)",
            "P′(2, −1) and P″(−1, 2)"
          ],
          "a": 1,
          "e": "Across x = 1, y stays −1 and 4 is 3 right of 1 so x′ = 1 − 3 = −2, giving P′(−2, −1); reflecting in y = x swaps to P″(−1, −2)."
        },
        {
          "q": "Shape A has top vertex (−2, 3) and translated Shape B has matching top vertex (4, −1). What vector maps A to B, and what maps B back to A?",
          "o": [
            "(2, 2) from A to B; (−2, −2) from B to A",
            "(−6, 4) from A to B; (6, −4) from B to A",
            "(6, −2) from A to B; (−6, 2) from B to A",
            "(6, −4) from A to B; (−6, 4) from B to A"
          ],
          "a": 3,
          "e": "Subtract Image − Object: dx = 4 − (−2) = +6 and dy = −1 − 3 = −4, giving (6, −4); negate both for the inverse (−6, 4)."
        }
      ]
    },
    "rotation": {
      "title": "Rotations & the L-arm method",
      "words": [
        [
          "Centre of rotation",
          "The fixed pivot point around which every vertex turns along a circular arc."
        ],
        [
          "90° ACW about (0, 0)",
          "Turns (x, y) to (−y, x); identical to a 270° clockwise turn."
        ],
        [
          "90° CW about (0, 0)",
          "Turns (x, y) to (y, −x); identical to a 270° anticlockwise turn."
        ],
        [
          "L-arm vector method",
          "Find vector from centre C, rotate it with origin rules, then add to C."
        ],
        [
          "R–A–D–C checklist",
          "Three marks: state rotation, angle and direction (except 180°), and centre coordinates."
        ]
      ],
      "qs": [
        {
          "q": "Rotate A(4, 2) by 90° clockwise about centre C(1, 1) using the L-arm method. Where does A′ land?",
          "o": [
            "A′(2, −2)",
            "A′(0, 4)",
            "A′(5, −1)",
            "A′(2, −4)"
          ],
          "a": 0,
          "e": "Vector CA = (3, 1); under 90° CW (dx, dy) → (dy, −dx) it becomes (1, −3); add back to C(1, 1) to get (2, −2)."
        },
        {
          "q": "Point P(5, 4) is rotated 180° about C(2, 1) to P′(−1, −2). Why does 180° need no direction, and how can you check C?",
          "o": [
            "Clockwise and anticlockwise 180° match, and C is the difference P − P′",
            "Clockwise and anticlockwise 180° match, and C is the midpoint of P and P′",
            "180° always rotates about (0, 0), and C is halfway to the y-axis",
            "180° reverses orientation like a reflection, and C lies on y = x"
          ],
          "a": 1,
          "e": "A 180° half-turn gives the same result either way, and the midpoint ((5 − 1)/2, (4 − 2)/2) = (2, 1) always gives centre C."
        }
      ]
    },
    "enlarge": {
      "title": "Integer & fractional enlargements",
      "words": [
        [
          "Enlargement",
          "Scales every length by factor k from centre C, keeping angles equal and sides parallel."
        ],
        [
          "Fractional scale factor",
          "A value 0 < k < 1 that shrinks the image closer to centre C."
        ],
        [
          "Centre of enlargement",
          "The fixed point where straight ray lines through corresponding vertices all intersect."
        ],
        [
          "Ray lines",
          "Straight lines through corresponding vertex pairs (A–A′, B–B′) that intersect at centre C."
        ],
        [
          "E–S–C checklist",
          "Describe an enlargement fully: state enlargement, scale factor k, and centre coordinates."
        ]
      ],
      "qs": [
        {
          "q": "Point A(3, 5) is enlarged by scale factor 3 from centre C(1, 2). What are the coordinates of A′?",
          "o": [
            "A′(9, 15)",
            "A′(9, 14)",
            "A′(7, 11)",
            "A′(6, 9)"
          ],
          "a": 2,
          "e": "Vector CA = (2, 3); multiply by 3 to get (6, 9); add back onto centre C(1, 2) (not A!) to land at (7, 11)."
        },
        {
          "q": "Enlarge B(9, 10) by fractional scale factor ⅓ from centre C(3, 1), and compare a 4 cm square enlarged by k = 3.",
          "o": [
            "B′(3, 3.3); square area triples from 16 to 48 cm²",
            "B′(5, 4); square perimeter triples (48 cm) and area scales by 9 (144 cm²)",
            "B′(11, 13); square area scales by 6 (96 cm²)",
            "B′(5, 4); both perimeter and area triple to 48"
          ],
          "a": 1,
          "e": "Vector CB = (6, 9) divided by 3 is (2, 3), added to C(3, 1) gives B′(5, 4); for k = 3, perimeter × 3 and area × 3² = 9."
        }
      ]
    },
    "congruence": {
      "title": "Proving triangle congruence",
      "words": [
        [
          "Congruent (≡)",
          "Shapes with the exact same shape and size; mapped by rigid moves."
        ],
        [
          "Included angle",
          "The angle trapped directly between two known sides, required for SAS."
        ],
        [
          "RHS condition",
          "Right angle, equal hypotenuses opposite 90°, and one other equal side pair."
        ],
        [
          "AAA trap",
          "Three equal angles prove similarity only because triangle size can still scale."
        ],
        [
          "ASS / SSA trap",
          "Non-included angle fails congruence by forming two different triangles unless 90°."
        ]
      ],
      "qs": [
        {
          "q": "In △PQR and △XYZ, PQ = XY = 7 cm, ∠Q = ∠Y = 90°, and PR = XZ = 11 cm. Which congruence condition applies, and why not SAS?",
          "o": [
            "SAS, because two sides and a 90° angle are equal",
            "ASA, because two sides fix the other angles",
            "SSS, because Pythagoras forces all three sides to be 11 cm",
            "RHS, because 11 cm is the hypotenuse opposite 90° (not trapped between 7 and 11)"
          ],
          "a": 3,
          "e": "∠Q = ∠Y = 90° (R), PR = XZ = 11 cm sit opposite 90° as hypotenuses (H), and PQ = XY = 7 cm (S) — giving RHS, not SAS."
        },
        {
          "q": "Which list contains ONLY valid triangle congruence conditions?",
          "o": [
            "SSS, SAS, ASA (or AAS), and RHS",
            "SSS, SAS, AAA, and RHS",
            "SSS, ASS, ASA, and RHS",
            "AAA, SAS, AAS, and SSA"
          ],
          "a": 0,
          "e": "The ONLY four valid triangle congruence conditions are SSS, SAS (included angle), ASA/AAS, and RHS; AAA and ASS/SSA fail."
        }
      ]
    },
    "similarity": {
      "title": "Similar shapes & nested triangles",
      "words": [
        [
          "Similar polygons",
          "Shapes with equal corresponding angles and corresponding sides in one constant ratio."
        ],
        [
          "Linear scale factor k",
          "Target length divided by its matching corresponding length on the known shape."
        ],
        [
          "Corresponding sides",
          "Matching sides sitting opposite equal angles on two similar shapes."
        ],
        [
          "Nested triangles",
          "A parallel line inside a triangle creating a small top triangle similar to the whole."
        ],
        [
          "Scale drawing (1 : 50)",
          "Blueprint similar to a real building where all angles match and walls scale by 50."
        ]
      ],
      "qs": [
        {
          "q": "Triangles ABC and DEF are similar with AB = 6 cm, BC = 9 cm, and matching side DE = 15 cm. What is EF?",
          "o": [
            "18 cm",
            "21 cm",
            "22.5 cm",
            "24 cm"
          ],
          "a": 2,
          "e": "Linear scale factor k = DE ÷ AB = 15 ÷ 6 = 2.5, so EF = 9 × 2.5 = 22.5 cm."
        },
        {
          "q": "In nested triangles with a parallel crossbar of 6 cm, the top left side is 4 cm and the lower left segment is 2 cm. What is the full large base?",
          "o": [
            "3 cm, using scale factor 2 ÷ 4 = 0.5",
            "9 cm, using full outer side 4 + 2 = 6 cm so k = 6 ÷ 4 = 1.5",
            "12 cm, using scale factor 4 ÷ 2 = 2",
            "8 cm, adding 2 cm to the 6 cm crossbar"
          ],
          "a": 1,
          "e": "Always compare the small top triangle to the WHOLE big triangle: full left side is 4 + 2 = 6 cm, giving k = 6 ÷ 4 = 1.5 and base 6 × 1.5 = 9 cm."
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
