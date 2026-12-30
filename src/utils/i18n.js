// Complete English <-> Hindi translations and DOM sync helpers.

export const PHOTO_CAPTIONS = {
  en: [
    'A little sparkle, a lot of us',
    'Our quiet kind of magic',
    'Birthday wishes, side by side',
    'Together is our favorite place',
    'A moment wrapped in gold',
    'Flowers, just because',
    'A little Akshay moment',
    'The evening we will remember',
    'A little birthday sweetness',
    'Close to my favorite person',
    'One more memory under the lights',
    'Our favorite kind of dance',
    'When the night felt like ours',
  ],
  hi: [
    'थोड़ी सी चमक, ढेर सारा हम',
    'हमारा अपना प्यारा सा मैजिक',
    'बर्थडे विशेज़, एक-दूसरे के साथ',
    'साथ होना ही सबसे बेस्ट जगह है',
    'गोल्डन लाइट्स में एक प्यारा पल',
    'फ्लावर्स, बस प्यार से',
    'अक्षय का एक प्यारा मोमेंट',
    'वो शाम जो हमेशा याद रहेगी',
    'बर्थडे की थोड़ी सी मिठास',
    'अपने फेवरेट इंसान के साथ',
    'रोशनी के नीचे एक और मेमोरी',
    'हमारा फेवरेट डांस मोमेंट',
    'जब पूरी रात सिर्फ हमारी लगी',
  ],
};

export const DEFAULT_WISHES_BY_LANG = {
  en: [
    {
      name: 'Mummy & Papa',
      vibe: '♥ Endless Joy',
      text: 'May your bond always stay filled with warmth, patience, and laughter. Our endless blessings to you both.',
    },
    {
      name: 'Riya & Friends',
      vibe: '✦ Lifetime of Laughter',
      text: 'From Akshay’s birthday hello to Vanshika’s birthday engagement—the cutest love story ever!',
    },
    {
      name: 'Family',
      vibe: '✿ Blessed Together',
      text: 'Counting down the days to 17 June 2027 so we can celebrate your forever in style.',
    },
  ],
  hi: [
    {
      name: 'मम्मी & पापा',
      vibe: '♥ ढेर सारी खुशियाँ',
      text: 'आपका बॉन्ड हमेशा प्यार, पेशेंस और हँसी से भरा रहे। आप दोनों को हमारा ढेर सारा आशीर्वाद।',
    },
    {
      name: 'रिया & फ्रेंड्स',
      vibe: '✦ हँसी-मज़ाक वाला साथ',
      text: 'अक्षय के बर्थडे के पहले हैलो से वंशिका के बर्थडे की सगाई तक—सबसे क्यूट लव स्टोरी!',
    },
    {
      name: 'फैमिली',
      vibe: '✿ हमेशा ब्लेस्ड जोड़ी',
      text: '17 जून 2027 का बेसब्री से इंतज़ार है ताकि हम सब मिलकर आपका फॉरएवर सेलिब्रेट कर सकें।',
    },
  ],
};

