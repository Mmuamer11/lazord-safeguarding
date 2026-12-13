(function () {
  'use strict';
  const { INVESTIGATORS, SUBJECT, hasContent, body, mailto } = window.Report;
  const $ = (s) => document.querySelector(s);
  const form = $('#form');
  const steps = [...document.querySelectorAll('.step')];
  const LAST = steps.length;
  // Windows silently ignores mailto links longer than about 2,000 characters.
  const MAX_LINK = /Windows/i.test(navigator.userAgent) ? 1950 : 7500;
  let current = 'home';
  let leaving = false;

  /* ---------- Answers ---------- */
  function answers() {
    const d = new FormData(form);
    const text = (k) => String(d.get(k) || '').trim();
    return {
      name: text('name'), age: text('age'), gender: text('gender'), urgent: text('urgent'),
      description: text('description'), types: d.getAll('types'),
      otherText: $('#other').checked ? text('otherText') : '',
      when: text('when'), where: text('where'), settings: d.getAll('settings'),
      person: text('person'), role: text('role'), witnesses: text('witnesses'),
      more: text('more'), email: text('email'), phone: text('phone'),
      private: d.has('private')
    };
  }
  const chosen = () => INVESTIGATORS[new FormData(form).get('investigator')];
  const hasAnything = () => { const a = answers(); return hasContent(a) || !!(a.name || a.age || a.gender || a.urgent || a.email || a.phone); };

  // "Yes" shows a supportive message. It never blocks or redirects.
  const showUrgent = () => {
    const yes = answers().urgent === 'Yes';
    $('#urgent-card').hidden = !yes;
    $('#urgent-reminder').hidden = !yes;
  };
  document.querySelectorAll('[name=urgent]').forEach((x) => x.addEventListener('change', showUrgent));

  // Age: numbers only, including Arabic numerals.
  $('[name=age]').addEventListener('input', (e) => {
    e.target.value = e.target.value
      .replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x0660)
      .replace(/[\u06f0-\u06f9]/g, (d) => d.charCodeAt(0) - 0x06f0)
      .replace(/\D/g, '');
  });

  // The last concern option opens a space to write.
  const showOther = () => { $('#other-box').hidden = !$('#other').checked; };
  $('#other').addEventListener('change', showOther);

  function clearAll() {
    form.reset();
    showOther();
    showUrgent();
    $('#preview').textContent = '';
    $('#manual').value = '';
    $('#manual').hidden = true;
    $('#contact').removeAttribute('href');
    $('#send').hidden = true;
    $('#review').open = false;
  }

  /* ---------- Moving between screens ---------- */
  function show(name, focus) {
    const step = /^step-(\d)$/.exec(name);
    // After answers are cleared, the browser's Back button must not reopen the send screens.
    if ((name === 'opened' || name === 'thanks') && !chosen()) name = 'home';
    const view = step ? 'report' : name;
    document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== 'view-' + view; });
    if (step) {
      const n = Number(step[1]);
      steps.forEach((s) => { s.hidden = Number(s.dataset.step) !== n; });
      $('#progress-label').textContent = 'Step ' + n + ' of ' + LAST;
      $('.bar').setAttribute('aria-valuenow', n);
      $('.bar span').style.width = (n / LAST) * 100 + '%';
      $('#next').hidden = n === LAST;
      if (n === LAST) prepare();
    }
    if (view === 'opened') $('#copy-status').textContent = '';
    current = name;
    window.scrollTo(0, 0);
    if (focus) {
      const h = [...document.querySelectorAll('.view:not([hidden]) h1')].find((el) => !el.closest('[hidden]'));
      if (h) h.focus({ preventScroll: true });
    }
  }
  function go(name) {
    if (name === current) return;
    history.pushState({ screen: name }, '');
    show(name, true);
  }
  history.replaceState({ screen: 'home' }, '');
  window.addEventListener('popstate', (e) => show((e.state && e.state.screen) || 'home', true));

  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
  const stepNumber = () => Number(current.split('-')[1]);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (stepNumber() < LAST) go('step-' + (stepNumber() + 1));
  });
  $('#back').addEventListener('click', () => go(stepNumber() > 1 ? 'step-' + (stepNumber() - 1) : 'home'));

  /* ---------- Preparing the email ---------- */
  let mustPaste = false;
  function prepare() {
    const a = answers();
    const who = chosen();
    $('#preview').textContent = body(a, who);
    $('#send').hidden = !who;
    if (!who) return;
    let link = mailto(who, body(a, who));
    mustPaste = link.length > MAX_LINK;
    if (mustPaste) {
      link = mailto(who, '[Please paste your copied report here]');
    }
    $('#contact').href = link;
    $('#contact').textContent = 'Contact ' + who.first;
    $('#send-hint').textContent = mustPaste
      ? 'Your report is too long to be filled in automatically. This button copies it and opens your email, where you can paste it.'
      : hasContent(a)
        ? 'This opens your email with your report already written. You can change anything before you send it.'
        : "You haven't written anything yet, and that's okay. You can write in the email instead, or go back.";
  }
  document.querySelectorAll('[name=investigator]').forEach((r) => r.addEventListener('change', prepare));

  async function copy(text, done) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (_) { /* shown below */ }
    const manual = $('#manual');
    manual.hidden = ok;
    manual.value = ok ? '' : text;
    const message = ok ? done : 'Your browser did not allow copying. Please select and copy the text below.';
    $('#copy-status').textContent = message;
    return message;
  }

  $('#contact').addEventListener('click', () => {
    const who = chosen();
    leaving = true; // opening the email app must not trigger the "leave page?" message
    setTimeout(() => { leaving = false; }, 3000);
    const paste = mustPaste;
    const copied = paste ? copy(body(answers(), who), 'Your report has been copied. Paste it into your email.') : null;
    // Let the browser follow the email link before the screen changes.
    setTimeout(async () => {
      $('#opened-text').textContent = paste
        ? 'An email to ' + who.name + ' should now be open. Paste your report into it, then press Send. Nothing is sent until you do.'
        : 'An email to ' + who.name + ' should now be open with your report inside. Nothing is sent until you press Send.';
      go('opened');
      if (copied) $('#copy-status').textContent = await copied;
    }, 400);
  });
  $('#copy-address').addEventListener('click', () => copy(chosen().email, 'Email address copied.'));
  $('#copy-report').addEventListener('click', () =>
    copy(body(answers(), chosen()), 'Report copied. You can use the subject "' + SUBJECT + '".'));

  /* ---------- Leaving and clearing ---------- */
  $('#finish').addEventListener('click', () => { clearAll(); go('home'); });
  $('#leave').addEventListener('click', () => {
    leaving = true;
    clearAll();
    location.replace('https://www.google.com/');
  });
  window.addEventListener('beforeunload', (e) => { if (!leaving && hasAnything()) e.preventDefault(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) { clearAll(); leaving = false; show('home'); } });

  /* ---------- Privacy notice ---------- */
  const privacy = $('#privacy');
  $('#open-privacy').addEventListener('click', () => { privacy.showModal(); $('#privacy-title').focus(); });
  $('#close-privacy').addEventListener('click', () => privacy.close());
  privacy.addEventListener('click', (e) => { if (e.target === privacy) privacy.close(); });
})();
