/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'pythagoras-trigonometry';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Right Angle, Wrong Side",
      "words": [
        [
          "Hypotenuse (H)",
          "The longest side of a right-angled triangle, always directly opposite 90°."
        ],
        [
          "Square, add, then root",
          "Never split roots across addition: √(3² + 4²) equals √25, which is 5."
        ],
        [
          "DEG mode",
          "Degrees mode on a calculator, required for all Year 9 trigonometry."
        ],
        [
          "Shorter leg",
          "A perpendicular side found by subtracting squares, never adding them."
        ]
      ],
      "qs": [
        {
          "q": "A right-angled triangle rests flat like a roof with the 90° angle at the top peak. What is the bottom side?",
          "o": [
            "Always the adjacent side because it is horizontal",
            "The hypotenuse, because it sits directly opposite the 90° angle",
            "The opposite side for both acute angles",
            "A shorter perpendicular leg"
          ],
          "a": 1,
          "e": "Shooting an arrow straight across from the 90° box always lands on the hypotenuse, even at the bottom."
        },
        {
          "q": "Why was Zoe's shortcut √(3² + 4²) = 3 + 4 = 7 wrong?",
          "o": [
            "You must square first, add second, and square-root last to get √(9 + 16) = 5",
            "You should multiply 3 × 4 = 12 before taking the square root",
            "You must subtract 4² − 3² instead of adding",
            "Pythagoras' theorem only works for decimals, not whole numbers"
          ],
          "a": 0,
          "e": "3² + 4² = 9 + 16 = 25, and √25 = 5; square roots never cancel across a plus sign."
        }
      ]
    },
    "labels": {
      "title": "Labelling H, O & A",
      "words": [
        [
          "Hypotenuse (H)",
          "The side directly across from the 90° box, always the longest side."
        ],
        [
          "Opposite (O)",
          "The side directly across from marked acute angle θ, never touching it."
        ],
        [
          "Adjacent (A)",
          "The remaining side beside θ, connecting angle θ to the 90° box."
        ],
        [
          "Complementary angles",
          "Two acute angles in a right triangle that always add to 90°."
        ],
        [
          "Perpendicular (⊥)",
          "Two lines or sides meeting cleanly at a 90° right angle."
        ]
      ],
      "qs": [
        {
          "q": "In triangle ABC (∠B = 90°, AB = 8 cm, BC = 6 cm, AC = 10 cm), what happens when you switch from ∠A to ∠C?",
          "o": [
            "All three side labels H, O, and A rotate clockwise",
            "Hypotenuse AC changes to 8 cm while BC stays opposite",
            "Hypotenuse AC stays fixed at 10 cm, while Opposite and Adjacent swap places",
            "Opposite and Adjacent stay fixed because the triangle did not move"
          ],
          "a": 2,
          "e": "AC is always opposite 90° (hypotenuse), while BC and AB swap between opposite and adjacent."
        },
        {
          "q": "Rotated triangle PQR has ∠Q = 90°, PQ = 5 cm, QR = 12 cm, and PR = 13 cm. Relative to ∠R, what are H, O, and A?",
          "o": [
            "H = 13 cm, O = 12 cm, A = 5 cm",
            "H = 12 cm, O = 5 cm, A = 13 cm",
            "H = 13 cm, O = 5 cm, A = 12 cm",
            "H = 5 cm, O = 12 cm, A = 13 cm"
          ],
          "a": 2,
          "e": "Opposite ∠Q (90°) is PR = 13 cm (H); across from ∠R is PQ = 5 cm (O); beside ∠R is QR = 12 cm (A)."
        }
      ]
    },
    "pythag": {
      "title": "Pythagoras: add or subtract?",
      "words": [
        [
          "Pythagoras' theorem",
          "In any right-angled triangle with hypotenuse c, a² + b² = c²."
        ],
        [
          "Finding hypotenuse",
          "Hypotenuse is huge: add squares then root, c = √(a² + b²)."
        ],
        [
          "Finding shorter leg",
          "Subtract known leg squared from hypotenuse squared: a = √(c² − b²)."
        ],
        [
          "Pythagorean triple",
          "Three whole numbers forming a right triangle, like (3, 4, 5) or (5, 12, 13)."
        ],
        [
          "Converse of Pythagoras",
          "Testing whether a² + b² = c² to prove if a triangle has 90°."
        ]
      ],
      "qs": [
        {
          "q": "A right-angled triangle has perpendicular legs 5 cm and 9 cm. What is the hypotenuse to 1 decimal place?",
          "o": [
            "7.5 cm",
            "10.3 cm",
            "14.0 cm",
            "106.0 cm"
          ],
          "a": 1,
          "e": "Finding the hypotenuse means adding squares: c² = 25 + 81 = 106, so c = √106 = 10.2956… ≈ 10.3 cm."
        },
        {
          "q": "Using the converse of Pythagoras, is a triangle with sides 5 cm, 6 cm, and 8 cm right-angled?",
          "o": [
            "Yes, because 5 + 6 > 8",
            "Yes, because 5² + 6² = 64 = 8²",
            "No, because 5² + 6² = 61, which does not equal 8² (64)",
            "No, because right triangles must have all even side lengths"
          ],
          "a": 2,
          "e": "Comparing a² + b² with longest side c² gives 25 + 36 = 61 ≠ 64, so the triangle is not right-angled."
        }
      ]
    },
    "problems": {
      "title": "Pythagoras in 2D problems",
      "words": [
        [
          "Isosceles height",
          "Halve the base first, then subtract squares to find perpendicular height h."
        ],
        [
          "Coordinate distance",
          "Apply Pythagoras to horizontal step dx and vertical step dy: d = √(dx² + dy²)."
        ],
        [
          "Rhombus diagonals",
          "Perpendicular diagonals bisect each other, so halve both before applying Pythagoras."
        ],
        [
          "Full precision",
          "Keep unrounded calculator values during multi-step problems; round only at the end."
        ]
      ],
      "qs": [
        {
          "q": "An isosceles triangle has two equal sides of 10 cm and a base of 12 cm. What are its height h and area?",
          "o": [
            "h = 8 cm and Area = 48 cm²",
            "h = 8 cm and Area = 24 cm²",
            "h = 6 cm and Area = 36 cm²",
            "h = 15.6 cm and Area = 93.7 cm²"
          ],
          "a": 0,
          "e": "Halving the base gives 6 cm, so h = √(10² − 6²) = √64 = 8 cm, and Area = ½ × 12 × 8 = 48 cm²."
        },
        {
          "q": "What is the straight-line distance between coordinates A(1, 2) and B(7, 10)?",
          "o": [
            "8 units",
            "10 units",
            "14 units",
            "100 units"
          ],
          "a": 1,
          "e": "dx = 7 − 1 = 6 and dy = 10 − 2 = 8, so d = √(6² + 8²) = √(36 + 64) = √100 = 10."
        }
      ]
    },
    "sohcahtoa": {
      "title": "Similarity & SOH · CAH · TOA",
      "words": [
        [
          "Similar triangles (AAA)",
          "Right triangles sharing acute angle θ have identical side ratios regardless of size."
        ],
        [
          "SOH (Sine)",
          "sin θ = Opposite ÷ Hypotenuse, always strictly between 0 and 1."
        ],
        [
          "CAH (Cosine)",
          "cos θ = Adjacent ÷ Hypotenuse, always strictly between 0 and 1."
        ],
        [
          "TOA (Tangent)",
          "tan θ = Opposite ÷ Adjacent; can be below 1, equal 1, or above 1."
        ],
        [
          "Exact trig ratios",
          "Simplified fractions read straight from triangle sides without needing a calculator."
        ]
      ],
      "qs": [
        {
          "q": "Why does sin 30° equal 0.5 in EVERY right-angled triangle containing a 30° angle?",
          "o": [
            "Because every 30° right triangle must have hypotenuse 10 cm",
            "Because all 30°-60°-90° triangles are similar, so scale factor k cancels in (kO)/(kH)",
            "Because 30 divided by 60 equals 0.5 for every angle",
            "Because sin θ always equals half of the hypotenuse"
          ],
          "a": 1,
          "e": "Enlarging by k scales both O and H by k, so (kO)/(kH) = O/H stays constant at 0.5."
        },
        {
          "q": "In a 5–12–13 right-angled triangle where angle θ sits opposite the 5 cm side, what is tan θ?",
          "o": [
            "5/13",
            "12/13",
            "12/5",
            "5/12"
          ],
          "a": 3,
          "e": "Relative to θ, H = 13, O = 5, and A = 12, so TOA gives tan θ = O/A = 5/12."
        }
      ]
    },
    "trigcalc": {
      "title": "Missing lengths & inverse trig",
      "words": [
        [
          "High → Multiply",
          "Unknown x on top of the fraction means multiply: x = H × sin θ."
        ],
        [
          "Low → Divide",
          "Unknown x on the bottom means swap and divide: x = O ÷ sin θ."
        ],
        [
          "ANS key",
          "Calculator memory key keeping full accuracy between multi-step triangles."
        ],
        [
          "Inverse trig (sin⁻¹)",
          "Undoes sine via SHIFT + sin to find an angle, never 1 ÷ sin."
        ]
      ],
      "qs": [
        {
          "q": "In a right-angled triangle with opposite side 9 cm and angle 35°, how do you find the hypotenuse y?",
          "o": [
            "y = 9 × sin(35°) = 5.2 cm",
            "y = 9 ÷ sin(35°) = 15.7 cm",
            "y = sin(35°) ÷ 9 = 0.1 cm",
            "y = 9 ÷ cos(35°) = 11.0 cm"
          ],
          "a": 1,
          "e": "From sin 35° = 9 / y, unknown y is on the bottom, so swap and divide: y = 9 ÷ sin(35°) = 15.7 cm (> 9)."
        },
        {
          "q": "Extension: If sin θ = 7 / 11, which step correctly finds angle θ to 1 decimal place?",
          "o": [
            "θ = 1 ÷ sin(7 / 11) = 1.7°",
            "sin θ = 39.5°",
            "θ = sin⁻¹(7 / 11) = 39.5°",
            "θ = 7 × sin(11°) = 1.3°"
          ],
          "a": 2,
          "e": "Press SHIFT + sin for inverse sine: θ = sin⁻¹(7 / 11) = 39.5° (write θ = 39.5°, never sin θ = 39.5°)."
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
