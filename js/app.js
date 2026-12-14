(function () {
  'use strict';
  const { INVESTIGATORS, SUBJECT, hasContent, body, mailto, tel } = window.Report;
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
      brought: text('brought'), related: text('related'), mode: text('mode'), relation: text('relation'),
      types: d.getAll('types'),
      otherText: $('#other').checked ? text('otherText') : '',
      when: text('when'), where: text('where'), settings: d.getAll('settings'),
      person: text('person'), role: text('role'), witnesses: text('witnesses'),
      // Text typed before switching to "speak directly" stays on the page but is never sent.
      share: text('share'), description: text('share') === 'write' ? text('description') : '',
      email: text('email'), phone: text('phone'), private: d.has('private')
    };
  }
  const chosen = () => INVESTIGATORS[new FormData(form).get('investigator')];
  const hasAnything = () => {
    const a = answers();
    return hasContent(a) || !!(a.name || a.age || a.gender || a.urgent || a.email || a.phone || $('#experience').value.trim());
  };

  /* ---------- Calling an investigator ---------- */
  const el = (tag, className, text) => {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text) n.textContent = text;
    return n;
  };
  // Opening the phone or email app must not trigger the "leave page?" message.
  function stay() {
    leaving = true;
    setTimeout(() => { leaving = false; }, 3000);
  }
  function callButton(who) {
    const link = tel(who);
    const b = el(link ? 'a' : 'button', 'btn call', 'Call ' + who.first);
    if (link) {
      b.href = link;
      b.addEventListener('click', stay);
    } else {
      b.type = 'button';
      b.disabled = true;
    }
    return b;
  }
  document.querySelectorAll('[data-calls]').forEach((box) => {
    Object.values(INVESTIGATORS).forEach((who, i) => {
      const card = el('div', 'call-card');
      const avatar = el('span', i ? 'avatar alt' : 'avatar', who.first[0]);
      avatar.setAttribute('aria-hidden', 'true');
      const number = el('span', 'number', tel(who) ? who.phone : 'Phone number to be added');
      if (tel(who)) number.dir = 'ltr';
      const info = el('div');
      info.append(el('strong', '', who.name), number);
      card.append(avatar, info, callButton(who));
      box.append(card);
    });
  });

  if (!Object.values(INVESTIGATORS).every(tel)) {
    $('#call-note').textContent = 'A phone number is still being added. You can also carry on with the questions below and contact either of them by email.';
  }

  // "Yes" shows both investigators to call. It never blocks or redirects.
  const showUrgent = () => {
    const yes = answers().urgent === 'Yes';
    $('#urgent-card').hidden = !yes;
    $('#urgent-reminder').hidden = !yes || !Object.values(INVESTIGATORS).some(tel);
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

  // Writing is a choice: the text space only opens for "Write my concern here".
  const showShare = () => {
    const { share } = answers();
    $('#write-box').hidden = share !== 'write';
    $('#talk-box').hidden = share !== 'talk';
    $('#kept-text').hidden = !$('#experience').value.trim();
  };
  document.querySelectorAll('[name=share]').forEach((x) => x.addEventListener('change', showShare));

  // Step 5 touches on step 3, so those answers carry over until the visitor edits them.
  const settings = [...document.querySelectorAll('[name=settings]')];
  let settingsEdited = false;
  settings.forEach((x) => x.addEventListener('change', () => { settingsEdited = true; $('#carried').hidden = true; }));
  function carryOver() {
    if (settingsEdited) return;
    const a = answers();
    settings.forEach((x) => { x.checked = x.value === a.related || (x.value === 'Online interaction' && /online/i.test(a.mode)); });
    $('#carried').hidden = !settings.some((x) => x.checked);
  }

  function clearAll() {
    form.reset();
    settingsEdited = false;
    furthest = 1;
    showShare();
    showOther();
    showUrgent();
    $('#preview').textContent = '';
    $('#manual').value = '';
    $('#manual').hidden = true;
    $('#contact').removeAttribute('href');
    $('#send').hidden = true;
    document.querySelectorAll('#form details').forEach((d) => { d.open = false; });
  }

  /* ---------- Moving between screens ---------- */
  // The list of steps. Any step already visited can be reopened to change an answer.
  let furthest = 1;
  const stages = steps.map((s, i) => {
    const li = el('li');
    const b = el('button', '', s.dataset.title);
    b.type = 'button';
    b.addEventListener('click', () => go('step-' + (i + 1)));
    li.append(b);
    $('#stages').append(li);
    return b;
  });
  function show(name, focus) {
    const step = /^step-(\d)$/.exec(name);
    // After answers are cleared, the browser's Back button must not reopen the send screens.
    if ((name === 'opened' || name === 'thanks') && !chosen()) name = 'home';
    const view = step ? 'report' : name;
    document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== 'view-' + view; });
    if (step) {
      const n = Number(step[1]);
      steps.forEach((s) => { s.hidden = Number(s.dataset.step) !== n; });
      furthest = Math.max(furthest, n);
      stages.forEach((b, i) => {
        b.disabled = i + 1 > furthest;
        b.classList.toggle('done', i + 1 < n);
        if (i + 1 === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      $('#progress-label').textContent = 'Step ' + n + ' of ' + LAST;
      $('#progress-title').textContent = steps[n - 1].dataset.title;
      $('.bar').setAttribute('aria-valuenow', n);
      $('.bar span').style.width = (n / LAST) * 100 + '%';
      $('#next').hidden = n === LAST;
      if (n === 5) carryOver();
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
    // Someone who would rather talk gets the Call button first.
    const talk = a.share === 'talk';
    const canCall = talk && !!tel(who);
    $('#call-slot').replaceChildren(...(canCall ? [callButton(who), el('span', 'number', who.phone)] : []));
    $('#contact').textContent = (talk ? 'Email ' : 'Contact ') + who.first;
    $('#contact').classList.toggle('quiet', canCall);
    $('#send-hint').textContent = talk && !mustPaste
      ? 'The email says you would prefer to talk, and includes only the answers you have already given. You can change anything before you send it.'
      : mustPaste
      ? 'Your report is too long to be filled in automatically. This button copies it and opens your email, where you can paste it.'
      : hasContent(a)
        ? 'This opens your email with your report already written. You can change anything before you send it.'
        : "You haven't written anything yet, and that's okay. You can write in the email instead, or go back.";
  }
  document.querySelectorAll('[data-step="8"] input').forEach((x) => x.addEventListener('input', prepare));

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
    stay();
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
