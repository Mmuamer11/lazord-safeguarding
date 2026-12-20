(function () {
  'use strict';
  const { INVESTIGATORS, subject, nameOf, firstOf, hasContent, body, mailto, tel } = window.Report;
  const { t } = window.I18n;
  const lang = () => window.I18n.lang();
  const $ = (s) => document.querySelector(s);
  const form = $('#form');
  const steps = [...document.querySelectorAll('.step')];
  const LAST = steps.length;
  // Pages that have their own address, so they can be linked to and reloaded.
  const PAGES = ['understand', 'policies'];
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
  // In Arabic, the email uses the Arabic wording of each choice, exactly as it was shown.
  function forEmail(a) {
    if (lang() !== 'ar') return a;
    const shown = (name, value) => {
      if (!value) return value;
      const input = [...form.querySelectorAll('[name="' + name + '"]')].find((x) => x.value === value);
      const label = input && input.closest('label').querySelector('span');
      return label ? label.textContent.trim() : value;
    };
    return Object.assign({}, a, {
      gender: shown('gender', a.gender), urgent: shown('urgent', a.urgent), brought: shown('brought', a.brought),
      related: shown('related', a.related), mode: shown('mode', a.mode), relation: shown('relation', a.relation),
      types: a.types.map((v) => shown('types', v)), settings: a.settings.map((v) => shown('settings', v))
    });
  }
  const letter = (a, who) => body(forEmail(a), who, lang());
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
    const b = el(link ? 'a' : 'button', 'btn call', t('call', { name: firstOf(who, lang()) }));
    if (link) {
      b.href = link;
      b.addEventListener('click', stay);
    } else {
      b.type = 'button';
      b.disabled = true;
    }
    return b;
  }
  function buildCalls() {
    document.querySelectorAll('[data-calls]').forEach((box) => {
      box.replaceChildren(...Object.values(INVESTIGATORS).map((who, i) => {
        const card = el('div', 'call-card');
        const avatar = el('span', i ? 'avatar alt' : 'avatar', firstOf(who, lang())[0]);
        avatar.setAttribute('aria-hidden', 'true');
        const number = el('span', 'number', tel(who) ? who.phone : t('noNumber'));
        if (tel(who)) number.dir = 'ltr';
        const info = el('div');
        info.append(el('strong', '', nameOf(who, lang())), number);
        card.append(avatar, info, callButton(who));
        return card;
      }));
    });
    $('#call-note').textContent = Object.values(INVESTIGATORS).every(tel) ? t('callNote') : t('callNoteMissing');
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
      .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660)
      .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0)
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
    opened = null;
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
    const b = el('button');
    b.type = 'button';
    b.addEventListener('click', () => go('step-' + (i + 1)));
    li.append(b);
    $('#stages').append(li);
    return b;
  });
  const stepTitle = (n) => t('steps')[n - 1];
  function progress(n) {
    $('#progress-label').textContent = t('stepOf', { n, total: LAST });
    $('#progress-title').textContent = stepTitle(n);
  }
  function show(name, focus) {
    const step = /^step-(\d)$/.exec(name);
    // After answers are cleared, the browser's Back button must not reopen the send screens.
    if ((name === 'opened' || name === 'thanks') && !chosen()) name = 'home';
    if (!step && !document.getElementById('view-' + name)) name = 'home';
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
      progress(n);
      $('.bar').setAttribute('aria-valuenow', n);
      $('.bar span').style.width = (n / LAST) * 100 + '%';
      $('#next').hidden = n === LAST;
      if (n === 5) carryOver();
      if (n === LAST) prepare();
    }
    if (view === 'opened') $('#copy-status').textContent = '';
    current = name;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (focus) {
      const h = [...document.querySelectorAll('.view:not([hidden]) h1')].find((x) => !x.closest('[hidden]'));
      if (h) h.focus({ preventScroll: true });
    }
  }
  // Only the two reading pages get an address of their own; the questions never do.
  const address = (name) => location.pathname + location.search + (PAGES.includes(name) ? '#' + name : '');
  function go(name) {
    if (name === current) return;
    history.pushState({ screen: name }, '', address(name));
    show(name, true);
  }
  const first = PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  history.replaceState({ screen: first }, '', address(first));
  // A typed or linked #understand / #policies address has no saved state, so read the hash.
  const fromHash = () => (PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
  window.addEventListener('popstate', (e) => show((e.state && e.state.screen) || fromHash(), true));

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
    $('#preview').textContent = letter(a, who);
    $('#send').hidden = !who;
    if (!who) return;
    let link = mailto(who, letter(a, who), lang());
    mustPaste = link.length > MAX_LINK;
    if (mustPaste) {
      link = mailto(who, t('pastePlaceholder'), lang());
    }
    $('#contact').href = link;
    // Someone who would rather talk gets the Call button first.
    const talk = a.share === 'talk';
    const canCall = talk && !!tel(who);
    const number = el('span', 'number', who.phone);
    number.dir = 'ltr';
    $('#call-slot').replaceChildren(...(canCall ? [callButton(who), number] : []));
    $('#contact').textContent = t(talk ? 'email' : 'contact', { name: firstOf(who, lang()) });
    $('#contact').classList.toggle('quiet', canCall);
    $('#send-hint').textContent = talk && !mustPaste
      ? t('hintTalk')
      : mustPaste
      ? t('hintPaste')
      : hasContent(a)
        ? t('hintReady')
        : t('hintEmpty');
  }
  document.querySelectorAll('[data-step="8"] input').forEach((x) => x.addEventListener('input', prepare));

  async function copy(text, done) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (_) { /* shown below */ }
    const manual = $('#manual');
    manual.hidden = ok;
    manual.value = ok ? '' : text;
    const message = ok ? done : t('copyFailed');
    $('#copy-status').textContent = message;
    return message;
  }

  // Remembered so the message can be shown again in the other language.
  let opened = null;
  const showOpened = () => {
    if (opened) $('#opened-text').textContent = t(opened.paste ? 'openedPaste' : 'opened', { name: nameOf(opened.who, lang()) });
  };
  $('#contact').addEventListener('click', () => {
    const who = chosen();
    stay();
    const paste = mustPaste;
    const copied = paste ? copy(letter(answers(), who), t('copiedPaste')) : null;
    // Let the browser follow the email link before the screen changes.
    setTimeout(async () => {
      opened = { who, paste };
      showOpened();
      go('opened');
      if (copied) $('#copy-status').textContent = await copied;
    }, 400);
  });
  $('#copy-address').addEventListener('click', () => copy(chosen().email, t('copiedAddress')));
  $('#copy-report').addEventListener('click', () =>
    copy(letter(answers(), chosen()), t('copiedReport', { subject: subject(lang()) })));

  /* ---------- Policies ---------- */
  // Official documents come from js/policies.js. Until there are any, the neutral message shows.
  const inLang = (field) => {
    if (!field) return { text: '', lang: lang() };
    if (typeof field === 'string') return { text: field, lang: '' };
    const other = lang() === 'ar' ? 'en' : 'ar';
    return field[lang()] ? { text: field[lang()], lang: lang() } : { text: field[other] || '', lang: other };
  };
  const icon = (id, className) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon' + (className ? ' ' + className : ''));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    svg.append(use);
    return svg;
  };
  const isPdf = (f) => typeof f === 'string' && /\.pdf$/i.test(f) && !/^\s*(javascript|data):/i.test(f);
  function formatDate(iso) {
    const d = new Date(String(iso) + 'T12:00:00');
    if (isNaN(d)) return String(iso || '');
    return new Intl.DateTimeFormat(lang() === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }
  function renderPolicies() {
    const docs = (Array.isArray(window.POLICIES) ? window.POLICIES : []).filter((p) => p && isPdf(p.file) && p.title);
    $('#docs-empty').hidden = docs.length > 0;
    $('#docs-preview').hidden = docs.length > 0;
    $('#docs').hidden = docs.length === 0;
    const names = t('langNames');
    $('#docs').replaceChildren(...docs.map((p) => {
      const title = inLang(p.title);
      const desc = inLang(p.description);
      const li = el('li', 'doc');
      const top = el('div', 'doc-top');
      const file = el('span', 'file');
      file.append(icon('i-doc'), el('b', '', 'PDF'));
      const text = el('div', 'doc-text');
      const h = el('h3', '', title.text);
      if (title.lang && title.lang !== lang()) h.lang = title.lang;
      text.append(h);
      if (desc.text) {
        const para = el('p', '', desc.text);
        if (desc.lang && desc.lang !== lang()) para.lang = desc.lang;
        text.append(para);
      }
      top.append(file, text);
      const meta = el('dl', 'meta');
      const item = (id, label, value) => {
        const row = el('div');
        row.append(icon(id), el('dt', '', label), el('dd', '', value));
        meta.append(row);
      };
      if (p.published) item('i-calendar', t('published'), formatDate(p.published));
      const langs = (Array.isArray(p.languages) ? p.languages : []).map((c) => names[c] || c);
      if (langs.length) item('i-globe', t('language'), langs.join(t('and')));
      const actions = el('div', 'doc-actions');
      const view = el('a', 'btn sm');
      view.href = p.file;
      view.target = '_blank';
      view.rel = 'noopener';
      view.setAttribute('aria-label', t('viewDoc', { title: title.text }));
      view.append(icon('i-eye'), el('span', '', t('view')));
      const down = el('a', 'btn sm quiet');
      down.href = p.file;
      down.setAttribute('download', '');
      down.setAttribute('aria-label', t('downloadDoc', { title: title.text }));
      down.append(icon('i-download'), el('span', '', t('download')));
      actions.append(view, down);
      li.append(top, meta, actions);
      return li;
    }));
  }

  /* ---------- Switching language ---------- */
  function refresh() {
    buildCalls();
    stages.forEach((b, i) => { b.textContent = stepTitle(i + 1); });
    const step = /^step-(\d)$/.exec(current);
    if (step) progress(Number(step[1]));
    if (current === 'step-' + LAST) prepare();
    showOpened();
    $('#copy-status').textContent = '';
    renderPolicies();
  }
  window.I18n.onChange(refresh);
  refresh();
  show(first);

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
