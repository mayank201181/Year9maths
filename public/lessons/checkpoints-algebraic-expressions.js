/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'algebraic-expressions';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "The Missing Middle Term",
      "words": [
        [
          "Perfect square",
          "A bracket multiplied by itself, which always produces a middle term."
        ],
        [
          "Counter-example",
          "One example that proves a statement false, such as x = 10 here."
        ],
        [
          "Uniform border",
          "A frame of equal width adding twice that width to each side."
        ],
        [
          "Subject of a formula",
          "The single letter isolated completely alone on one side."
        ]
      ],
      "qs": [
        {
          "q": "When Quad tests x = 10 to disprove Zoe's claim (x − 5)² = x² − 25, what values do the left and right sides give?",
          "o": [
            "Left is 75, right is 25",
            "Left is 25, right is 25",
            "Left is 25, right is 75",
            "Left is 5, right is 75"
          ],
          "a": 2,
          "e": "At x = 10, (10 − 5)² = 5² = 25 whereas 10² − 25 = 75, so they are not equal: the correct expansion is x² − 10x + 25."
        },
        {
          "q": "Why was Zoe's outer pool dimension wrong when she added 1 m only once for a uniform 1 m tiled path?",
          "o": [
            "Because paths are always subtracted from the pool length",
            "Because a border wraps both ends of each side, adding 2 m in total",
            "Because uniform borders only change the area, not the length",
            "Because you must multiply the length by 2 instead of adding"
          ],
          "a": 1,
          "e": "A uniform border of width w sits on both ends of each side, so outer dimensions are L + 2w and H + 2w."
        }
      ]
    },
    "expand": {
      "title": "Double brackets & special patterns",
      "words": [
        [
          "Binomial",
          "An algebraic expression containing two terms, such as x + 3."
        ],
        [
          "Distributive law",
          "Every term in the first bracket multiplies every term in the second."
        ],
        [
          "2 × 2 Area Grid",
          "A four-cell box for multiplying brackets safely without losing signs."
        ],
        [
          "FOIL",
          "First, Outer, Inner, Last: the four products of two binomials."
        ],
        [
          "Difference of Two Squares",
          "Two matching brackets with opposite signs cancel the middle: x² − a²."
        ],
        [
          "Protective brackets",
          "Brackets placed around a subtracted expansion so every sign inside flips."
        ]
      ],
      "qs": [
        {
          "q": "Expand and simplify (3x − 2)(2x − 5).",
          "o": [
            "6x² − 19x − 10",
            "6x² − 19x + 10",
            "6x² − 11x + 10",
            "5x² − 19x + 10"
          ],
          "a": 1,
          "e": "FOIL gives 6x² − 15x − 4x + 10 (negative × negative = positive), which simplifies to 6x² − 19x + 10."
        },
        {
          "q": "Expand and simplify (x + 4)² − (x − 3)(x + 3).",
          "o": [
            "8x + 7",
            "2x² + 8x + 25",
            "8x + 25",
            "25"
          ],
          "a": 2,
          "e": "Keep protective brackets: (x² + 8x + 16) − (x² − 9) = x² + 8x + 16 − x² + 9 = 8x + 25."
        }
      ]
    },
    "geometry": {
      "title": "Algebraic area & perimeter",
      "words": [
        [
          "Perimeter",
          "Total distance around the outside of a shape, linear in x."
        ],
        [
          "Push-out trick",
          "Pushing an L-shape's inward corner out matches its bounding rectangle's perimeter."
        ],
        [
          "Outer minus Inner",
          "Subtracting a cutout area wrapped in protective brackets from outer area."
        ],
        [
          "Border dimensions",
          "A uniform width w border adds 2w to both outer sides."
        ],
        [
          "Triangle area",
          "Half times base times perpendicular height; halve an even bracket first."
        ]
      ],
      "qs": [
        {
          "q": "A garden (x + 5) m by (x + 2) m has a patio x m by (x − 1) m inside. What is the simplified grass area?",
          "o": [
            "6x + 10 m²",
            "8x + 10 m²",
            "2x² + 6x + 10 m²",
            "x² + 8x + 10 m²"
          ],
          "a": 1,
          "e": "Garden (x² + 7x + 10) minus patio (x² − x) cancels x² and flips −(−x) to +x, leaving 8x + 10 m²."
        },
        {
          "q": "A right-angled triangle has base (2x + 6) cm and perpendicular height (x + 5) cm. What is its expanded area?",
          "o": [
            "2x² + 16x + 30 cm²",
            "x² + 8x + 30 cm²",
            "x² + 11x + 15 cm²",
            "x² + 8x + 15 cm²"
          ],
          "a": 3,
          "e": "Halving the even base bracket gives ½(2x + 6) = x + 3, then (x + 3)(x + 5) = x² + 8x + 15 cm²."
        }
      ]
    },
    "evaluate": {
      "title": "Indices, negatives & BIDMAS",
      "words": [
        [
          "BIDMAS",
          "Order of operations where indices act before unary negation and multiplication."
        ],
        [
          "Bracket Before You Bake",
          "Replace every letter with empty brackets before dropping in negative values."
        ],
        [
          "Even vs odd power",
          "Negative base to an even power is positive; odd power stays negative."
        ],
        [
          "Index scope",
          "A power acts only on the symbol or bracket immediately to its left."
        ],
        [
          "Zero power",
          "Any non-zero base to the power zero equals one: (−5)⁰ = 1."
        ]
      ],
      "qs": [
        {
          "q": "When x = −3, what are the values of −x² and (2x)²?",
          "o": [
            "−9 and 36",
            "9 and 36",
            "−9 and 18",
            "9 and −36"
          ],
          "a": 0,
          "e": "Indices act first so −x² = −((−3)²) = −9, while brackets group 2x first so (2x)² = (−6)² = 36."
        },
        {
          "q": "Evaluate 3x² − 5x − 4 when x = −2.",
          "o": [
            "−2",
            "22",
            "18",
            "−26"
          ],
          "a": 2,
          "e": "Substitute with brackets: 3(−2)² − 5(−2) − 4 = 3(4) + 10 − 4 = 12 + 10 − 4 = 18."
        }
      ]
    },
    "factorise": {
      "title": "Factorising: HCF, quadratics & DOTS",
      "words": [
        [
          "Factorising",
          "Reversing expanding to write a sum or difference as a product."
        ],
        [
          "Highest Common Factor",
          "Largest shared number and lowest shared power of each common letter."
        ],
        [
          "Monic quadratic",
          "A quadratic x² + bx + c whose x² coefficient is one."
        ],
        [
          "Sum and product",
          "For x² + bx + c, find integers multiplying to c and adding to b."
        ],
        [
          "Sum of two squares",
          "An expression like x² + 9 does not factorise over real numbers."
        ]
      ],
      "qs": [
        {
          "q": "Factorise 12x³y − 18x²y² completely.",
          "o": [
            "6xy(2x² − 3y)",
            "3x²y(4x − 6y)",
            "6x²y(2x − 3y)",
            "6x²y(2x − 3)"
          ],
          "a": 2,
          "e": "The HCF of 12 and 18 is 6, and lowest shared powers are x² and y, giving 6x²y(2x − 3y)."
        },
        {
          "q": "Factorise x² − 3x − 28 completely.",
          "o": [
            "(x − 7)(x + 4)",
            "(x + 7)(x − 4)",
            "(x − 14)(x + 2)",
            "(x − 7)(x − 4)"
          ],
          "a": 0,
          "e": "The integers −7 and +4 multiply to −28 and add to −3, giving (x − 7)(x + 4)."
        }
      ]
    },
    "rearrange": {
      "title": "Rearranging formulae (C–F–D)",
      "words": [
        [
          "Changing the subject",
          "Rearranging a formula so a chosen letter stands alone on one side."
        ],
        [
          "Inverse operations",
          "Opposite actions undone in reverse BIDMAS order to isolate a letter."
        ],
        [
          "Clear fractions first",
          "Multiply out any denominator first before isolating the target letter."
        ],
        [
          "Divide before rooting",
          "Isolate the squared letter first before taking a square root."
        ],
        [
          "C–F–D",
          "Collect subject terms, Factorise the subject out, then Divide by the bracket."
        ]
      ],
      "qs": [
        {
          "q": "Make r the subject of A = πr² (for r > 0).",
          "o": [
            "r = √A / π",
            "r = A / √π",
            "r = √(A / π)",
            "r = (A / π)²"
          ],
          "a": 2,
          "e": "Divide both sides by π first to get r² = A / π, then take the square root: r = √(A / π)."
        },
        {
          "q": "Make t the subject of y = 4t + mt − 7.",
          "o": [
            "t = (y − 7) / (4 + m)",
            "t = (y + 7) / (4 + m)",
            "t = (y + 7 − mt) / 4",
            "t = (y + 7) / (4m)"
          ],
          "a": 1,
          "e": "Add 7 to collect t-terms (y + 7 = 4t + mt), factorise t(4 + m), then divide by (4 + m)."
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