export const TRANSLATIONS = {
  en: {
    pageTitle: 'Akshay & Vanshika — Our Engagement',
    welcomeEyebrow: '<span>✦</span> A LITTLE PROMISE, A LOT OF LOVE <span>✦</span>',
    welcomeNames: 'Akshay <i>&amp;</i> Vanshika',
    welcomeMessage: 'A new chapter is waiting inside',
    welcomeOpen: 'CLICK TO OPEN OUR STORY <span aria-hidden="true">↗</span>',
    welcomeDate: '17 JUNE 2027 <span>·</span> THEIR ENGAGEMENT DAY',
    langPrompt: 'CHOOSE YOUR LANGUAGE · अपनी भाषा चुनें',

    navHome: 'HOME',
    navMemories: 'MEMORIES',
    navStory: 'OUR STORY',
    navBlessings: 'BLESSINGS',
    navCta: 'SAVE THE DATE <span aria-hidden="true">↗</span>',

    heroEyebrow: '<span></span> A BEAUTIFUL BEGINNING <span></span>',
    heroTitle: 'Akshay <i>&amp;</i> Vanshika',
    heroCopy: 'Two hearts, one promise, and a lifetime of<br class="desktop-break" /> little moments waiting to unfold.',
    heroDateLabel: 'ENGAGEMENT DAY',
    heroDateValue: '17 JUNE 2027',
    heroBtn: 'JOIN OUR CELEBRATION <span aria-hidden="true">↗</span>',
    artCaption: 'A day to remember <span>·</span> A love to keep',
    sideNote: 'MADE WITH LOVE <span>✦</span> ALWAYS',
    scrollCue: '<span class="scroll-cue__line"></span> SCROLL TO EXPLORE',

    garlandIntro: 'A FEW MOMENTS TO KEEP FOREVER',
    garlandCountSuffix: '/ 13 MEMORIES OPENED',
    garlandRevealAll: 'REVEAL ALL MEMORIES <span aria-hidden="true">✦</span>',
    garlandFoldAll: 'FOLD ALL BACK <span aria-hidden="true">↺</span>',
    garlandSlideshow: 'VIEW GALLERY <span aria-hidden="true">↗</span>',
    garlandHint: 'TAP ANY POLAROID TO REVEAL · TAP AGAIN TO ZOOM <span aria-hidden="true">✦</span>',
    garlandBackLabel: 'OUR STORY',

    celebrationKicker: '<span>✦</span> FROM A HELLO TO FOREVER <span>✦</span>',
    celebrationTitle: 'It began with a birthday,<br /><i>and grew into forever.</i>',
    celebrationCopy: 'Some dates become special twice over. On Akshay’s birthday, a conversation began—and with it, their story. Now they’re ready for the next chapter.',
    celebrationSig: 'Akshay <span>&amp;</span> Vanshika',
    celebrationNote: 'To our family and friends: thank you for being part of our story. Your love makes every little moment brighter.',

    counterCounting: 'COUNTDOWN TO THEIR YES',
    counterSince: 'DAYS SINCE THEY SAID YES',
    unitDays: 'DAYS',
    unitHours: 'HOURS',
    unitMinutes: 'MINUTES',
    unitSeconds: 'SECONDS',
    journeyStart: '18 APR 2026 · FIRST HELLO',
    journeyMidSuffix: '% OF THE JOURNEY',
    journeyEnd: '17 JUN 2027 · ENGAGEMENT',

    stop1Month: 'APRIL',
    stop1Kicker: 'THE FIRST HELLO',
    stop1Title: 'A birthday, two wishes, one beginning',
    stop1Copy: 'On Akshay’s birthday, their first conversation began. That day, something just felt right—and their story started.',
    stop2Month: 'JUNE',
    stop2Kicker: 'THE NEXT CHAPTER',
    stop2Title: 'Vanshika’s birthday, their engagement day',
    stop2Copy: 'Now, on Vanshika’s birthday, they’ll celebrate a new promise together—surrounded by the people they love.',

    promisesKicker: 'TAP AN ARCH TO REVEAL THEIR NOTE',
    p1Num: '01 <span>·</span> TWO BIRTHDAYS',
    p1Title: 'Destiny’s Dates',
    p1Desc: '18 April gave them their first spark; 17 June seals it into a lifelong promise.',
    p1Small: 'SECRET NOTE · 01',
    p1Secret: 'Every birthday candle we ever wished upon quietly led us to each other.',
    p2Num: '02 <span>·</span> THE PROMISE',
    p2Title: 'Always &amp; Everyday',
    p2Desc: 'To keep choosing laughter on hard days, calm in busy ones, and hand-in-hand always.',
    p2Small: 'THEIR VOW · 02',
    p2Secret: 'Not just for the big celebrations, but for every ordinary evening in between.',
    p3Num: '03 <span>·</span> WITH LOVE',
    p3Title: 'Surrounded By You',
    p3Desc: 'Our parents, siblings, and closest friends turn this milestone into home.',
    p3Small: 'FOR OUR GUESTS · 03',
    p3Secret: 'Your blessings and warm smiles are the real magic of 17 June 2027.',
    cardOpen: 'OPEN NOTE <span>✦</span>',
    cardClose: 'FLIP BACK ↺',

    saveDateKicker: 'SAVE THE DATE',
    detailDateLbl: 'DATE',
    detailDateVal: '17 June 2027',
    detailTimeLbl: 'TIME',
    detailTimeVal: 'Shared with your invitation',
    detailVenueLbl: 'VENUE',
    detailVenueVal: 'Shared privately with guests',
    calGoogle: 'ADD TO GOOGLE CALENDAR <span aria-hidden="true">↗</span>',
    calIcs: 'DOWNLOAD INVITE (.ICS) <span aria-hidden="true">↓</span>',
    detailNote: 'Venue and map details will be shared personally.',

    wishesKicker: 'ASHIRWAD &amp; LOVE NOTES',
    wishesTitle: 'Leave a blessing',
    wishesSub: 'Send a little warmth for Akshay &amp; Vanshika’s new beginning—watch your wish glow on their keepsake wall.',
    wishNamePlaceholder: 'Your name (e.g. Riya, Chacha Ji)',
    wishTextPlaceholder: 'Write a short blessing or sweet wish for the couple...',
    wishSubmit: 'PIN BLESSING TO WALL <span aria-hidden="true">✦</span>',
    wishVibes: ['♥ Endless Joy', '✦ Lifetime of Laughter', '✿ Blessed Together', '♡ Forever & Always'],

    rsvpKicker: 'WE WOULD LOVE TO CELEBRATE WITH YOU',
    rsvpTitle: 'Kindly reply',
    rsvpNameLbl: 'Your name',
    rsvpNamePh: 'Type your name',
    rsvpAttendLbl: 'Will you join us?',
    rsvpAttendOpts: ['Please choose', 'Yes, I’ll be there', 'Sorry, I can’t make it'],
    rsvpGuestsLbl: 'Guests coming',
    rsvpNoteLbl: 'A sweet note or song request (optional)',
    rsvpNotePh: 'e.g. Can’t wait to dance!',
    rsvpSubmit: 'SEND RSVP ON WHATSAPP <span aria-hidden="true">↗</span>',
    rsvpSentStatus: 'WhatsApp is opening with your RSVP. Review it and tap send.',
    passTag: 'KEEPSAKE PASS · A &amp; V',
    passMeta: '17 June 2027 · Akshay &amp; Vanshika’s Engagement',
    passGuestsSuffix: 'Guest(s)',
    passWishes: 'With Warm Wishes',

    footerNames: 'AKSHAY &amp; VANSHIKA',
    footerTag: 'OUR STORY, JUST BEGINNING',
    chimeOn: 'HUM TERE PYAR MEIN · ON',
    chimeOff: 'PLAY SONG',
  },
  hi: {
    pageTitle: 'अक्षय & वंशिका — हमारी सगाई',
    welcomeEyebrow: '<span>✦</span> एक छोटा सा प्रॉमिस, ढेर सारा प्यार <span>✦</span>',
    welcomeNames: 'अक्षय <i>&amp;</i> वंशिका',
    welcomeMessage: 'एक नया चैप्टर अंदर आपका इंतज़ार कर रहा है',
    welcomeOpen: 'हमारी स्टोरी खोलने के लिए क्लिक करें <span aria-hidden="true">↗</span>',
    welcomeDate: '17 जून 2027 <span>·</span> सगाई का दिन',
    langPrompt: 'CHOOSE LANGUAGE · किस भाषा में देखना है?',

    navHome: 'होम',
    navMemories: 'फोटोज़',
    navStory: 'हमारी स्टोरी',
    navBlessings: 'आशीर्वाद',
    navCta: 'सेव द डेट <span aria-hidden="true">↗</span>',

    heroEyebrow: '<span></span> एक प्यारी सी शुरुआत <span></span>',
    heroTitle: 'अक्षय <i>&amp;</i> वंशिका',
    heroCopy: 'दो दिल, एक प्रॉमिस, और ज़िंदगी भर के<br class="desktop-break" /> छोटे-छोटे प्यारे मोमेंट्स का इंतज़ार।',
    heroDateLabel: 'सगाई का दिन',
    heroDateValue: '17 जून 2027',
    heroBtn: 'सेलिब्रेशन में शामिल हों <span aria-hidden="true">↗</span>',
    artCaption: 'एक यादगार दिन <span>·</span> हमेशा का प्यार',
    sideNote: 'प्यार से बना <span>✦</span> हमेशा के लिए',
    scrollCue: '<span class="scroll-cue__line"></span> नीचे देखने के लिए स्क्रॉल करें',

    garlandIntro: 'कुछ प्यारे मोमेंट्स हमेशा के लिए',
    garlandCountSuffix: '/ 13 फोटोज़ खुलीं',
    garlandRevealAll: 'सारी फोटोज़ देखें <span aria-hidden="true">✦</span>',
    garlandFoldAll: 'सारी बंद करें <span aria-hidden="true">↺</span>',
    garlandSlideshow: 'गैलरी देखें <span aria-hidden="true">↗</span>',
    garlandHint: 'फोटो देखने के लिए टैप करें · बड़ा करने के लिए फिर टैप करें <span aria-hidden="true">✦</span>',
    garlandBackLabel: 'हमारी स्टोरी',

    celebrationKicker: '<span>✦</span> एक हैलो से फॉरएवर तक <span>✦</span>',
    celebrationTitle: 'एक बर्थडे से शुरू हुई बात,<br /><i>और हमेशा के साथ में बदल गई।</i>',
    celebrationCopy: 'कुछ तारीखें डबल स्पेशल हो जाती हैं। अक्षय के बर्थडे पर पहली बातचीत शुरू हुई—और वहीं से उनकी स्टोरी स्टार्ट हुई। अब वे अगले चैप्टर के लिए रेडी हैं।',
    celebrationSig: 'अक्षय <span>&amp;</span> वंशिका',
    celebrationNote: 'हमारी फैमिली और फ्रेंड्स के लिए: हमारी स्टोरी का हिस्सा बनने के लिए दिल से थैंक यू। आपके प्यार से हर पल और खास बन जाता है।',

    counterCounting: 'सगाई के दिन का काउंटडाउन',
    counterSince: 'सगाई को हुए दिन',
    unitDays: 'दिन',
    unitHours: 'घंटे',
    unitMinutes: 'मिनट',
    unitSeconds: 'सेकंड',
    journeyStart: '18 अप्रैल 2026 · पहला हैलो',
    journeyMidSuffix: '% सफ़र पूरा',
    journeyEnd: '17 जून 2027 · सगाई',

    stop1Month: 'अप्रैल',
    stop1Kicker: 'पहला हैलो',
    stop1Title: 'एक बर्थडे, दो विशेज़, और एक शुरुआत',
    stop1Copy: 'अक्षय के बर्थडे पर उनकी पहली बात शुरू हुई। उस दिन कुछ बहुत सही लगा—और उनकी स्टोरी शुरू हो गई।',
    stop2Month: 'जून',
    stop2Kicker: 'अगला चैप्टर',
    stop2Title: 'वंशिका का बर्थडे, और उनकी सगाई का दिन',
    stop2Copy: 'अब वंशिका के बर्थडे पर, वे अपने सबसे खास लोगों के बीच एक नया प्रॉमिस सेलिब्रेट करेंगे।',

    promisesKicker: 'नोट पढ़ने के लिए कार्ड पर टैप करें',
    p1Num: '01 <span>·</span> दो बर्थडे',
    p1Title: 'किस्मत की तारीखें',
    p1Desc: '18 अप्रैल ने पहली स्पार्क दी; 17 जून इसे ज़िंदगी भर के प्रॉमिस में बदल देगा।',
    p1Small: 'खास नोट · 01',
    p1Secret: 'हर बर्थडे पर हमने जो भी विश माँगी, वो चुपचाप हमें एक-दूसरे के पास ले आई।',
    p2Num: '02 <span>·</span> हमारा प्रॉमिस',
    p2Title: 'हमेशा और हर दिन',
    p2Desc: 'मुश्किल दिनों में हँसी, बिज़ी दिनों में सुकून, और हमेशा एक-दूसरे का हाथ थामे रहने का वादा।',
    p2Small: 'उनका प्रॉमिस · 02',
    p2Secret: 'सिर्फ बड़े सेलिब्रेशन्स के लिए नहीं, बल्कि बीच की हर आम शाम को स्पेशल बनाने के लिए।',
    p3Num: '03 <span>·</span> प्यार के साथ',
    p3Title: 'आप सबके साथ',
    p3Desc: 'हमारे मम्मी-पापा, भाई-बहन और क्लोज़ फ्रेंड्स इस दिन को घर जैसा बना देते हैं।',
    p3Small: 'गेस्ट्स के लिए · 03',
    p3Secret: 'आपका आशीर्वाद और प्यारी स्माइल ही 17 जून 2027 का असली मैजिक है।',
    cardOpen: 'नोट खोलें <span>✦</span>',
    cardClose: 'वापस पलटें ↺',

    saveDateKicker: 'सेव द डेट',
    detailDateLbl: 'तारीख',
    detailDateVal: '17 जून 2027',
    detailTimeLbl: 'टाइम',
    detailTimeVal: 'इनविटेशन के साथ शेयर होगा',
    detailVenueLbl: 'वेन्यू',
    detailVenueVal: 'गेस्ट्स को पर्सनली शेयर किया जाएगा',
    calGoogle: 'GOOGLE CALENDAR में सेव करें <span aria-hidden="true">↗</span>',
    calIcs: 'इनवाइट डाउनलोड करें (.ICS) <span aria-hidden="true">↓</span>',
    detailNote: 'वेन्यू और लोकेशन की डिटेल्स पर्सनली भेजी जाएँगी।',

    wishesKicker: 'आशीर्वाद &amp; लव नोट्स',
    wishesTitle: 'अपना आशीर्वाद दें',
    wishesSub: 'अक्षय और वंशिका की नई शुरुआत के लिए एक प्यारी सी विश भेजें—आपका नोट इस वॉल पर दिखेगा।',
    wishNamePlaceholder: 'आपका नाम (जैसे: रिया, चाचा जी)',
    wishTextPlaceholder: 'कपल के लिए एक छोटा सा आशीर्वाद या प्यारी विश लिखें...',
    wishSubmit: 'वॉल पर विश पिन करें <span aria-hidden="true">✦</span>',
    wishVibes: ['♥ ढेर सारी खुशियाँ', '✦ हँसी-मज़ाक वाला साथ', '✿ हमेशा ब्लेस्ड जोड़ी', '♡ फॉरएवर एंड ऑलवेज'],

    rsvpKicker: 'आपके साथ सेलिब्रेट करके बहुत अच्छा लगेगा',
    rsvpTitle: 'प्लीज़ रिप्लाई करें',
    rsvpNameLbl: 'आपका नाम',
    rsvpNamePh: 'अपना नाम लिखें',
    rsvpAttendLbl: 'क्या आप आएँगे?',
    rsvpAttendOpts: ['प्लीज़ चुनें', 'हाँ, मैं ज़रूर आऊँगा/आऊँगी', 'सॉरी, मैं नहीं आ पाऊँगा/पाऊँगी'],
    rsvpGuestsLbl: 'कितने गेस्ट्स आएँगे',
    rsvpNoteLbl: 'कोई प्यारा नोट या सॉन्ग रिक्वेस्ट (ऑप्शनल)',
    rsvpNotePh: 'जैसे: डांस करने के लिए रेडी हूँ!',
    rsvpSubmit: 'WHATSAPP पर RSVP भेजें <span aria-hidden="true">↗</span>',
    rsvpSentStatus: 'आपके RSVP के साथ WhatsApp खुल रहा है। चेक करके सेंड दबा दें।',
    passTag: 'कीपसेक पास · A &amp; V',
    passMeta: '17 जून 2027 · अक्षय &amp; वंशिका की सगाई',
    passGuestsSuffix: 'गेस्ट',
    passWishes: 'ढेर सारी विशेज़ के साथ',

    footerNames: 'अक्षय &amp; वंशिका',
    footerTag: 'हमारी स्टोरी, बस अभी शुरू हुई है',
    chimeOn: 'हम तेरे प्यार में · ऑन',
    chimeOff: 'सॉन्ग चलाएँ',
  },
};

