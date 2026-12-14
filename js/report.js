/* Investigator details, and the email built from the answers. No page access, no network. */
(function () {
  'use strict';

  // The only place investigator details are defined.
  // PHONE NUMBERS: replace each placeholder below with the real number, including the
  // country code, for example '+962 7X XXX XXXX'. The Call buttons switch on by themselves.
  const INVESTIGATORS = {
    anton: { name: 'Anton Al-Tawal', first: 'Anton', email: 'aaltwal@injaz.org.jo', phone: 'ANTON_PHONE_NUMBER' },
    thuraya: { name: 'Thuraya Ibrahim', first: 'Thuraya', email: 'tibrahime@injaz.org.jo', phone: 'THURAYA_PHONE_NUMBER' }
  };
  const SUBJECT = 'Confidential Safeguarding Report';

  // The link for a Call button, or '' while the number is still a placeholder.
  function tel(investigator) {
    const p = investigator.phone.trim();
    return /^\+?[\d\s().-]{7,}$/.test(p) ? 'tel:' + p.replace(/[^\d+]/g, '') : '';
  }

  function section(title, lines) {
    const kept = lines.filter(Boolean);
    return kept.length ? title.toUpperCase() + '\n' + kept.join('\n') : '';
  }
  const line = (label, value) => (value ? label + ': ' + value : '');

  function hasContent(a) {
    return Boolean(a.brought || a.related || a.mode || a.relation || a.types.length || a.when || a.where ||
      a.settings.length || a.person || a.role || a.witnesses || a.description);
  }

  // Only includes what the person actually answered.
  function body(a, investigator) {
    const parts = [
      investigator ? 'Dear ' + investigator.first + ',' : '',
      'I would like to share a safeguarding concern with you. Please treat this message as confidential.',
      a.share === 'talk' ? 'I would prefer to speak with you directly about my experience rather than write about it here.' : '',
      section('About me', [
        line('Name', a.name), line('Age', a.age), line('Gender', a.gender),
        line('Do I need immediate assistance right now', a.urgent)
      ]),
      section('What brought me here', [a.brought]),
      section('The situation', [
        line('Related to', a.related), line('How it happened', a.mode), line('Connected to', a.relation)
      ]),
      section('What I would like to discuss', [...a.types.map((t) => '- ' + t), line('In a few words', a.otherText)]),
      section('When and where', [
        line('When', a.when), line('Where', a.where), line('During', a.settings.join(', '))
      ]),
      section('People involved', [
        line('Name', a.person), line('Role or relationship', a.role), line('Possible witnesses', a.witnesses)
      ]),
      section('My experience, in my own words', [a.description]),
      section('My contact details', [
        line('Email', a.email), line('Phone', a.phone),
        a.private ? 'I would prefer that my identity is not shared with others.' : ''
      ]),
      'Thank you.'
    ];
    return parts.filter(Boolean).join('\n\n');
  }

  function mailto(investigator, text) {
    // Email apps expect CRLF line breaks.
    return 'mailto:' + investigator.email +
      '?subject=' + encodeURIComponent(SUBJECT) +
      '&body=' + encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
  }

  window.Report = { INVESTIGATORS, SUBJECT, hasContent, body, mailto, tel };
})();
