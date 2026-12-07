/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Balance scale", "An equation stays equal when you perform the same valid step on both sides."],
        ["Negative flip rule", "Multiplying or dividing an inequality by a negative number reverses the inequality sign."],
        ["Two quadratic roots", "Both a positive number and its negative square to give the same positive value."],
        ["Multiply every term", "To clear a denominator, multiply every single term on both sides, including integers."]
      ],
      qs: [
        {
          q: "Zoe solves −3x > 12 by dividing both sides by −3 and writes x > −4. Why is her answer wrong?",
          o: [
            "Dividing by a negative flips the inequality sign, so the answer is x < −4",
            "You should have added 3 to both sides instead of dividing by −3",
            "Twelve divided by −3 equals +4, not −4",
            "Inequalities never have negative numbers in their solutions"
          ],
          a: 0,
          e: "Testing x = 0 gives −3(0) = 0 > 12 (false), proving dividing by −3 flips > to <, giving x < −4."
        },
        {
          q: "What error happens if you solve x² = 5x by dividing both sides by x?",
          o: [
            "You change the coefficient of x from 5 to 25",
            "You get a negative answer instead of a positive answer",
            "You silently lose the solution x = 0",
            "You turn the equation into an inequality"
          ],
          a: 2,
          e: "Dividing by x deletes x = 0; instead rearrange to x² − 5x = 0 and factorise x(x − 5) = 0 to keep x = 0 and x = 5."
        }
      ]
    },
    linear: {
      title: "Linear equations & fractions",
      words: [
        ["Linear equation", "An equation where the unknown letter appears only to the power 1."],
        ["LCM", "Lowest Common Multiple; multiply every term by it to clear all denominators at once."],
        ["Protective brackets", "Brackets placed around multi-term numerators so a minus sign distributes to every term."],
        ["Identity", "An equation that is true for every possible value of the unknown."],
        ["Substitution check", "Plugging your final answer back into both original sides to catch sign slips."]
      ],
      qs: [
        {
          q: "To clear the fractions in (x + 2)/3 − (x − 1)/4 = 2, you multiply every term by the LCM 12. Which line is correct?",
          o: [
            "4(x + 2) − 3(x − 1) = 2",
            "4(x + 2) − 3(x − 1) = 24",
            "3(x + 2) − 4(x − 1) = 24",
            "4x + 2 − 3x − 1 = 24"
          ],
          a: 1,
          e: "Multiplying every term by 12 gives 4(x + 2) − 3(x − 1) = 24; never forget to multiply the constant 2 by 12 as well."
        },
        {
          q: "What is the solution to 5(x − 2) − 2(x − 4) = x + 10?",
          o: ["x = 2", "x = 4", "x = 14", "x = 6"],
          a: 3,
          e: "Expanding carefully (−2 × −4 = +8) gives 5x − 10 − 2x + 8 = x + 10, so 3x − 2 = x + 10, giving 2x = 12 and x = 6."
        }
      ]
    },
    quadratics: {
      title: "Both roots of simple quadratics",
      words: [
        ["Quadratic equation", "An equation whose highest power of the unknown is x squared."],
        ["Plus or minus (±)", "Written when taking a square root to capture both positive and negative roots."],
        ["Zero-Product Property", "If two factors multiply to zero, at least one factor must equal zero."],
        ["No real solutions", "Occurs when a squared expression equals a negative number, like x² = −9."],
        ["Rearrange to zero", "Move all terms to one side equals 0 before factorising a quadratic."]
      ],
      qs: [
        {
          q: "What are BOTH solutions of 2(x + 3)² − 7 = 43?",
          o: ["x = 2 and x = −8", "x = 2 and x = −2", "x = 8 and x = −2", "x = 5 and x = −5"],
          a: 0,
          e: "Add 7 to get 2(x + 3)² = 50, divide by 2 for (x + 3)² = 25, then x + 3 = ±5 gives x = 2 or x = −8."
        },
        {
          q: "What are BOTH solutions of x² − 2x = 24?",
          o: ["x = −6 and x = 4", "x = 6 and x = −4", "x = 12 and x = −2", "x = 6 only"],
          a: 1,
          e: "Rearranging to x² − 2x − 24 = 0 factorises to (x − 6)(x + 4) = 0, giving x = 6 or x = −4."
        }
      ]
    },
    simultaneous: {
      title: "Simultaneous equations",
      words: [
        ["Simultaneous equations", "Two equations sharing two unknowns, solved by one pair (x, y) fitting both."],
        ["Coefficient", "The number multiplying a variable, such as 3 in 3x."],
        ["Elimination method", "Match coefficients, then add or subtract equations to cancel one unknown."],
        ["SSS / DSA", "Same Signs Subtract; Different Signs Add when matched coefficients cancel out."],
        ["Substitution method", "Replace an isolated letter with its bracketed expression in the other equation."]
      ],
      qs: [
        {
          q: "You have (1) 3x + 2y = 16 and (3) 4x − 2y = 12. According to SSS / DSA, how do you eliminate y?",
          o: [
            "Subtract the equations, because the coefficients of y are both 2",
            "Multiply the two equations together to cancel y",
            "Add the equations, because +2y and −2y have different signs",
            "Divide both equations by 2 and ignore the constants"
          ],
          a: 2,
          e: "DSA means Different Signs Add: +2y + (−2y) = 0, giving 7x = 28, so x = 4 and y = 2."
        },
        {
          q: "Which pair (x, y) solves y = 3x − 5 and 2x + 3y = 18?",
          o: ["x = 4, y = 3", "x = 2, y = 1", "x = 5, y = 10", "x = 3, y = 4"],
          a: 3,
          e: "Substituting y = (3x − 5) gives 2x + 3(3x − 5) = 18, so 11x − 15 = 18, giving x = 3 and y = 3(3) − 5 = 4."
        }
      ]
    },
    graphs: {
      title: "Equations & intersecting graphs",
      words: [
        ["Intersection point", "The crossing coordinate (x, y) that solves both line equations simultaneously."],
        ["Parallel lines", "Lines with the same gradient and different y-intercepts; they never meet."],
        ["Identical lines", "Equivalent equations drawing the exact same line, giving infinitely many solutions."],
        ["Roots (x-intercepts)", "The x-values where the graph y = f(x) crosses the x-axis (y = 0)."],
        ["Horizontal slice y = k", "Draw y = k and read x-coordinates of crossings to solve f(x) = k."]
      ],
      qs: [
        {
          q: "Why does the pair y = 2x + 1 and y = 2x − 3 have no solution?",
          o: [
            "Both lines have gradient 2 and different y-intercepts, so they are parallel and never cross",
            "Both lines pass through the origin (0, 0)",
            "One equation has a negative constant so it cannot be graphed",
            "Their gradients are opposites, so they cross twice"
          ],
          a: 0,
          e: "Equal gradients (m = 2) with different y-intercepts (+1 and −3) produce parallel lines that never intersect."
        },
        {
          q: "Given the drawn graph of y = x² − 3x − 4, what line should you draw to solve x² − 3x − 4 = 6?",
          o: [
            "The vertical line x = 6",
            "The horizontal line y = 6, then read the x-coordinates of the intersections",
            "The horizontal line y = 0, then read the y-intercept",
            "The diagonal line y = 6x"
          ],
          a: 1,
          e: "Setting y = 6 gives x² − 3x − 4 = 6; reading the x-coordinates where y = 6 meets the curve gives x = 5 and x = −2."
        }
      ]
    },
    inequalities: {
      title: "Inequalities & the flip rule",
      words: [
        ["Inequality", "A comparison using <, >, ≤, or ≥ whose solution is a range of numbers."],
        ["Open circle ○", "Hollow number-line dot for strict < or >, showing the boundary is excluded."],
        ["Closed circle ●", "Filled number-line dot for ≤ or ≥, showing the boundary value is included."],
        ["Negative flip rule", "Multiplying or dividing an inequality by a negative reflects the line and flips the sign."],
        ["Double inequality", "A three-part inequality where every inverse operation applies to all three parts at once."]
      ],
      qs: [
        {
          q: "What is the solution of the inequality 11 − 4x ≤ 27?",
          o: ["x ≤ −4", "x ≥ 4", "x ≥ −4", "x ≤ 4"],
          a: 2,
          e: "Subtracting 11 gives −4x ≤ 16; dividing by −4 flips ≤ to ≥, giving x ≥ −4 (check x = 0: 11 ≤ 27 ✓)."
        },
        {
          q: "Which list shows ALL integer solutions of −7 < 2n − 3 ≤ 5?",
          o: ["−2, −1, 0, 1, 2, 3, 4", "−1, 0, 1, 2, 3", "−2, −1, 0, 1, 2, 3", "−1, 0, 1, 2, 3, 4"],
          a: 3,
          e: "Adding 3 gives −4 < 2n ≤ 8, then dividing by 2 gives −2 < n ≤ 4: −2 is excluded (strict <) and 4 is included (≤)."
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
