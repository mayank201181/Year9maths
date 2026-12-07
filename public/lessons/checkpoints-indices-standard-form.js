/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'indices-standard-form';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["powers (indices)", "Compact shorthand showing how many times a base multiplies by itself."],
        ["coefficient", "The numerical factor standing in front of letters in an algebraic term."],
        ["outer power rule", "An exponent outside a bracket applies to the coefficient and every letter."],
        ["repeated factors", "Multiplying the same base again and again, which creates every index law."]
      ],
      qs: [
        { q: "Zoe writes the Sun's mass as 2 × 10³⁰ kg. How many zeros follow the digit 2 as an ordinary number?", o: ["10", "29", "30", "31"], a: 2, e: "Multiplying 2 by 10³⁰ places 30 zeros after the 2 — which is why scientists use indices instead of rows of zeros." },
        { q: "Quad claims (3x²)³ equals 3x⁶, and Slope stops him. What is the correct simplified result?", o: ["9x⁶", "27x⁶", "27x⁵", "3x⁵"], a: 1, e: "The cube outside the bracket applies to both factors: 3³ = 27 and (x²)³ = x⁶, giving 27x⁶." }
      ]
    },
    laws: {
      title: "Index laws & coefficients",
      words: [
        ["base", "The number or letter being repeatedly multiplied in a power expression."],
        ["index (exponent)", "The raised number counting how many copies of the base multiply together."],
        ["MAD – SPM", "Multiply Add, Divide Subtract, Power Multiply, for matching bases only."],
        ["power of a product", "Raise every factor inside the bracket, including numerical coefficients, to the power."],
        ["invisible exponent 1", "A lone variable with no shown power always has index 1."],
        ["same base only", "Index laws only combine matching bases; the base itself never changes."]
      ],
      qs: [
        { q: "Simplify (3x⁴y²)³ completely.", o: ["3x¹²y⁶", "9x⁷y⁵", "27x¹²y⁶", "27x⁷y⁵"], a: 2, e: "Apply power 3 to every factor inside: 3³ = 27, (x⁴)³ = x¹², and (y²)³ = y⁶, giving 27x¹²y⁶." },
        { q: "Simplify (8m⁵ × 3m²) ÷ 6m⁴.", o: ["4m³", "4m⁶", "18m³", "4m¹⁴"], a: 0, e: "First tidy the numerator: 8 × 3 = 24 and m⁵⁺² = m⁷. Dividing 24m⁷ by 6m⁴ gives 4m⁷⁻⁴ = 4m³." }
      ]
    },
    zeroneg: {
      title: "Zero & negative indices",
      words: [
        ["zero index", "Any non-zero base raised to the power of 0 equals 1."],
        ["bracket scope", "5x⁰ equals 5 because only x gets power 0, whereas (5x)⁰ equals 1."],
        ["reciprocal", "One divided by a number, obtained by flipping a fraction upside down."],
        ["negative index", "Turns a base into the reciprocal of its positive power, never negative."],
        ["fraction base flip", "Flip the fraction inside brackets first, then apply the positive power."]
      ],
      qs: [
        { q: "What is the exact value of 4⁰ + 3⁻² as an improper fraction?", o: ["1/9", "10/9", "−8/9", "−5"], a: 1, e: "4⁰ = 1 and 3⁻² = 1/3² = 1/9, so 1 + 1/9 = 9/9 + 1/9 = 10/9." },
        { q: "Evaluate (2/5)⁻².", o: ["−4/25", "4/25", "−25/4", "25/4"], a: 3, e: "Negative power flips the fraction base first: (2/5)⁻² = (5/2)² = 25/4 — flip, never minus." }
      ]
    },
    base: {
      title: "Change of base & index equations",
      words: [
        ["prime base", "A shared small base like 2, 3, or 5 connecting larger powers."],
        ["base-2 family", "Key powers of 2: 2, 4, 8, 16, 32, and 64."],
        ["base-3 and base-5", "Powers of 3 reach 81; powers of 5 reach 625."],
        ["bracket every swap", "Wrap each substituted power in brackets so exponents multiply, never add."],
        ["equating exponents", "Once both sides share one matching base, set their exponents equal."]
      ],
      qs: [
        { q: "How should 8ˣ be rewritten as a power of 2?", o: ["2³⁺ˣ", "2³ˣ", "2ˣ/³", "6ˣ"], a: 1, e: "Replace 8 with (2³) inside brackets: (2³)ˣ = 2³ˣ — multiply the indices, never add them." },
        { q: "Solve 4ˣ × 8² = 16³ for x.", o: ["x = 2", "x = 3", "x = 4", "x = 6"], a: 1, e: "Rewrite in base 2: (2²)ˣ × (2³)² = (2⁴)³ gives 2²ˣ⁺⁶ = 2¹², so 2x + 6 = 12 and x = 3." }
      ]
    },
    standard: {
      title: "Standard form: large, small & ordering",
      words: [
        ["standard form", "A × 10ⁿ with A at least 1, under 10, and integer n."],
        ["integer", "A whole number, which may be positive, negative, or zero."],
        ["order of magnitude", "The exponent of 10 showing a number's overall scale at one glance."],
        ["count jumps, not zeros", "The exponent counts decimal-point shifts, not just trailing zeros on large numbers."],
        ["leading zeros check", "For tiny decimals, count all zeros before the first non-zero digit."],
        ["compare powers first", "When ordering standard form, larger powers of 10 always beat smaller powers."]
      ],
      qs: [
        { q: "Write 470,000 and 0.00047 in standard form.", o: ["4.7 × 10⁴ and 4.7 × 10⁻³", "4.7 × 10⁵ and 4.7 × 10⁻⁴", "47 × 10⁴ and 4.7 × 10⁻⁴", "4.7 × 10⁵ and −4.7 × 10⁴"], a: 1, e: "470,000 shifts 5 places left to 4.7 × 10⁵ (4 zeros, 5 jumps), and 0.00047 shifts 4 places right (4 leading zeros) to 4.7 × 10⁻⁴." },
        { q: "Which of these four standard form numbers is the SMALLEST?", o: ["3.8 × 10⁻³", "9.1 × 10⁻⁴", "4.2 × 10⁻³", "1.5 × 10⁻²"], a: 1, e: "Compare powers of 10 first: −4 < −3 < −2, so 9.1 × 10⁻⁴ is smallest even though 9.1 looks large." }
      ]
    },
    calc: {
      title: "Calculating in standard form",
      words: [
        ["see-saw balance", "Divide the front by 10 and add 1 to the power, or reverse."],
        ["multiplying standard form", "Multiply front numbers, add powers of 10, then adjust into valid range."],
        ["dividing standard form", "Divide front numbers, subtract powers of 10, watching carefully for double negatives."],
        ["explicit adjustment", "Rewrite an out-of-range front in standard form first to avoid wrong-way shifts."],
        ["matching powers to add", "Rewrite both terms with the same power of 10 before adding fronts."],
        ["calculator ×10ˣ key", "Groups a standard-form number safely during division without needing extra brackets."]
      ],
      qs: [
        { q: "Work out (4 × 10⁵) × (6 × 10³) in standard form.", o: ["24 × 10⁸", "2.4 × 10⁷", "2.4 × 10⁹", "2.4 × 10¹⁵"], a: 2, e: "4 × 6 = 24 and 10⁵ × 10³ = 10⁸ gives 24 × 10⁸; adjust via 24 = 2.4 × 10¹ to get 2.4 × 10⁹." },
        { q: "Calculate 3.2 × 10⁵ + 4 × 10⁴ and give your answer in standard form.", o: ["7.2 × 10⁹", "7.2 × 10⁵", "3.6 × 10⁹", "3.6 × 10⁵"], a: 3, e: "Match both terms to 10⁵: 3.2 × 10⁵ + 0.4 × 10⁵ = 3.6 × 10⁵ — never add exponents when adding." }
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
