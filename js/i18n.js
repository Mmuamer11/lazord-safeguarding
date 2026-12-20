/* English and Arabic. English lives in index.html; Arabic lives here, keyed by data-t.
   The language is kept in the address (?lang=ar), never in cookies or storage. */
(function () {
  'use strict';

  // Page text, matched to data-t="key" (and data-t-attr="attribute:key") in index.html.
  const AR = {
    title: 'الحماية والدعم',
    description: 'مساحة آمنة ومحترمة لمشاركة أي شيء جعلك تشعر بعدم الارتياح أو بعدم الأمان أو بالقلق.',
    skip: 'الانتقال إلى المحتوى',
    brandAlt: 'مؤسسة لازورد',
    brand: 'الحماية والدعم',
    leave: 'مغادرة الموقع',

    heroTitle: 'سلامتك تهمّنا. <em>نحن هنا لنستمع إليك.</em>',
    heroLead: 'إذا مررت بشيء جعلك تشعر بعدم الارتياح أو بعدم الأمان أو بالقلق، يمكنك مشاركته معنا هنا، بهدوء وبالوتيرة التي تناسبك.',
    raise: 'الإبلاغ عن مخاوف',
    heroReassure: 'ليس مطلوبًا منك معرفة كل الإجابات. يكفي أن تشارك ما يريحك مشاركته فقط.',

    pathsTitle: 'من أين نبدأ؟',
    pathsLead: 'ثلاثة مسارات، يمكنك اختيار ما يناسبك منها.',
    raiseTag: 'دعم متى احتجت إليه',
    raiseText: 'سواء حدث الأمر لك أو لشخص آخر، يمكنك إخبارنا به هنا. ليس مطلوبًا منك اليقين، ولا معرفة كل التفاصيل.',
    raisePoint1: 'سؤال واحد في كل مرة، ويمكنك تخطّي أي سؤال',
    raisePoint2: 'يصل فقط إلى الشخص الذي تختار التواصل معه',
    raisePoint3: 'لا يُرسَل شيء إلا عند الضغط على «إرسال» في بريدك الإلكتروني',
    understandTitle: 'فهم الحماية',
    understandText: 'ما معنى الحماية، ولماذا هي مهمة، وكيف تساعد على أن يشعر الجميع بالأمان والاحترام.',
    learnMore: 'معرفة المزيد',
    policiesTitle: 'قراءة السياسات',
    policiesText: 'سياسات الحماية وإرشاداتها الرسمية، مجتمعة في مكان واحد للقراءة أو التنزيل.',
    explorePolicies: 'استكشاف السياسات',

    howTitle: 'محادثة، لا استمارة شكوى',
    how1Title: 'بداية هادئة',
    how1Text: 'بضعة أسئلة بسيطة، سؤال تلو الآخر، ويمكنك تخطّي أيٍّ منها.',
    how2Title: 'اختيار طريقة المشاركة',
    how2Text: 'الكتابة بكلماتك الخاصة، أو ترك الكتابة والتحدث مع أحد مباشرة.',
    how3Title: 'اختيار من تتواصل معه',
    how3Text: 'أنطون الطوال أو ثريا إبراهيم، أيّهما يريحك أكثر.',
    controlTitle: 'القرار لك في كل خطوة',
    controlText: 'الجميع مرحَّب بهم هنا. كل ما تشاركه، مهما كان قدره، كافٍ.',
    control1: 'تخطّي أي سؤال لا تريد الإجابة عنه',
    control2: 'الكتابة بأي لغة',
    control3: 'العودة وتعديل أي شيء قبل الإرسال',
    control5: 'المغادرة في أي وقت. هذا الموقع لا يحتفظ بما تكتبه',
    readyTitle: 'حين تكون جاهزًا',
    readyText: 'إن كنت بحاجة إلى دعم فوري، يمكنك ذكر ذلك في السؤال الأول.',

    backHome: 'العودة إلى الصفحة الرئيسية',
    uTitle: 'ما معنى الحماية؟',
    uLead: 'الحماية تعني الحفاظ على سلامة الناس من الأذى أثناء التعلّم والعمل والمشاركة في الأنشطة والفعاليات والتدريبات والمساحات الإلكترونية، والتأكد من أن كل من يشعر بالقلق يعرف إلى من يتوجّه.',
    uWhyTitle: 'لماذا هي مهمة؟',
    uWhyText: 'من حق الجميع أن يشاركوا دون خوف. حين يفهم الجميع الحماية ويتشاركون مسؤوليتها، تُلاحَظ المخاوف مبكرًا، ويشعر الناس بالقدرة على الحديث، ويمكن معالجة المشكلات قبل أن تكبر.',
    uValuesTitle: 'ما الذي تقوم عليه',
    uValuesLead: 'أربع قيم في صميم الحماية.',
    vSafety: 'السلامة',
    vSafetyText: 'الشعور بالأمان الجسدي والنفسي، وجهًا لوجه وعبر الإنترنت.',
    vRespect: 'الاحترام',
    vRespectText: 'أن يُعامَل كل شخص بلطف وتقدير، وأن يعامل الآخرين بالطريقة نفسها.',
    vDignity: 'الكرامة',
    vDignityText: 'أن يُقدَّر كل شخص لذاته، وأن تُحترم حدوده وخصوصيته وخياراته.',
    vInclusion: 'الشمول',
    vInclusionText: 'أن يكون الجميع موضع ترحيب أيًّا كانت خلفياتهم أو هوياتهم أو قدراتهم أو معتقداتهم، دون إقصاء أحد أو معاملته بظلم.',
    uPreventTitle: 'ما الذي تساعد الحماية على منعه',
    uPreventLead: 'تسعى الحماية إلى منع حدوث ما يلي، وإلى الاستجابة بعناية إن حدث.',
    pHarm: 'الأذى',
    pHarmText: 'كل ما يمسّ سلامة الشخص الجسدية أو النفسية.',
    pAbuse: 'الإساءة',
    pAbuseText: 'حين يتعرّض شخص لسوء المعاملة، سواء أكانت جسدية أم نفسية أم جنسية أم بالإهمال.',
    pExploit: 'الاستغلال',
    pExploitText: 'حين يستغل شخصٌ غيرَه بشكل غير عادل لتحقيق منفعة لنفسه.',
    pHarass: 'المضايقة والتحرّش',
    pHarassText: 'سلوك غير مرغوب فيه يُخيف شخصًا أو يسيء إليه أو يهينه، بما في ذلك عبر الإنترنت.',
    pConduct: 'السلوك غير اللائق',
    pConductText: 'سلوك أو تواصل يتجاوز الحدود الشخصية أو المهنية.',
    uPartTitle: 'لكلٍّ منا دور',
    uPartText: 'الحماية ليست مهمة المختصين وحدهم. ملاحظة ما لا يبدو صحيحًا، والحديث عنه، يساعدان على حماية الجميع. لا يلزم وجود دليل أو يقين للإبلاغ عن مخاوف.',
    ctaTitle: 'إن كان هناك ما يقلقك',
    ctaText: 'يمكنك الإبلاغ عنه بهدوء، وبالوتيرة التي تناسبك، لدى الشخص الذي تختاره.',

    polTitle: 'سياسات الحماية وإرشاداتها',
    polLead: 'ستتوفر هنا الوثائق الرسمية التي توجّه العمل في مجال الحماية، للقراءة والتنزيل.',
    polDocs: 'الوثائق',
    polEmpty: 'ستُنشر هنا سياسات الحماية وإرشاداتها الرسمية.',
    polEmptyMore: 'وإلى ذلك الحين، إن كان هناك ما يقلقك، ما زال بإمكانك الإبلاغ عنه.',
    polPreview: 'هكذا ستظهر كل وثيقة عند نشرها.',
    polPublished: 'تاريخ النشر',
    polLanguage: 'اللغة',
    polView: 'عرض',
    polDownload: 'تنزيل PDF',
    polCtaTitle: 'هل لديك سؤال أو ما يقلقك الآن؟',

    progressNav: 'تقدّمك',
    railNote: 'لا داعي للعجلة. يمكنك العودة إلى أي خطوة لتغيير إجابتك.',
    s1Title: 'أهلًا بك. لنبدأ بقليل عنك.',
    s1Hint: 'يكفي أن تشارك ما يريحك فقط، ويمكنك ترك أي حقل هنا فارغًا.',
    s1Urgent: 'هل تحتاج إلى مساعدة فورية الآن؟',
    yes: 'نعم',
    no: 'لا',
    s1UrgentText: 'إن كنت بحاجة إلى دعم فوري، يمكنك التواصل مباشرة مع أحد مسؤولي الحماية لدينا، واختيار الشخص الذي يريحك الحديث معه أكثر.',
    fullName: 'الاسم الكامل',
    fullNamePh: 'اكتب اسمك الكامل',
    age: 'العمر',
    agePh: 'اكتب عمرك',
    gender: 'الجنس',
    male: 'ذكر',
    female: 'أنثى',
    preferNot: 'أفضّل عدم الإجابة',

    s2Title: 'هل يمكنك إخبارنا بما أتى بك إلى هنا اليوم؟',
    s2Hint: 'اختر الأقرب إلى ما تشعر به، ولا يلزم أن يكون دقيقًا.',
    b1: 'حدث لي شيء ما.',
    b2: 'شهدتُ شيئًا أثار قلقي.',
    b3: 'لديّ قلق بشأن سلامة شخص آخر أو رفاهه.',
    b4: 'أودّ الحديث عن شيء جعلني أشعر بعدم الارتياح.',
    b5: 'لا أعرف كيف أصف ما يقلقني.',

    s3Title: 'هل يمكنك أن تخبرنا بالمزيد قليلًا عن الموقف؟',
    s3Hint: 'يكفي اختيار سريع لكل سؤال، ويمكنك ترك أيٍّ منها.',
    s3Related: 'هل يرتبط الأمر بأيٍّ مما يلي؟',
    anEvent: 'فعالية',
    aTraining: 'تدريب',
    anActivity: 'نشاط',
    aWorkplace: 'مكان عمل',
    anotherInteraction: 'تعامل آخر',
    ratherNot: 'أفضّل عدم القول',
    s3Mode: 'هل حدث ذلك وجهًا لوجه أم عبر الإنترنت؟',
    inPerson: 'وجهًا لوجه',
    online: 'عبر الإنترنت',
    both: 'وجهًا لوجه وعبر الإنترنت',
    s3Relation: 'هل يتعلق الأمر بشخص تعرفه، أم بشخص آخر؟',
    someoneKnow: 'شخص أعرفه',
    someoneWork: 'شخص أعمل معه',
    anotherPerson: 'شخص آخر',
    notSure: 'لستُ متأكدًا',

    s4Title: 'أيٌّ مما يلي يصف على نحو أفضل ما تودّ الحديث عنه؟',
    s4Hint: 'يمكنك اختيار أكثر من خيار. وإن لم يناسبك أيٌّ منها، فلا بأس أبدًا.',
    t1: 'سلوك جعلني أشعر بعدم الارتياح',
    t2: 'تنمّر أو مضايقة',
    t3: 'تمييز',
    t4: 'تواصل أو سلوك غير لائق',
    t5: 'إساءة أو استغلال',
    t6: 'إساءة استخدام السلطة أو النفوذ',
    t7: 'قلق بشأن سلامة شخص ما أو رفاهه',
    somethingElse: 'شيء آخر',
    otherLabel: 'هل تودّ إضافة بضع كلمات؟',
    otherHint: 'تكفي ملاحظة قصيرة، ويمكنك أيضًا ترك هذا الحقل فارغًا.',

    s5Title: 'هل يريحك أن تشاركنا متى وأين حدث ذلك؟',
    s5Hint: 'تكفي فكرة تقريبية. يمكنك ترك أي حقل فارغًا إن لم تتذكر أو فضّلت عدم القول.',
    date: 'التاريخ التقريبي',
    dateHint: 'مثلًا: يوم الثلاثاء الماضي، أو في شهر مارس',
    location: 'المكان',
    locationHint: 'مثلًا: قاعة تدريب، أو عبر الإنترنت',
    s5During: 'هل حدث ذلك خلال أيٍّ مما يلي؟',
    carried: 'نقلنا هذا من إجابتك السابقة، ويمكنك تغييره إن أردت.',
    onlineInteraction: 'تعامل عبر الإنترنت',

    s6Title: 'هل تودّ مشاركة أي معلومات عن الأشخاص المعنيّين؟',
    s6Hint: 'كل ما في هذه الخطوة اختياري. يكفي وصف الشخص إن كنت لا تعرف اسمه.',
    personName: 'الاسم',
    personRole: 'الدور أو الصلة بالموقف',
    witnesses: 'أي شخص ربما رأى ما حدث أو سمعه',

    s7Title: 'كيف تفضّل مشاركة ما يقلقك؟',
    s7Hint: 'الكتابة اختيارية. كلا الخيارين مرحَّب به بالقدر نفسه، ويمكنك تغيير رأيك.',
    way1Title: 'كتابة ما يقلقني هنا',
    way1Text: 'يمكنك مشاركة تجربتك في المساحة المخصصة. ستُضمَّن إجاباتك في الرسالة التي تُرسَل إلى الشخص الذي تختاره.',
    way2Title: 'التحدث مباشرة مع مسؤول الحماية',
    way2Text: 'إن كان الحديث المباشر أكثر راحة لك، يمكنك اختيار أنطون أو ثريا والتواصل معه أو معها دون كتابة تجربتك هنا.',
    q7: 'هل تودّ مشاركة المزيد عن تجربتك بكلماتك الخاصة؟',
    h7: 'يمكنك مشاركة القدر الذي يريحك، قليلًا كان أو كثيرًا. لا ضغط عليك لذكر أي تفاصيل لم يحن وقت مشاركتها بعد.',
    talkTitle: 'لا بأس في ذلك أبدًا',
    talkText: 'لا حاجة إلى كتابة أي شيء هنا. يمكنك المتابعة لاختيار الشخص الذي تودّ التحدث معه.',
    keptText: 'ما كتبته سابقًا لن يُضمَّن في الرسالة، وسيبقى في هذه الصفحة في حال غيّرت رأيك.',

    s8Title: 'مع من يريحك التواصل أكثر بشأن ما يقلقك؟',
    s8Hint: 'ستصل رسالتك إلى الشخص الذي تختاره، وإليه وحده.',
    antonInitial: 'أ',
    anton: 'أنطون الطوال',
    thurayaInitial: 'ث',
    thuraya: 'ثريا إبراهيم',
    contactDetails: 'إضافة بيانات التواصل للمتابعة (اختياري)',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    private: 'أفضّل ألّا تُشارَك هويتي مع آخرين',
    ownAccount: 'تُرسَل رسالتك من حسابك الشخصي، لذا سيرى الشخص الذي تتواصل معه العنوان الذي أُرسلت منه.',
    readFirst: 'قراءة رسالتك أولًا',
    yourEmail: 'رسالتك',
    back: 'رجوع',
    continue: 'متابعة',
    kept: 'تبقى إجاباتك في هذه الصفحة فقط، وتُمحى عند إغلاقها أو إعادة تحميلها.',

    openedTitle: 'خطوة أخيرة: الضغط على «إرسال» في بريدك الإلكتروني',
    urgentReminder: 'ذكرت أنك بحاجة إلى دعم الآن. قد لا تُقرأ الرسالة فورًا، لذا يمكنك الاتصال بدلًا من ذلك.',
    sent: 'أرسلتُ رسالتي',
    helpTitle: 'إن لم يُفتح بريدك الإلكتروني',
    helpText: 'ما زال بإمكانك إرسال بلاغك من أي حساب بريد إلكتروني، مثل Gmail أو Outlook في متصفحك. انسخ هذين الأمرين إلى رسالة جديدة:',
    copyAddress: 'نسخ عنوان البريد',
    copyReport: 'نسخ بلاغي',
    textToCopy: 'النص المطلوب نسخه',
    backToReport: 'العودة إلى بلاغي',

    thanksTitle: 'شكرًا لمشاركتك.',
    thanksLead: 'نقدّر الوقت الذي أخذته لمشاركة ما يقلقك. بعد إرسال رسالتك، تصل مباشرة إلى الشخص الذي اخترته.',
    thanksCopy: 'تبقى نسخة منها في مجلد «المرسَل» في بريدك. إن كان آخرون يستخدمون جهازك أو حساب بريدك، فقد ترغب في حذفها.',
    thanksFeel: 'قد يثير الحديث عمّا حدث مشاعر كثيرة. إن كان ذلك سيساعدك، فقد يفيدك التحدث مع شخص تثق به.',
    finish: 'مسح إجاباتي والإنهاء',

    danger: 'في خطر مباشر؟ تواصل مع خدمات الطوارئ المحلية أو مع شخص تثق به.',
    privacy: 'إشعار الخصوصية',
    pv1: 'من يستلم بلاغك',
    pv1Text: 'الشخص الذي تختاره فقط، أنطون الطوال أو ثريا إبراهيم. يُرسَل البلاغ من حساب بريدك الشخصي، لذا سيظهر له عنوان بريدك.',
    pv2: 'ما يحتفظ به هذا الموقع',
    pv2Text: 'لا شيء مما تكتبه. تبقى إجاباتك في هذه الصفحة على جهازك، وتُمحى عند إغلاقها أو إعادة تحميلها. لا يستخدم الموقع ملفات تعريف الارتباط ولا أي وسيلة تتبّع. قد تحتفظ الشركة التي تستضيف الصفحة بسجلات زيارة أساسية، مثل عناوين IP.',
    pv3: 'بعد الإرسال',
    pv3Text: 'سيحتفظ كلٌّ من مزوّد بريدك ومزوّد بريد الشخص الذي تختاره بنسخة، كما هو الحال مع أي رسالة إلكترونية. قد يحتاج مسؤول الحماية إلى إشراك آخرين للحفاظ على سلامة أحد. يمكنك أن تسأله عن كيفية استخدام معلوماتك.',
    pv4: 'ما لا يمكننا أن نعد به',
    pv4Text: 'لا يمكننا ضمان السرية التامة أو إخفاء الهوية بالكامل. زر «مغادرة الموقع» يمسح إجاباتك ويفتح صفحة أخرى، لكنه لا يحذف هذا الموقع من سجل متصفحك.',
    close: 'إغلاق'
  };

  // Text that the scripts put together. {name} marks a value filled in at the time.
  const UI = {
    en: {
      switchTo: 'العربية', switchLang: 'ar',
      stepOf: 'Step {n} of {total}',
      steps: ['About you', 'What brought you here', 'The situation', 'Type of concern', 'When and where', 'People involved', "How you'd like to share", 'Who to contact'],
      call: 'Call {name}', email: 'Email {name}', contact: 'Contact {name}',
      noNumber: 'Phone number to be added',
      callNote: "You don't have to call. You can also carry on with the questions below whenever you're ready.",
      callNoteMissing: 'A phone number is still being added. You can also carry on with the questions below and contact either of them by email.',
      hintTalk: 'The email says you would prefer to talk, and includes only the answers you have already given. You can change anything before you send it.',
      hintPaste: 'Your report is too long to be filled in automatically. This button copies it and opens your email, where you can paste it.',
      hintReady: 'This opens your email with your report already written. You can change anything before you send it.',
      hintEmpty: "You haven't written anything yet, and that's okay. You can write in the email instead, or go back.",
      pastePlaceholder: '[Please paste your copied report here]',
      opened: 'An email to {name} should now be open with your report inside. Nothing is sent until you press Send.',
      openedPaste: 'An email to {name} should now be open. Paste your report into it, then press Send. Nothing is sent until you do.',
      copiedPaste: 'Your report has been copied. Paste it into your email.',
      copiedAddress: 'Email address copied.',
      copiedReport: 'Report copied. You can use the subject "{subject}".',
      copyFailed: 'Your browser did not allow copying. Please select and copy the text below.',
      langNames: { en: 'English', ar: 'Arabic' },
      and: ' and ', published: 'Published', language: 'Language', view: 'View', download: 'Download PDF',
      viewDoc: 'View {title} (PDF, opens in a new tab)',
      downloadDoc: 'Download {title} (PDF)'
    },
    ar: {
      switchTo: 'English', switchLang: 'en',
      stepOf: 'الخطوة {n} من {total}',
      steps: ['عنك', 'ما الذي أتى بك', 'الموقف', 'نوع المخاوف', 'متى وأين', 'الأشخاص المعنيّون', 'طريقة المشاركة', 'من تتواصل معه'],
      call: 'الاتصال ب{name}', email: 'مراسلة {name}', contact: 'التواصل مع {name}',
      noNumber: 'رقم الهاتف قيد الإضافة',
      callNote: 'الاتصال ليس إلزاميًا. يمكنك أيضًا متابعة الأسئلة أدناه متى شئت.',
      callNoteMissing: 'ما زال رقم الهاتف قيد الإضافة. يمكنك متابعة الأسئلة أدناه والتواصل مع أيٍّ منهما عبر البريد الإلكتروني.',
      hintTalk: 'توضّح الرسالة أنك تفضّل الحديث مباشرة، ولا تتضمن إلا الإجابات التي قدّمتها. يمكنك تعديل أي شيء قبل إرسالها.',
      hintPaste: 'بلاغك أطول من أن يُملأ تلقائيًا. هذا الزر ينسخه ويفتح بريدك الإلكتروني لتلصقه فيه.',
      hintReady: 'هذا الزر يفتح بريدك الإلكتروني وفيه بلاغك مكتوبًا. يمكنك تعديل أي شيء قبل إرساله.',
      hintEmpty: 'لم تكتب شيئًا بعد، ولا بأس في ذلك. يمكنك الكتابة في رسالة البريد مباشرة، أو العودة إلى الخطوات السابقة.',
      pastePlaceholder: '[يُرجى لصق البلاغ المنسوخ هنا]',
      opened: 'يُفترض أن رسالة إلى {name} مفتوحة الآن وفيها بلاغك. لن يُرسَل شيء حتى تضغط على «إرسال».',
      openedPaste: 'يُفترض أن رسالة إلى {name} مفتوحة الآن. الصق بلاغك فيها، ثم اضغط على «إرسال». لن يُرسَل شيء قبل ذلك.',
      copiedPaste: 'تم نسخ بلاغك. الصقه في رسالتك.',
      copiedAddress: 'تم نسخ عنوان البريد.',
      copiedReport: 'تم نسخ البلاغ. يمكنك استخدام العنوان «{subject}».',
      copyFailed: 'لم يسمح متصفحك بالنسخ. يُرجى تحديد النص أدناه ونسخه.',
      langNames: { en: 'الإنجليزية', ar: 'العربية' },
      and: ' و', published: 'تاريخ النشر', language: 'اللغة', view: 'عرض', download: 'تنزيل PDF',
      viewDoc: 'عرض {title} (PDF، يُفتح في علامة تبويب جديدة)',
      downloadDoc: 'تنزيل {title} (PDF)'
    }
  };

  const EN = {};
  const textEls = [...document.querySelectorAll('[data-t]')];
  const attrEls = [...document.querySelectorAll('[data-t-attr]')];
  const pairs = (el) => el.dataset.tAttr.split(';').map((p) => p.split(':'));
  textEls.forEach((el) => { EN[el.dataset.t] = el.innerHTML; });
  attrEls.forEach((el) => pairs(el).forEach(([attr, key]) => { EN[key] = el.getAttribute(attr); }));
  EN.title = document.title;
  const meta = document.querySelector('meta[name=description]');
  EN.description = meta.content;

  let lang = 'en';
  const listeners = [];

  function t(key, vars) {
    const v = UI[lang][key] !== undefined ? UI[lang][key] : UI.en[key];
    if (typeof v !== 'string' || !vars) return v;
    return v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));
  }

  function apply() {
    const words = lang === 'ar' ? AR : EN;
    textEls.forEach((el) => { const v = words[el.dataset.t]; if (v !== undefined) el.innerHTML = v; });
    attrEls.forEach((el) => pairs(el).forEach(([attr, key]) => { if (words[key] !== undefined) el.setAttribute(attr, words[key]); }));
    document.title = words.title;
    meta.content = words.description;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const button = document.getElementById('lang');
    button.querySelector('span').textContent = t('switchTo');
    button.lang = t('switchLang');
  }

  function set(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    apply();
    // Keep the choice in the address so a reload keeps it. No cookies, no storage.
    const url = new URL(location.href);
    // English is named in the address only when the browser would otherwise choose Arabic.
    if (lang === 'ar' || browserAr) url.searchParams.set('lang', lang); else url.searchParams.delete('lang');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    listeners.forEach((fn) => fn(lang));
  }

  const asked = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  const browserAr = /^ar\b/i.test(browser);
  lang = asked === 'ar' || asked === 'en' ? asked : browserAr ? 'ar' : 'en';
  apply();

  // A slow cross-fade between languages where the browser supports it (and motion is welcome).
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.getElementById('lang').addEventListener('click', () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    if (document.startViewTransition && !calm.matches) {
      document.documentElement.classList.add('lang-fade');
      const vt = document.startViewTransition(() => set(next));
      vt.finished.finally(() => document.documentElement.classList.remove('lang-fade'));
    } else set(next);
  });

  window.I18n = { t, lang: () => lang, set, onChange: (fn) => listeners.push(fn) };
})();
