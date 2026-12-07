/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'probability-statistics';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Against the Odds",
      "words": [
        [
          "Estimated mean",
          "Divide total fx by total frequency, never by the number of rows."
        ],
        [
          "Probability format",
          "Write as a fraction, decimal, or percentage between 0 and 1."
        ],
        [
          "Venn overlap",
          "Fill the shared middle first so nobody is counted twice."
        ],
        [
          "Upper boundary",
          "The ceiling of a class interval where cumulative frequency is plotted."
        ]
      ],
      "qs": [
        {
          "q": "Why was Zoe's grouped mean of 230 minutes immediately impossible?",
          "o": [
            "Because 920 is not divisible by 4",
            "Because every runner finished under 40 minutes and she divided by 4 rows instead of 40 students",
            "Because grouped tables can never produce a mean",
            "Because the modal class was greater than 230"
          ],
          "a": 1,
          "e": "Dividing ∑fx = 920 by total frequency 40 gives 23 minutes, inside the 0–40 minute range."
        },
        {
          "q": "Why did adding 18 Music plus 15 Art give 33 in Zoe's class of 30?",
          "o": [
            "Because 3 students were absent",
            "Because 18 + 15 actually equals 30",
            "Because the 7 students taking both subjects were counted twice",
            "Because Music and Art cannot overlap on a Venn diagram"
          ],
          "a": 2,
          "e": "Subtracting the 7 students in both avoids double-counting: 11 + 7 + 8 = 26, leaving 4 neither."
        }
      ]
    },
    "prob": {
      "title": "Probability & relative frequency",
      "words": [
        [
          "Theoretical probability",
          "Favourable outcomes divided by total equally likely outcomes."
        ],
        [
          "Complementary event",
          "Probability an event does not happen equals 1 minus P(A)."
        ],
        [
          "Expected frequency",
          "Trials n multiplied by probability p, written as a count."
        ],
        [
          "Relative frequency",
          "Experimental probability equal to successes divided by total trials."
        ],
        [
          "Law of Large Numbers",
          "More experimental trials give a closer, more reliable probability estimate."
        ]
      ],
      "qs": [
        {
          "q": "Lucas gets 155 Reds in 500 spins (0.31) while Maya gets 6 Reds in 10 spins (0.6). How many Reds should you expect in 200 future spins?",
          "o": [
            "62 Reds using Lucas's more reliable estimate",
            "120 Reds using Maya's estimate",
            "62/200 as a fraction",
            "155 Reds because Lucas spun 500 times"
          ],
          "a": 0,
          "e": "Lucas ran far more trials (500 vs 10), so 200 × 0.31 = 62 Reds is the best expected count."
        },
        {
          "q": "A fair coin lands on Heads five times in a row (HHHHH). What is P(Tails) on the 6th flip?",
          "o": [
            "Greater than 0.5 because Tails is overdue",
            "Less than 0.5 because Heads is on a streak",
            "1.0 because six Heads in a row is impossible",
            "0.5 because a fair coin has zero memory"
          ],
          "a": 3,
          "e": "Thinking Tails is overdue is the Gambler's Fallacy; every fair flip stays 0.5."
        }
      ]
    },
    "combined": {
      "title": "Sample spaces, tables & Venns",
      "words": [
        [
          "Sample space diagram",
          "A 2D grid listing all m × n equally likely pairs."
        ],
        [
          "Two-way table",
          "A table sorting data by two categories with row and column totals."
        ],
        [
          "Intersection (A ∩ B)",
          "Elements belonging to BOTH set A and set B."
        ],
        [
          "Union (A ∪ B)",
          "Elements belonging to set A, set B, or both circles."
        ],
        [
          "Complement (A')",
          "Everything outside set A inside the universal set ξ."
        ]
      ],
      "qs": [
        {
          "q": "Rolling two fair 6-sided dice creates 36 ordered pairs. What is P(sum ≥ 10)?",
          "o": [
            "3/36 = 1/12",
            "6/36 = 1/6",
            "10/36 = 5/18",
            "4/36 = 1/9"
          ],
          "a": 1,
          "e": "The six pairs summing to 10, 11, or 12 are (4,6), (5,5), (6,4), (5,6), (6,5), (6,6), giving 6/36 = 1/6."
        },
        {
          "q": "In a group of 30 students, 18 take Maths (M), 15 take Physics (P), and 7 take both. What is P(M ∪ P)?",
          "o": [
            "26/30 = 13/15",
            "7/30",
            "33/30 = 11/10",
            "4/30 = 2/15"
          ],
          "a": 0,
          "e": "11 Maths only + 7 both + 8 Physics only = 26 students in M ∪ P, so 26/30 = 13/15."
        }
      ]
    },
    "grouped": {
      "title": "Grouped data, quartiles & stems",
      "words": [
        [
          "Class midpoint",
          "Halfway value of an interval: lower plus upper divided by 2."
        ],
        [
          "Modal class",
          "The entire class interval with the highest frequency, not its count."
        ],
        [
          "Median class",
          "The interval containing the middle (N + 1) ÷ 2 value."
        ],
        [
          "Interquartile range (IQR)",
          "UQ minus LQ; spread of the middle 50%, ignoring outliers."
        ],
        [
          "Stem-and-leaf Key",
          "Essential legend showing how stem and leaf combine into values."
        ]
      ],
      "qs": [
        {
          "q": "A grouped table has total frequency ∑f = 40 and ∑fx = 920 across 4 classes (0 to 40 min). What is the estimated mean?",
          "o": [
            "230 minutes",
            "25 minutes",
            "23 minutes",
            "16 minutes"
          ],
          "a": 2,
          "e": "Divide ∑fx by total frequency ∑f: 920 ÷ 40 = 23 minutes (well inside 0–40 min)."
        },
        {
          "q": "For the 11 ordered quiz scores 12, 15, 18, 19, 22, 24, 27, 29, 31, 34, 38, what is the IQR?",
          "o": [
            "26",
            "24",
            "18",
            "13"
          ],
          "a": 3,
          "e": "Median is 24, lower quartile is 18, upper quartile is 31, so IQR = 31 − 18 = 13."
        }
      ]
    },
    "scatter": {
      "title": "Scatter plots & lines of best fit",
      "words": [
        [
          "Positive correlation",
          "As x increases, y tends to increase upward left to right."
        ],
        [
          "Outlier",
          "A data point lying far away from the general trend."
        ],
        [
          "Line of best fit",
          "One straight balanced ruler line ignoring outliers, not forced through (0, 0)."
        ],
        [
          "Interpolation",
          "Reliable prediction made inside the plotted range of x-values."
        ],
        [
          "Extrapolation",
          "Unreliable prediction extending outside the plotted data range."
        ]
      ],
      "qs": [
        {
          "q": "A study-hours scatter graph covers 1 to 9 hours with line of best fit y = 5x + 2. What is the predicted score at x = 5 hours, and why is x = 20 unreliable?",
          "o": [
            "27 marks; x = 20 is unreliable extrapolation far outside 1–9 hours",
            "25 marks; x = 20 is reliable interpolation",
            "27 marks; x = 20 is unreliable because the line skips (0, 0)",
            "102 marks; x = 5 is unreliable extrapolation"
          ],
          "a": 0,
          "e": "At x = 5 (inside 1–9), y = 5(5) + 2 = 27 is interpolation; x = 20 is extrapolation outside the data range."
        },
        {
          "q": "Why does strong positive correlation between ice-cream sales and sunglasses sales NOT prove causation?",
          "o": [
            "Because scatter diagrams can only show negative correlation",
            "Because hot sunny weather is a hidden third factor driving both",
            "Because the line of best fit must pass through (0, 0)",
            "Because correlation is always caused by outliers"
          ],
          "a": 1,
          "e": "Correlation does not imply causation — hot sunny weather drives both ice-cream and sunglasses sales up."
        }
      ]
    },
    "cumfreq": {
      "title": "Cumulative frequency & box plots",
      "words": [
        [
          "Cumulative frequency",
          "A running total of frequencies plotted at upper class boundaries."
        ],
        [
          "Quartile readings",
          "Read LQ at 0.25N, Median at 0.50N, and UQ at 0.75N."
        ],
        [
          "More than k rule",
          "Read cumulative frequency at k, then subtract from total N."
        ],
        [
          "Box plot",
          "Five-number summary (Min, LQ, Median, UQ, Max) splitting data into 25% quarters."
        ],
        [
          "M.I.C. Check",
          "Compare Median (average) and IQR (consistency), both stated in context."
        ]
      ],
      "qs": [
        {
          "q": "On a cumulative frequency curve for N = 80 students, UQ = 62 marks (at CF = 60). How many students scored MORE than 62 marks?",
          "o": [
            "60 students",
            "62 students",
            "20 students",
            "18 students"
          ],
          "a": 2,
          "e": "CF = 60 scored 62 or less, so 80 − 60 = 20 students (25%) scored more than 62."
        },
        {
          "q": "Group B has Median 64 and IQR 14, while Group A has Median 52 and IQR 22. Which M.I.C. comparison is fully correct?",
          "o": [
            "Group B scored higher on average, and Group A is more consistent",
            "Group A scored higher on average because its IQR is bigger",
            "Both groups performed identically because every box plot has 4 sections",
            "Group B scored higher on average (64 vs 52) and was more consistent (smaller IQR 14 vs 22)"
          ],
          "a": 3,
          "e": "Higher median (64 > 52) means higher average score; smaller IQR (14 < 22) means more consistent scores."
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
