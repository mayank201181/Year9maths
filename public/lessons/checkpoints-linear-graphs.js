/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'linear-graphs';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Crossed Lines",
      "words": [
        [
          "Vertical line",
          "An up-and-down line where every point shares the same x-coordinate."
        ],
        [
          "Gradient",
          "The steepness of a straight line, found once single y is isolated."
        ],
        [
          "Decimal hours",
          "Dividing minutes by 60, so 1 hour 30 minutes equals 1.5 hours."
        ],
        [
          "Boundary line",
          "The straight line splitting a graph into two sides for an inequality."
        ]
      ],
      "qs": [
        {
          "q": "Why is the graph of x = 4 a vertical line rather than horizontal?",
          "o": [
            "Because its gradient equals 4",
            "Because points (4, 0), (4, 1), and (4, 2) stack vertically above x = 4",
            "Because the x-axis is vertical on a grid",
            "Because x = 4 crosses the y-axis at (0, 4)"
          ],
          "a": 1,
          "e": "Every point on x = 4 keeps x fixed at 4, stacking straight up vertically."
        },
        {
          "q": "What is the true gradient of 2y = 6x + 5, and how is 1 h 30 min written in hours?",
          "o": [
            "Gradient 6 and 1.3 hours",
            "Gradient 6 and 1.5 hours",
            "Gradient 3 and 1.3 hours",
            "Gradient 3 and 1.5 hours"
          ],
          "a": 3,
          "e": "Dividing by 2 gives y = 3x + 2.5 (gradient 3), and 30 minutes is half an hour (1.5 hours)."
        }
      ]
    },
    "plotting": {
      "title": "Explicit, implicit & HOY–VUX",
      "words": [
        [
          "Explicit form",
          "A linear equation with y isolated alone on one side."
        ],
        [
          "Implicit form",
          "A linear equation keeping x and y together on one side."
        ],
        [
          "Cover-up method",
          "Setting x = 0 for the y-intercept and y = 0 for the x-intercept."
        ],
        [
          "HOY",
          "Horizontal lines have zero gradient and equation y = k."
        ],
        [
          "VUX",
          "Vertical lines have undefined gradient and equation x = k."
        ]
      ],
      "qs": [
        {
          "q": "Using the cover-up method on 5x − 2y = 20, what are the x-intercept and y-intercept?",
          "o": [
            "(4, 0) and (0, −10)",
            "(4, 0) and (0, 10)",
            "(−10, 0) and (0, 4)",
            "(5, 0) and (0, −2)"
          ],
          "a": 0,
          "e": "Setting y = 0 gives 5x = 20 → (4, 0); setting x = 0 gives −2y = 20 → (0, −10)."
        },
        {
          "q": "Why did Quad warn about using the cover-up method on 3x − 2y = 0?",
          "o": [
            "Because the line is vertical and has no intercepts",
            "Because the line is horizontal and parallel to the x-axis",
            "Because both intercepts land at (0, 0), so you must pick another clean x-value",
            "Because cover-up only works when all coefficients are positive"
          ],
          "a": 2,
          "e": "Both x = 0 and y = 0 give (0, 0), so picking x = 2 gives a second clean point (2, 3)."
        }
      ]
    },
    "equation": {
      "title": "Finding y = mx + c & parallel lines",
      "words": [
        [
          "Gradient (m)",
          "Vertical rise divided by horizontal run: (y₂ − y₁) / (x₂ − x₁)."
        ],
        [
          "y-intercept (c)",
          "The y-value where a straight line crosses the y-axis at (0, c)."
        ],
        [
          "Rise before you Run",
          "Keep vertical change on top and horizontal change on the bottom."
        ],
        [
          "Parallel lines",
          "Straight lines sharing identical gradients (m₁ = m₂) with different y-intercepts."
        ],
        [
          "Undefined gradient",
          "A vertical line has zero horizontal run, causing division by zero."
        ]
      ],
      "qs": [
        {
          "q": "What is the equation of the straight line passing through (−2, 11) and (4, −7)?",
          "o": [
            "y = 3x + 5",
            "y = −3x + 5",
            "y = −3x − 5",
            "y = −3x + 11"
          ],
          "a": 1,
          "e": "Gradient m = (−7 − 11) / (4 − (−2)) = −18 / 6 = −3; substituting (4, −7) gives c = 5, so y = −3x + 5."
        },
        {
          "q": "Find the equation of the line parallel to 3x + 2y = 10 that passes through (4, 1).",
          "o": [
            "y = 3x − 11",
            "y = 3/2 x − 5",
            "y = −3/2 x + 5",
            "y = −3/2 x + 7"
          ],
          "a": 3,
          "e": "Rearranging gives y = −3/2 x + 5, so parallel gradient m = −3/2; substituting (4, 1) gives 1 = −6 + c → c = 7."
        }
      ]
    },
    "context": {
      "title": "Real-life graphs, rates & break-even",
      "words": [
        [
          "Fixed charge",
          "The starting y-intercept value when the horizontal variable equals zero."
        ],
        [
          "Rate of change",
          "The gradient, carrying vertical axis units per horizontal axis unit."
        ],
        [
          "Stationary",
          "A flat horizontal segment on a distance–time graph showing zero speed."
        ],
        [
          "Direct proportion",
          "A straight conversion line through (0, 0) following y = kx."
        ],
        [
          "Break-even point",
          "The intersection where two tariff lines cost the exact same amount."
        ]
      ],
      "qs": [
        {
          "q": "A water tank's volume is modelled by V = 180 − 12t (litres, minutes). What do 180 and −12 represent, and when is it empty?",
          "o": [
            "Starts at 180 L, drains at 12 L/min, empty after 15 minutes",
            "Starts at 12 L, fills at 180 L/min, full after 15 minutes",
            "Starts at 180 L, drains at 12 L/min, empty after 12 minutes",
            "Starts at 180 L, fills at 12 L/min, empty after 15 minutes"
          ],
          "a": 0,
          "e": "At t = 0, V = 180 L; gradient −12 means draining 12 L/min; setting V = 0 gives 12t = 180 → t = 15 minutes."
        },
        {
          "q": "A cyclist travels steadily from 10 km to 34 km away between 09:00 and 10:30. What is their constant speed?",
          "o": [
            "18.5 km/h",
            "24 km/h",
            "16 km/h",
            "12 km/h"
          ],
          "a": 2,
          "e": "Distance change is 34 − 10 = 24 km and time is 1 h 30 min = 1.5 h, so speed = 24 ÷ 1.5 = 16 km/h."
        }
      ]
    },
    "inequal": {
      "title": "Inequality regions & test points",
      "words": [
        [
          "Half-plane",
          "The entire 2D region on one side of a straight boundary line."
        ],
        [
          "Solid boundary",
          "Used for ≤ or ≥ to show points on the line are included."
        ],
        [
          "Dashed boundary",
          "Used for < or > to show points on the line are excluded."
        ],
        [
          "Test point",
          "One off-line point, usually (0, 0), substituted to identify the true side."
        ],
        [
          "Sign flip",
          "Dividing or multiplying an inequality by a negative number reverses its direction."
        ]
      ],
      "qs": [
        {
          "q": "For the inequality 2x + 3y < 10, how should the boundary be drawn, and which test point lies inside the region?",
          "o": [
            "Solid boundary; (3, 2) is inside",
            "Dashed boundary; (0, 0) is inside while (3, 2) is outside",
            "Dashed boundary; both (0, 0) and (3, 2) are inside",
            "Solid boundary; (0, 0) is inside"
          ],
          "a": 1,
          "e": "Strict < requires a dashed boundary; (0, 0) gives 0 < 10 (inside) while (3, 2) gives 12 < 10 (false, outside)."
        },
        {
          "q": "Why is the wanted region for 2x − y ≤ 4 ABOVE the line y = 2x − 4 rather than below?",
          "o": [
            "Because every ≤ inequality is always shaded above the line",
            "Because (0, 0) fails the inequality 0 ≤ 4",
            "Because vertical lines have no side below them",
            "Because testing (0, 0) gives 0 ≤ 4 (true), and dividing by −1 flips it to y ≥ 2x − 4"
          ],
          "a": 3,
          "e": "With a negative y term, rearranging divides by −1 and flips the sign to y ≥ 2x − 4, which matches (0, 0) being above."
        }
      ]
    },
    "regions": {
      "title": "Combined regions R & integer points",
      "words": [
        [
          "Feasible region R",
          "The overlap area where every inequality in a system holds true simultaneously."
        ],
        [
          "Integer lattice point",
          "A coordinate pair (x, y) where both x and y are whole numbers."
        ],
        [
          "Interior check",
          "Plugging a point inside shaded R to confirm each boundary's inequality symbol."
        ],
        [
          "Dashed-edge exclusion",
          "Lattice points sitting directly on a dashed boundary never count inside R."
        ]
      ],
      "qs": [
        {
          "q": "Region R is defined by x ≥ 1, y < 4, and y ≥ x. Why is (2, 3) inside R while (2, 4) is NOT?",
          "o": [
            "(2, 3) satisfies all three, whereas (2, 4) lies on the dashed boundary y = 4",
            "(2, 4) fails x ≥ 1",
            "(2, 4) fails y ≥ x",
            "Points with even coordinates are never included in R"
          ],
          "a": 0,
          "e": "At (2, 3): 2 ≥ 1, 3 < 4, and 3 ≥ 2 all hold; (2, 4) has y = 4, which fails strict y < 4."
        },
        {
          "q": "How many integer coordinate points (x, y) satisfy x ≥ 1, y ≤ 3, and y > x?",
          "o": [
            "4 points, including (1, 1)",
            "2 points: (1, 2) and (1, 3)",
            "3 points: (1, 2), (1, 3), and (2, 3)",
            "5 points, including (3, 3)"
          ],
          "a": 2,
          "e": "Since y > x is strict, (1, 1) and (3, 3) on the dashed line y = x are excluded, leaving only (1, 2), (1, 3), and (2, 3)."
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
