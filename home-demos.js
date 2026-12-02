// Home page demos: Watch it work, Client mapping, Redeploy, Campaigns.
// Rules (same as site-motion.js): nothing is hidden by CSS, effects play once a section is actually
// in view, and reduced-motion visitors get the finished state with no movement.
(function () {
  var still = !window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.22,1,.36,1)';
  function play(el, frames, ms, delay) {
    if (still || !el || !el.animate) return;
    try { el.animate(frames, { duration: ms, delay: delay || 0, easing: EASE, fill: 'backwards' }); } catch (e) {}
  }
  function onView(el, fn, amount) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(); } });
    }, { threshold: amount || 0.4 });
    io.observe(el);
  }
  function tabs(buttons, select) {
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i, true); });
      b.addEventListener('keydown', function (e) {
        var n = { ArrowRight: (i + 1) % buttons.length, ArrowDown: (i + 1) % buttons.length, ArrowLeft: (i + buttons.length - 1) % buttons.length, ArrowUp: (i + buttons.length - 1) % buttons.length, Home: 0, End: buttons.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); select(n, true); buttons[n].focus();
      });
    });
  }
  function mark(buttons, i, attr) {
    buttons.forEach(function (b, k) { b.setAttribute(attr || 'aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
  }
  function el(tag, cls, html) { var x = document.createElement(tag); if (cls) x.className = cls; if (html != null) x.innerHTML = html; return x; }

  /* ---------- 01 Watch it work ---------- */
  var PATHS = {
    full: { desc: 'Find a company that’s hiring, check it, build the campaign.', title: 'START TO FINISH', pre: 'Looking at', cmd: 'Aldervane Freight', steps: [
      ['Found a reason', 'Aldervane Freight just raised a $60M Series C and is hiring lots of operations managers.'],
      ['Double-checked it', 'A press release and 4 open job posts back it up.'],
      ['Found the right person', 'Omar Reyes runs the expansion. Who approves the budget is still unknown.'],
      ['Built the campaign', '7 touches, ready for you to review. Nothing was sent.']] },
    signal: { desc: 'Spot who’s growing right now.', title: 'FIND COMPANIES THAT ARE HIRING', pre: 'Looking at', cmd: 'Logistics · Northeast', steps: [
      ['Looked for growing companies', 'Logistics companies in the Northeast.'],
      ['Found one', 'It just raised money and is opening new locations.'],
      ['Double-checked it', 'The announcement and job posts back it up.'],
      ['Still unknown', 'How much they’ll spend. We say so instead of guessing.']] },
    intel: { desc: 'You name it. We find what’s going on and who to talk to.', title: 'RESEARCH ONE COMPANY', pre: 'Looking at', cmd: 'Aldervane Freight', steps: [
      ['Read up on the company', 'It’s growing and has several open operations jobs.'],
      ['Found the right person', 'Omar Reyes runs the expansion.'],
      ['Suggested what to say', 'Ask how they’re covering the work while they hire.']] },
    movement: { desc: 'You know someone. We find who else matters there.', title: 'START FROM ONE PERSON', pre: 'Looking at', cmd: 'Omar Reyes', steps: [
      ['Looked up the person', 'Omar runs operations for the expansion.'],
      ['Found who else matters', 'His boss, a finance lead and his team.'],
      ['Still unknown', 'Who approves the budget. Check before reaching out.']] },
    ely: { desc: 'Their project is ending. We find open jobs that fit.', title: 'FIND JOBS FOR YOUR CONSULTANT', pre: 'Profile', cmd: 'Operations Manager · Boston', steps: [
      ['Read the résumé', 'Operations Manager in Boston.'],
      ['Found matching jobs', '2 open jobs fit their experience.'],
      ['Checked the jobs are real', '1 was dropped because the posting was gone.'],
      ['What to ask', 'Team size and travel, before you submit them.']] }
  };
  var runTabs = [].slice.call(document.querySelectorAll('[data-path]'));
  var runSteps = document.getElementById('run-steps');
  if (runSteps && runTabs.length) {
    var runTitle = document.getElementById('run-title'), runSubject = document.getElementById('run-subject'),
        runSub = document.getElementById('run-sub'), runDone = document.getElementById('run-done'),
        timers = [], current = 0;
    function run(i) {
      current = i; mark(runTabs, i);
      timers.forEach(clearTimeout); timers = [];
      var p = PATHS[runTabs[i].getAttribute('data-path')];
      runTitle.textContent = 'ŌLLIN OS / ' + p.title;
      runSubject.textContent = p.cmd;
      runSub.textContent = p.pre + ': ' + p.cmd + ' · ' + p.desc;
      runSteps.innerHTML = '';
      runDone.classList.toggle('off', !still);
      p.steps.forEach(function (s, k) {
        var row = el('div', 'fact' + (still ? '' : ' wait'));
        row.appendChild(el('i', 'signal-dot'));
        var t = el('span'); t.appendChild(el('b', null)).textContent = s[0] + '. '; t.appendChild(document.createTextNode(s[1]));
        row.appendChild(t);
        if (still) { runSteps.appendChild(row); return; }
        timers.push(setTimeout(function () {
          runSteps.appendChild(row);
          play(row, [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], 450);
          timers.push(setTimeout(function () {
            row.classList.remove('wait');
            if (k === p.steps.length - 1) { runDone.classList.remove('off'); play(runDone, [{ opacity: 0 }, { opacity: 1 }], 400); }
          }, 380));
        }, k * 650));
      });
    }
    tabs(runTabs, function (i) { run(i); });
    document.getElementById('run-replay').addEventListener('click', function () { run(current); });
    // Show the finished first run until the demo is in view, then play it.
    if (still) run(0);
    else { run(0); timers.forEach(clearTimeout); runSteps.innerHTML = ''; runDone.classList.remove('off');
      PATHS.full.steps.forEach(function (s) { var r = el('div', 'fact'); r.appendChild(el('i', 'signal-dot')); var t = el('span'); t.appendChild(el('b')).textContent = s[0] + '. '; t.appendChild(document.createTextNode(s[1])); r.appendChild(t); runSteps.appendChild(r); });
      onView(document.getElementById('run-card'), function () { run(current); }, 0.5); }
  }

  /* ---------- 04 Client mapping ---------- */
  var WHY = {
    'Nadia Cole': 'Likely budget owner, not yet confirmed. Confirm before you pitch delivery risk or the cost of leadership gaps.',
    'Omar Reyes': 'Owns the regional buildout. Lead with the hiring gap, not a generic staffing pitch.',
    'Priya Anand': 'Evaluates regional operations needs. Focus on manager coverage and delivery capacity.',
    'Leo Fontaine': 'Potential finance blocker. Visible for context, excluded from outreach.',
    'Marcus Vale': 'Close to the day-to-day work. Reporting line is inferred, so confirm it before relying on it.'
  };
  var nodes = [].slice.call(document.querySelectorAll('.hm-node'));
  if (nodes.length) {
        nodes.forEach(function (n) {
      n.addEventListener('click', function () {
        mark(nodes, nodes.indexOf(n), 'aria-pressed'); nodes.forEach(function (x) { x.tabIndex = 0; });
        [].slice.call(document.querySelectorAll('[data-map-name]')).forEach(function (x) { x.textContent = n.getAttribute('data-name'); });
        [].slice.call(document.querySelectorAll('[data-map-why]')).forEach(function (x) { x.textContent = WHY[n.getAttribute('data-name')]; });
        [].slice.call(document.querySelectorAll('.hm-detail')).forEach(function (d) { play(d, [{ opacity: .4, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 350); });
      });
    });
    // The map grows out from the person found first.
    var tree = document.getElementById('map-tree');
    onView(tree, function () {
      var seed = tree.querySelector('.hm-node.hot');
      play(seed, [{ transform: 'scale(.92)' }, { transform: 'none' }], 500);
      [].slice.call(tree.querySelectorAll('.hm-con')).forEach(function (c, k) {
        c.style.transformOrigin = 'top';
        play(c, [{ transform: 'scaleY(0)', opacity: 0 }, { transform: 'none', opacity: 1 }], 450, 250 + k * 180);
      });
      nodes.filter(function (n) { return n !== seed; }).forEach(function (n, k) {
        play(n, [{ opacity: 0, transform: 'translateY(12px) scale(.96)' }, { opacity: 1, transform: 'none' }], 600, 400 + k * 150);
      });
    }, 0.5);
  }

  /* ---------- 05 Redeploy ---------- */
  var JOBS = {
    ops: ['Operations Manager', 'Boston', [['Regional Operations Manager', 'Aldervane Freight · Boston', 'Multi-site leadership and logistics operations.', 'Team size and travel.'], ['Operations Program Manager', 'Example employer · Boston', 'Operations delivery and process improvement.', 'Industry-specific experience.']]],
    tech: ['IT Project Manager', 'Chicago', [['IT Project Manager', 'Example employer · Chicago', 'Cross-functional delivery and systems rollout.', 'Cloud migration requirements.'], ['Technology Program Lead', 'Example employer · Hybrid Chicago', 'Program governance and stakeholder management.', 'Technical domain and on-site schedule.']]],
    sales: ['Enterprise Sales Director', 'Remote', [['Enterprise Sales Director', 'Example employer · Remote', 'Enterprise business development and account strategy.', 'Quota and industry requirements.'], ['Strategic Accounts Director', 'Example employer · Remote', 'Complex account ownership and expansion.', 'Territory and travel.']]]
  };
  var redRun = document.getElementById('red-run');
  if (redRun) {
    var redProfile = document.getElementById('red-profile'), redResults = document.getElementById('red-results'),
        redTitle = document.getElementById('red-title'), redSub = document.getElementById('red-sub');
    function setProfile() { var j = JOBS[redProfile.value]; redTitle.textContent = j[0]; redSub.textContent = j[1] + ' · sample profile'; }
    redProfile.addEventListener('change', function () {
      setProfile(); redResults.innerHTML = '<p class="unverified">Profile changed. Run the example to see matching jobs.</p>';
    });
    redRun.addEventListener('click', function () {
      setProfile(); redResults.innerHTML = '';
      var rows = [];
      JOBS[redProfile.value][2].forEach(function (j) {
        var r = el('div', 'fact'); r.appendChild(el('i', 'signal-dot'));
        var t = el('span');
        t.appendChild(el('b')).textContent = j[0];
        t.appendChild(el('br'));
        t.appendChild(el('span', 'hm-dim')).textContent = j[1];
        t.appendChild(el('br'));
        t.appendChild(document.createTextNode('Why it fits: ' + j[2]));
        t.appendChild(el('br'));
        t.appendChild(el('span', 'hm-dim')).textContent = 'Confirm: ' + j[3];
        r.appendChild(t); r.appendChild(el('small')).textContent = 'PASS';
        redResults.appendChild(r); rows.push(r);
      });
      var held = el('div', 'fact hm-blk'); held.appendChild(el('i', 'hm-xdot'));
      held.appendChild(el('span')).textContent = 'One listing did not pass. Official posting unavailable.';
      held.appendChild(el('small')).textContent = 'WITHHELD';
      redResults.appendChild(held); rows.push(held);
      redResults.appendChild(el('p', 'held')).textContent = 'SIMULATED AUDIT · NO APPLICATIONS SENT';
      rows.forEach(function (r, k) { play(r, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], 450, k * 90); });
    });
  }

  /* ---------- 06 Campaigns ---------- */
  var GO = [
    { name: 'Omar Reyes', title: 'VP, Operations', company: 'Aldervane Freight',
      s1: '$60M Series C; East Coast ops hiring up 3× in 30 days', s1src: 'PRESS RELEASE',
      s2: 'Series C closed 12 days ago', s2src: 'PRESS RELEASE',
      buyer: 'Budget owner: unable to verify', buyersrc: 'HELD', buyerDim: true,
      why: 'Owns the East Coast buildout; no regional leader in seat', whysrc: 'COMPANY SITE',
      grounded: 'GROUNDED IN 5 FACTS',
      draft: 'Omar, congrats on the Series C. Four operations manager roles open in Boston at once usually means the buildout is ahead of the team…' },
    { name: 'Sofia Marin', title: 'VP, Talent Acquisition', company: 'Verrida Health',
      s1: '6 new clinic openings; 47 clinical roles opened in 21 days', s1src: 'CAREERS PAGE',
      s2: 'Acquisition financing closed 3 weeks ago', s2src: 'PRESS RELEASE',
      buyer: 'CHRO identified and verified', buyersrc: 'CLIENT MAP', buyerDim: false,
      why: 'Owns talent acquisition through a multi-site expansion', whysrc: 'COMPANY SITE',
      grounded: 'GROUNDED IN 6 FACTS',
      draft: 'Sofia, six clinic openings can turn recruiting into a throughput problem fast. Hiring demand is climbing while the team filling it looks the same…' },
    { name: 'Dana Rivera', title: 'Director, Supply Chain', company: 'Kestrelbrook Devices',
      s1: 'New Texas plant; 28 operations roles posted in 14 days', s1src: 'CAREERS PAGE',
      s2: '$42M expansion disclosed this quarter', s2src: 'FILING',
      buyer: 'COO identified and verified', buyersrc: 'CLIENT MAP', buyerDim: false,
      why: 'Leads launch readiness for the new facility', whysrc: 'COMPANY SITE',
      grounded: 'GROUNDED IN 5 FACTS',
      draft: 'Dana, a new plant opens a narrow window where suppliers, staffing and launch ownership all collide. With the Plant Manager seat still open…' }
  ];
  var goTabs = [].slice.call(document.querySelectorAll('[data-go]'));
  var goCard = document.getElementById('go-card');
  if (goCard && goTabs.length) {
    var F = {}; [].slice.call(goCard.querySelectorAll('[data-f]')).forEach(function (x) { F[x.getAttribute('data-f')] = x; });
    var approve = document.getElementById('go-approve'), goState = document.getElementById('go-state'),
        approved = [false, false, false], cur = 0, rotate = null, touched = false;
    function fill(i, animate) {
      cur = i; mark(goTabs, i);
      goCard.setAttribute('aria-labelledby', goTabs[i].id || '');
      var p = GO[i];
      ['name', 'title', 'company', 's1', 's1src', 's2', 's2src', 'buyer', 'buyersrc', 'why', 'whysrc', 'grounded', 'draft'].forEach(function (k) { F[k].textContent = p[k]; });
      F.buyerRow.classList.toggle('dim', p.buyerDim);
      approve.textContent = approved[i] ? 'Undo demo approval' : 'Approve demo draft';
      approve.setAttribute('aria-pressed', String(approved[i]));
      goState.textContent = approved[i] ? 'DEMO APPROVED · NOTHING SENT' : 'DEMO · NOTHING WILL BE SENT';
      if (animate) [].slice.call(goCard.querySelectorAll('h4, .sub, .fact, .draft')).forEach(function (x, k) {
        play(x, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 400, k * 50);
      });
    }
    goTabs.forEach(function (b, k) { b.id = 'go-tab-' + k; });
    tabs(goTabs, function (i, byUser) { if (byUser) stop(); fill(i, true); });
    approve.addEventListener('click', function () {
      stop(); approved[cur] = !approved[cur]; fill(cur, false);
      var badge = document.getElementById('go-badge-' + cur);
      badge.textContent = approved[cur] ? 'APPROVED' : 'READY';
      badge.classList.toggle('approved', approved[cur]);
      play(badge, [{ transform: 'scale(.7)' }, { transform: 'scale(1.12)' }, { transform: 'none' }], 400);
    });
    function stop() { touched = true; clearInterval(rotate); rotate = null; }
    fill(0, false);
    // Profiles rotate on their own once the section is in view, until someone picks one.
    if (!still) onView(goCard, function () {
      if (touched) return;
      rotate = setInterval(function () { if (!document.hidden) fill((cur + 1) % GO.length, true); }, 6000);
    }, 0.5);
  }
})();
