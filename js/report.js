/* Investigator details, and the email built from the answers. No page access, no network. */
(function () {
  'use strict';

  // The only place investigator details are defined.
  // PHONE NUMBERS: replace each placeholder below with the real number, including the
  // country code, for example '+962 7X XXX XXXX'. The Call buttons switch on by themselves.
  const INVESTIGATORS = {
    anton: {
      name: 'Anton Al-Tawal', first: 'Anton', email: 'aaltwal@injaz.org.jo', phone: 'ANTON_PHONE_NUMBER',
      ar: { name: 'أنطون الطوال', first: 'أنطون', dear: 'عزيزي أنطون،' }
    },
    thuraya: {
      name: 'Thuraya Ibrahim', first: 'Thuraya', email: 'tibrahime@injaz.org.jo', phone: 'THURAYA_PHONE_NUMBER',
      ar: { name: 'ثريا إبراهيم', first: 'ثريا', dear: 'عزيزتي ثريا،' }
    }
  };
  const SUBJECT = 'Confidential Safeguarding Report';
  const SUBJECT_AR = 'بلاغ حماية سري | ' + SUBJECT;

  // The email is written in the language the visitor used on the page.
  const WORDS = {
    en: {
      dear: (who) => 'Dear ' + who.first + ',',
      intro: 'I would like to share a safeguarding concern with you. Please treat this message as confidential.',
      talk: 'I would prefer to speak with you directly about my experience rather than write about it here.',
      aboutMe: 'About me', name: 'Name', age: 'Age', gender: 'Gender', urgent: 'Do I need immediate assistance right now',
      brought: 'What brought me here',
      situation: 'The situation', related: 'Related to', mode: 'How it happened', relation: 'Connected to',
      discuss: 'What I would like to discuss', fewWords: 'In a few words',
      whenWhere: 'When and where', when: 'When', where: 'Where', during: 'During', join: ', ',
      people: 'People involved', person: 'Name', role: 'Role or relationship', witnesses: 'Possible witnesses',
      experience: 'My experience, in my own words',
      contact: 'My contact details', email: 'Email', phone: 'Phone',
      private: 'I would prefer that my identity is not shared with others.',
      thanks: 'Thank you.'
    },
    ar: {
      dear: (who) => who.ar.dear,
      intro: 'أودّ أن أشاركك أمرًا يتعلق بالحماية. يُرجى التعامل مع هذه الرسالة بسرية.',
      talk: 'أفضّل الحديث معك مباشرة عن تجربتي بدلًا من الكتابة عنها هنا.',
      aboutMe: 'عنّي', name: 'الاسم', age: 'العمر', gender: 'الجنس', urgent: 'هل أحتاج إلى مساعدة فورية الآن',
      brought: 'ما الذي أتى بي',
      situation: 'الموقف', related: 'يرتبط بـ', mode: 'كيف حدث', relation: 'يتعلق بـ',
      discuss: 'ما أودّ الحديث عنه', fewWords: 'بكلمات قليلة',
      whenWhere: 'متى وأين', when: 'متى', where: 'أين', during: 'خلال', join: '، ',
      people: 'الأشخاص المعنيّون', person: 'الاسم', role: 'الدور أو الصلة', witnesses: 'شهود محتملون',
      experience: 'تجربتي بكلماتي',
      contact: 'بيانات التواصل الخاصة بي', email: 'البريد الإلكتروني', phone: 'الهاتف',
      private: 'أفضّل ألّا تُشارَك هويتي مع آخرين.',
      thanks: 'شكرًا لك.'
    }
  };

  const subject = (lang) => (lang === 'ar' ? SUBJECT_AR : SUBJECT);
  const nameOf = (who, lang) => (lang === 'ar' ? who.ar.name : who.name);
  const firstOf = (who, lang) => (lang === 'ar' ? who.ar.first : who.first);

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
  function body(a, investigator, lang) {
    const w = WORDS[lang] || WORDS.en;
    const parts = [
      investigator ? w.dear(investigator) : '',
      w.intro,
      a.share === 'talk' ? w.talk : '',
      section(w.aboutMe, [
        line(w.name, a.name), line(w.age, a.age), line(w.gender, a.gender), line(w.urgent, a.urgent)
      ]),
      section(w.brought, [a.brought]),
      section(w.situation, [
        line(w.related, a.related), line(w.mode, a.mode), line(w.relation, a.relation)
      ]),
      section(w.discuss, [...a.types.map((t) => '- ' + t), line(w.fewWords, a.otherText)]),
      section(w.whenWhere, [
        line(w.when, a.when), line(w.where, a.where), line(w.during, a.settings.join(w.join))
      ]),
      section(w.people, [
        line(w.person, a.person), line(w.role, a.role), line(w.witnesses, a.witnesses)
      ]),
      section(w.experience, [a.description]),
      section(w.contact, [
        line(w.email, a.email), line(w.phone, a.phone), a.private ? w.private : ''
      ]),
      w.thanks
    ];
    return parts.filter(Boolean).join('\n\n');
  }

  function mailto(investigator, text, lang) {
    // Email apps expect CRLF line breaks.
    return 'mailto:' + investigator.email +
      '?subject=' + encodeURIComponent(subject(lang)) +
      '&body=' + encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
  }

  window.Report = { INVESTIGATORS, subject, nameOf, firstOf, hasContent, body, mailto, tel };
})();