function setText(selector, text) {
  const el = document.querySelector(selector);
  if (el) el.textContent = text;
}

function setHtml(selector, html) {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = html;
}

function setInputInLabel(labelSelector, labelText, placeholder) {
  const label = document.querySelector(labelSelector);
  if (!label) return;
  const textNode = Array.from(label.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
  if (textNode) textNode.textContent = labelText;
  const input = label.querySelector('input');
  if (input && placeholder) input.placeholder = placeholder;
}

/**
 * Applies all translations across the DOM for 'en' or 'hi'.
 */
export function applyLanguage(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  document.documentElement.classList.toggle('lang-hi', lang === 'hi');
  document.title = t.pageTitle;

  /* Welcome cover */
  setText('.lang-prompt__label', t.langPrompt);
  setHtml('.welcome-cover__eyebrow', t.welcomeEyebrow);
  setHtml('.welcome-cover__names', t.welcomeNames);
  setText('.welcome-cover__message', t.welcomeMessage);
  setHtml('.welcome-cover__open', t.welcomeOpen);
  setHtml('.welcome-cover__date', t.welcomeDate);

  /* Header nav */
  setText('.site-nav a[href="#home"]', t.navHome);
  setText('.site-nav a[href="#memories"]', t.navMemories);
  setText('.site-nav a[href="#celebration"]', t.navStory);
  setText('.site-nav a[href="#wishes"]', t.navBlessings);
  setHtml('.site-nav .nav-cta', t.navCta);

  /* Hero */
  setHtml('.hero-content .eyebrow', t.heroEyebrow);
  setHtml('#hero-title', t.heroTitle);
  setHtml('.hero-copy', t.heroCopy);
  setText('.hero-date small', t.heroDateLabel);
  setText('.hero-date strong', t.heroDateValue);
  setHtml('.hero-button', t.heroBtn);
  setHtml('.art-caption', t.artCaption);
  setHtml('.side-note', t.sideNote);
  setHtml('.scroll-cue', t.scrollCue);

  /* Garland */
  setText('.photo-garland__intro', t.garlandIntro);
  setHtml('[data-garland-slideshow]', t.garlandSlideshow);
  setHtml('.photo-garland__hint', t.garlandHint);
  document.querySelectorAll('.garland-photo__back small').forEach((el) => {
    el.textContent = t.garlandBackLabel;
  });
  const captions = PHOTO_CAPTIONS[lang] || PHOTO_CAPTIONS.en;
  document.querySelectorAll('.garland-photo').forEach((photo, index) => {
    const captionEl = photo.querySelector('.garland-photo__caption');
    if (captionEl) captionEl.textContent = captions[index % captions.length];
  });

  /* Celebration intro */
  setHtml('.celebration__intro .section-kicker', t.celebrationKicker);
  setHtml('#celebration-title', t.celebrationTitle);
  setText('.celebration__copy', t.celebrationCopy);
  setHtml('.celebration__signature', t.celebrationSig);
  setText('.celebration__note', t.celebrationNote);

  /* Counter units & journey meter */
  const unitSmalls = document.querySelectorAll('.moment-counter__units small');
  [t.unitDays, t.unitHours, t.unitMinutes, t.unitSeconds].forEach((lbl, idx) => {
    if (unitSmalls[idx]) unitSmalls[idx].textContent = lbl;
  });
  const meterSpans = document.querySelectorAll('.journey-meter__labels span');
  if (meterSpans[0]) meterSpans[0].textContent = t.journeyStart;
  if (meterSpans[1]) meterSpans[1].textContent = t.journeyEnd;

  /* Timeline */
  const stops = document.querySelectorAll('.timeline-stop');
  if (stops[0]) {
    const dateEl = stops[0].querySelector('.timeline-stop__date');
    if (dateEl) dateEl.innerHTML = `<span>18</span> ${t.stop1Month} <small>2026</small>`;
    const k = stops[0].querySelector('.story-card__number');
    const h = stops[0].querySelector('h3');
    const p = stops[0].querySelector('.timeline-stop__story > p:last-child');
    if (k) k.textContent = t.stop1Kicker;
    if (h) h.textContent = t.stop1Title;
    if (p) p.textContent = t.stop1Copy;
    setText('[data-stop1-pill]', `18 ${t.stop1Month} 2026`);
  }
  if (stops[1]) {
    const dateEl = stops[1].querySelector('.timeline-stop__date');
    if (dateEl) dateEl.innerHTML = `<span>17</span> ${t.stop2Month} <small>2027</small>`;
    const k = stops[1].querySelector('.story-card__number');
    const h = stops[1].querySelector('h3');
    const p = stops[1].querySelector('.timeline-stop__story > p:last-child');
    if (k) k.textContent = t.stop2Kicker;
    if (h) h.textContent = t.stop2Title;
    if (p) p.textContent = t.stop2Copy;
    setText('[data-stop2-pill]', `17 ${t.stop2Month} 2027`);
  }

  /* 3 Arched Keepsake Cards */
  setText('.keepsake-promises > .event-details__kicker', t.promisesKicker);
  const cards = document.querySelectorAll('.promise-card');
  const cardData = [
    [t.p1Num, t.p1Title, t.p1Desc, t.p1Small, t.p1Secret],
    [t.p2Num, t.p2Title, t.p2Desc, t.p2Small, t.p2Secret],
    [t.p3Num, t.p3Title, t.p3Desc, t.p3Small, t.p3Secret],
  ];
  cards.forEach((card, idx) => {
    const item = cardData[idx];
    if (!item) return;
    const num = card.querySelector('.story-card__number');
    const h3 = card.querySelector('h3');
    const desc = card.querySelector('.promise-card__desc');
    const tap = card.querySelector('.promise-card__tap');
    const small = card.querySelector('.promise-card__secret small');
    const secret = card.querySelector('.promise-card__secret p');
    const close = card.querySelector('.promise-card__close');
    if (num) num.innerHTML = item[0];
    if (h3) h3.innerHTML = item[1];
    if (desc) desc.textContent = item[2];
    if (tap) tap.innerHTML = t.cardOpen;
    if (small) small.textContent = item[3];
    if (secret) secret.textContent = item[4];
    if (close) close.textContent = t.cardClose;
  });

  /* Save the Date */
  setText('.event-details > .event-details__kicker', t.saveDateKicker);
  const detailCols = document.querySelectorAll('.event-details__items > div');
  const detailValues = [
    [t.detailDateLbl, t.detailDateVal],
    [t.detailTimeLbl, t.detailTimeVal],
    [t.detailVenueLbl, t.detailVenueVal],
  ];
  detailCols.forEach((col, idx) => {
    const pair = detailValues[idx];
    if (!pair) return;
    const sm = col.querySelector('small');
    const st = col.querySelector('strong');
    if (sm) sm.textContent = pair[0];
    if (st) st.textContent = pair[1];
  });
  setHtml('.calendar-btn:not(.calendar-btn--outline)', t.calGoogle);
  setHtml('[data-download-ics]', t.calIcs);
  setText('.event-details__note', t.detailNote);

  /* Wishes section */
  setHtml('#wishes .event-details__kicker', t.wishesKicker);
  setText('#wishes-title', t.wishesTitle);
  setHtml('.wishes-section__sub', t.wishesSub);
  const wishName = document.querySelector('input[name="wishName"]');
  const wishText = document.querySelector('textarea[name="wishText"]');
  if (wishName) wishName.placeholder = t.wishNamePlaceholder;
  if (wishText) wishText.placeholder = t.wishTextPlaceholder;
  setHtml('.wish-submit', t.wishSubmit);
  const wishSelect = document.querySelector('select[name="wishVibe"]');
  if (wishSelect) {
    Array.from(wishSelect.options).forEach((opt, idx) => {
      if (t.wishVibes[idx]) {
        opt.textContent = t.wishVibes[idx];
        opt.value = t.wishVibes[idx];
      }
    });
    wishSelect.dispatchEvent(new Event('av:refresh-options'));
  }

  /* RSVP section */
  setText('#rsvp .event-details__kicker', t.rsvpKicker);
  setText('#rsvp-title', t.rsvpTitle);
  setInputInLabel('.rsvp-form label:nth-of-type(1)', t.rsvpNameLbl, t.rsvpNamePh);
  setInputInLabel('.rsvp-form label:nth-of-type(2)', t.rsvpAttendLbl);
  setInputInLabel('.rsvp-form__guests', t.rsvpGuestsLbl);
  setInputInLabel('.rsvp-form label:nth-of-type(4)', t.rsvpNoteLbl, t.rsvpNotePh);

  const attendSelect = document.querySelector('select[name="attendance"]');
  if (attendSelect) {
    Array.from(attendSelect.options).forEach((opt, idx) => {
      if (t.rsvpAttendOpts[idx]) opt.textContent = t.rsvpAttendOpts[idx];
    });
    attendSelect.dispatchEvent(new Event('av:refresh-options'));
  }
  setHtml('.rsvp-form button[type="submit"]', t.rsvpSubmit);
  setHtml('.rsvp-pass__tag', t.passTag);

  /* Footer & switcher pills */
  const footerSpans = document.querySelectorAll('.celebration__footer span');
  if (footerSpans[0]) footerSpans[0].innerHTML = t.footerNames;
  if (footerSpans[2]) footerSpans[2].textContent = t.footerTag;

  document.querySelectorAll('[data-lang-option]').forEach((btn) => {
    const active = btn.dataset.langOption === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
