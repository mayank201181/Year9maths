/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'fdp-ratio-fractions';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Proportional scaling", "Unified idea linking fractions, decimals, percentages, and ratios through multiplying or dividing."],
        ["Successive percentage trap", "Rising 20% then falling 20% leaves 96%, a 4% drop overall."],
        ["No cancelling across +", "Never slash a variable added in a sum; test with numbers."]
      ],
      qs: [
        { q: "A £100 jacket rises by 20% in autumn, then drops by 20% in winter. What is its winter sale price?", o: ["£100", "£96", "£98", "£104"], a: 1, e: "First £100 × 1.2 = £120, then £120 × 0.8 = £96 — a 4% decrease overall because the second 20% acts on £120." },
        { q: "Zoe tests her shortcut (x + 6) / x = 6 by plugging in x = 2. What value does (2 + 6) / 2 actually give?", o: ["6", "3", "4", "8"], a: 2, e: "(2 + 6) / 2 = 8 / 2 = 4, proving you cannot cancel x across a plus sign." }
      ]
    },
    recurring: {
      title: "Terminating & recurring decimals",
      words: [
        ["Terminating decimal", "Decimal that stops cleanly after a finite number of decimal places."],
        ["Recurring decimal", "Decimal where a digit or block of digits loops forever."],
        ["2 and 5 Stay Alive", "Simplified fraction terminates only if denominator primes are 2s and/or 5s."],
        ["Dot notation", "Dots mark only the first and last digits of a repeating block."],
        ["Tail cancellation", "Subtract two powers of 10 with matching infinite tails to form a fraction."],
        ["Simplify first", "Reduce a fraction fully before checking denominator prime factors."]
      ],
      qs: [
        { q: "Without dividing, why does 9/15 produce a terminating decimal?", o: ["Because 15 ends in the digit 5", "Because it simplifies to 3/5, whose denominator only has the prime factor 5", "Because 9 is a multiple of 3 so every fraction over 15 stops", "Because 9 is smaller than 15"], a: 1, e: "Always simplify first: 9/15 = 3/5, and since its reduced denominator has only prime factor 5, it terminates as 0.6." },
        { q: "Which fraction in simplest form equals the recurring decimal 0.27̇ (0.2777…)?", o: ["27/99", "27/100", "25/90", "5/18"], a: 3, e: "100x = 27.777… minus 10x = 2.777… gives 90x = 25, so x = 25/90 = 5/18 in simplest form." }
      ]
    },
    multipliers: {
      title: "Decimal multipliers & compound change",
      words: [
        ["Decimal multiplier", "Single number you multiply by to apply a percentage change."],
        ["Increase multiplier", "For an r% rise, multiply by 1 + r/100 (greater than 1)."],
        ["Decrease multiplier", "For an r% drop, multiply by 1 − r/100 (less than 1)."],
        ["Compound change", "Repeated percentage change uses a power: New = Original × mⁿ."],
        ["Depreciation", "Repeated percentage decrease where an item loses value each year."]
      ],
      qs: [
        { q: "What decimal multiplier applies a 5% increase?", o: ["1.05", "1.5", "0.95", "0.05"], a: 0, e: "100% + 5% = 105% = 1.05. Multiplying by 1.5 would wrongly apply a 50% increase!" },
        { q: "A £600 scooter loses 15% of its value each year. What is its value after 2 years?", o: ["£420.00", "£510.00", "£433.50", "£450.00"], a: 2, e: "A 15% yearly loss has multiplier 0.85, so £600 × 0.85² = £600 × 0.7225 = £433.50." }
      ]
    },
    reverse: {
      title: "Percentage change & reverse percentages",
      words: [
        ["Percentage change", "Equals ((New − Original) / Original) × 100%; always divide by original."],
        ["Reverse percentage", "Working backwards from the after value to recover the original 100%."],
        ["Forward Multiply, Back Divide", "Multiply by m going forward; divide by m going back to original."],
        ["Removing 9% GST", "An inclusive bill is 109%, so divide by 1.09 to get pre-GST."]
      ],
      qs: [
        { q: "In a 15% off sale, a camera costs £272. What was its original price before the sale?", o: ["£312.80", "£320.00", "£287.00", "£306.00"], a: 1, e: "A 15% discount leaves 85% (multiplier 0.85), so Original = £272 ÷ 0.85 = £320.00." },
        { q: "A Singapore café receipt is $21.80 inclusive of 9% GST. Which calculation gives the exact pre-GST price?", o: ["$21.80 × 0.91", "$21.80 − $9.00", "$21.80 × 1.09", "$21.80 ÷ 1.09"], a: 3, e: "$21.80 represents 109% of the pre-GST price, so dividing by 1.09 gives $20.00." }
      ]
    },
    ratio: {
      title: "Ratio sharing, bridges & best buys",
      words: [
        ["Find one part", "Core ratio strategy: divide the given amount by its matching parts."],
        ["Part-to-whole fraction", "For ratio a : b, the first share is a/(a + b), not a/b."],
        ["Same units first", "Convert mixed units like cm and m before simplifying a ratio."],
        ["LCM ratio bridge", "Scale two ratios so their shared item matches its lowest common multiple."],
        ["Unit price", "Cost per identical amount (such as per 100 g) for fair best-buy checks."]
      ],
      qs: [
        { q: "Priya and Liam share prize money in the ratio 4 : 9. Liam receives £65 more than Priya. What is the total prize money?", o: ["£169", "£117", "£130", "£65"], a: 0, e: "Difference is 9 − 4 = 5 parts = £65, so 1 part = £13, and total = (4 + 9) × £13 = £169." },
        { q: "If Ali : Mei = 3 : 5 and Mei : Ravi = 2 : 7, what is Ali : Mei : Ravi in simplest form?", o: ["3 : 5 : 7", "6 : 10 : 7", "6 : 10 : 35", "3 : 10 : 35"], a: 2, e: "Match Mei to LCM(5, 2) = 10: scale 3 : 5 by 2 to get 6 : 10, and 2 : 7 by 5 to get 10 : 35, giving 6 : 10 : 35." }
      ]
    },
    algfrac: {
      title: "Algebraic fractions: factorise & flip",
      words: [
        ["Factors vs terms", "Cancel only common multiplying factors; never cancel terms separated by + or −."],
        ["Factorise first", "Rewrite sums as products with brackets before cancelling any algebraic fraction."],
        ["Difference of two squares", "Identity a² − b² = (a − b)(a + b) for quick factorising."],
        ["Hidden 1 rule", "When an entire numerator cancels, keep 1 on top (e.g. 1/3, not 3)."],
        ["Keep, Change, Flip", "To divide fractions, multiply by the reciprocal of the second fraction first."]
      ],
      qs: [
        { q: "Simplify (3x² + 6x) / (9x + 18) fully.", o: ["x / 3", "3x / 9", "(x + 2) / 3", "3 / x"], a: 0, e: "Factorise to 3x(x + 2) / [9(x + 2)], cancel (x + 2) to get 3x/9, then divide top and bottom by 3 to get x/3." },
        { q: "Work out (6a² / 5b) ÷ (9a / 10b²) in simplest form.", o: ["27a³ / (25b³)", "4ab / 3", "3 / (4ab)", "4a / (3b)"], a: 1, e: "Keep, Change, Flip gives (6a² / 5b) × (10b² / 9a); cancelling numbers (2/3 and 2/1) and powers gives 4ab / 3." }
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
