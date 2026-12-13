/* Turns the answers into a readable email. No page access, no network. */
(function () {
  'use strict';

  // The only place recipient details are defined.
  const INVESTIGATORS = {
    anton: { name: 'Anton Al-Twal', first: 'Anton', email: 'aaltwal@injaz.org.jo' },
    thuraya: { name: 'Thuraya Ibrahim', first: 'Thuraya', email: 'tibrahime@injaz.org.jo' }
  };
  const SUBJECT = 'Confidential Safeguarding Report';

  function section(title, lines) {
    const kept = lines.filter(Boolean);
    return kept.length ? title.toUpperCase() + '\n' + kept.join('\n') : '';
  }
  const line = (label, value) => (value ? label + ': ' + value : '');

  function hasContent(a) {
    return Boolean(a.description || a.types.length || a.otherText || a.when || a.where || a.settings.length ||
      a.person || a.role || a.witnesses || a.more);
  }

  function body(a, investigator) {
    const parts = [
      investigator ? 'Dear ' + investigator.first + ',' : '',
      'I would like to share a safeguarding concern with you. Please treat this message as confidential.',
      section('About me', [
        line('Name', a.name), line('Age', a.age), line('Gender', a.gender),
        line('Do I need immediate assistance right now', a.urgent)
      ]),
      section('What I would like you to know', [a.description]),
      section('Type of concern', [...a.types.map((t) => '- ' + t), line('In my own words', a.otherText)]),
      section('When and where', [
        line('When', a.when), line('Where', a.where), line('During', a.settings.join(', '))
      ]),
      section('People involved', [
        line('Person involved', a.person), line('Role or relationship', a.role), line('Possible witnesses', a.witnesses)
      ]),
      section('Additional information', [a.more]),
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

  window.Report = { INVESTIGATORS, SUBJECT, hasContent, body, mailto };
})();
