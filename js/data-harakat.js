const HARAKAT_EXERCISES = [
  {
    "category": "short",
    "type": "فتحة",
    "letter": "أ",
    "word": "أَسَد",
    "before": "",
    "after": "سَد",
    "correct": "أَ",
    "options": [
      "أَ",
      "آ",
      "أُ",
      "إِ"
    ],
    "emoji": "🦁",
    "hint": "صوت قصير مفتوح في بداية الكلمة"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "أ",
    "word": "آكُل",
    "before": "",
    "after": "كُل",
    "correct": "آ",
    "options": [
      "أَ",
      "آ",
      "أُ",
      "إِ"
    ],
    "emoji": "🍽️",
    "hint": "صوت طويل مفتوح (مد بالألف)"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "أ",
    "word": "أُذُن",
    "before": "",
    "after": "ذُن",
    "correct": "أُ",
    "options": [
      "أَ",
      "أُ",
      "إِ",
      "أُو"
    ],
    "emoji": "👂",
    "hint": "صوت قصير مضموم"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "أ",
    "word": "إِبْرَة",
    "before": "",
    "after": "بْرَة",
    "correct": "إِ",
    "options": [
      "أَ",
      "أُ",
      "إِ",
      "إِي"
    ],
    "emoji": "🪡",
    "hint": "صوت قصير مكسور"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ب",
    "word": "بَطَّة",
    "before": "",
    "after": "طَّة",
    "correct": "بَـ",
    "options": [
      "بَـ",
      "بَا",
      "بُـ",
      "بِـ"
    ],
    "emoji": "🦆",
    "hint": "حركة قصيرة: فتحة على الباء"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ب",
    "word": "بَاب",
    "before": "",
    "after": "ب",
    "correct": "بَا",
    "options": [
      "بَـ",
      "بَا",
      "بُو",
      "بِي"
    ],
    "emoji": "🚪",
    "hint": "مد طويل بالألف بعد الباء"
  },
  {
    "category": "contrast",
    "type": "مد بالواو",
    "letter": "ب",
    "word": "بُومَة",
    "before": "",
    "after": "مَة",
    "correct": "بُو",
    "options": [
      "بُـ",
      "بُو",
      "بَـ",
      "بَا"
    ],
    "emoji": "🦉",
    "hint": "نمد الضمة طويلاً: بُووو"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ب",
    "word": "بُرْتُقَال",
    "before": "",
    "after": "رْتُقَال",
    "correct": "بُـ",
    "options": [
      "بُـ",
      "بُو",
      "بَـ",
      "بِـ"
    ],
    "emoji": "🍊",
    "hint": "ضمة قصيرة وسريعة"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ت",
    "word": "تَاج",
    "before": "",
    "after": "ج",
    "correct": "تَا",
    "options": [
      "تَـ",
      "تَا",
      "تُو",
      "تِي"
    ],
    "emoji": "👑",
    "hint": "صوت طويل بالفتحة والألف"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ت",
    "word": "تُوت",
    "before": "",
    "after": "ت",
    "correct": "تُو",
    "options": [
      "تُـ",
      "تُو",
      "تَا",
      "تِي"
    ],
    "emoji": "🫐",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "contrast",
    "type": "مد بالياء",
    "letter": "ت",
    "word": "تِين",
    "before": "",
    "after": "ن",
    "correct": "تِيـ",
    "options": [
      "تِـ",
      "تِيـ",
      "تُـ",
      "تَا"
    ],
    "emoji": "🍈",
    "hint": "مد طويل بالياء: تييين"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ت",
    "word": "تَمْر",
    "before": "",
    "after": "مْر",
    "correct": "تَـ",
    "options": [
      "تَـ",
      "تَا",
      "تُـ",
      "تِـ"
    ],
    "emoji": "🌴",
    "hint": "فتحة قصيرة على التاء"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ث",
    "word": "ثَعْلَب",
    "before": "",
    "after": "عْلَب",
    "correct": "ثَـ",
    "options": [
      "ثَـ",
      "ثَا",
      "ثُـ",
      "ثِـ"
    ],
    "emoji": "🦊",
    "hint": "حركة قصيرة: فتحة"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ث",
    "word": "ثُوم",
    "before": "",
    "after": "م",
    "correct": "ثُو",
    "options": [
      "ثُـ",
      "ثُو",
      "ثَا",
      "ثِيـ"
    ],
    "emoji": "🧄",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ث",
    "word": "ثَابِت",
    "before": "",
    "after": "بِت",
    "correct": "ثَا",
    "options": [
      "ثَـ",
      "ثَا",
      "ثُـ",
      "ثُو"
    ],
    "emoji": "🗿",
    "hint": "مد بالألف في أول الكلمة"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ج",
    "word": "جَمَل",
    "before": "",
    "after": "مَل",
    "correct": "جَـ",
    "options": [
      "جَـ",
      "جَا",
      "جُـ",
      "جِـ"
    ],
    "emoji": "🐪",
    "hint": "فتحة قصيرة على الجيم"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ج",
    "word": "جَامِع",
    "before": "",
    "after": "مِع",
    "correct": "جَا",
    "options": [
      "جَـ",
      "جَا",
      "جُـ",
      "جُو"
    ],
    "emoji": "🕌",
    "hint": "قارن مع جَمَل: هنا مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ج",
    "word": "جُبْن",
    "before": "",
    "after": "بْن",
    "correct": "جُـ",
    "options": [
      "جُـ",
      "جُو",
      "جَـ",
      "جِـ"
    ],
    "emoji": "🧀",
    "hint": "ضمة قصيرة على الجيم"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ج",
    "word": "جُوع",
    "before": "",
    "after": "ع",
    "correct": "جُو",
    "options": [
      "جُـ",
      "جُو",
      "جَا",
      "جِيـ"
    ],
    "emoji": "🍽️",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ح",
    "word": "حُوت",
    "before": "",
    "after": "ت",
    "correct": "حُو",
    "options": [
      "حُـ",
      "حُو",
      "حَا",
      "حِيـ"
    ],
    "emoji": "🐋",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ح",
    "word": "حِصَان",
    "before": "",
    "after": "صَان",
    "correct": "حِـ",
    "options": [
      "حِـ",
      "حِيـ",
      "حَـ",
      "حُـ"
    ],
    "emoji": "🐴",
    "hint": "كسرة قصيرة تحت الحاء"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ح",
    "word": "حَافِلَة",
    "before": "",
    "after": "فِلَة",
    "correct": "حَا",
    "options": [
      "حَـ",
      "حَا",
      "حُـ",
      "حُو"
    ],
    "emoji": "🚌",
    "hint": "صوت طويل بالفتح (مد بالألف)"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "خ",
    "word": "خُبْز",
    "before": "",
    "after": "بْز",
    "correct": "خُـ",
    "options": [
      "خُـ",
      "خُو",
      "خَـ",
      "خِـ"
    ],
    "emoji": "🍞",
    "hint": "ضمة قصيرة على الخاء"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "خ",
    "word": "خَاتَم",
    "before": "",
    "after": "تَم",
    "correct": "خَا",
    "options": [
      "خَـ",
      "خَا",
      "خُو",
      "خِيـ"
    ],
    "emoji": "💍",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "contrast",
    "type": "مد بالواو",
    "letter": "خ",
    "word": "خُوخ",
    "before": "",
    "after": "خ",
    "correct": "خُو",
    "options": [
      "خُـ",
      "خُو",
      "خَـ",
      "خَا"
    ],
    "emoji": "🍑",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "د",
    "word": "دُبّ",
    "before": "",
    "after": "بّ",
    "correct": "دُ",
    "options": [
      "دُ",
      "دُو",
      "دَ",
      "دِ"
    ],
    "emoji": "🐻",
    "hint": "ضمة قصيرة على الدال"
  },
  {
    "category": "contrast",
    "type": "مد بالواو",
    "letter": "د",
    "word": "دُودَة",
    "before": "",
    "after": "دَة",
    "correct": "دُو",
    "options": [
      "دُ",
      "دُو",
      "دَ",
      "دَا"
    ],
    "emoji": "🐛",
    "hint": "مد طويل بالواو: دووودة"
  },
  {
    "category": "long",
    "type": "مد بالياء",
    "letter": "د",
    "word": "دِيك",
    "before": "",
    "after": "ك",
    "correct": "دِيـ",
    "options": [
      "دِ",
      "دِيـ",
      "دُو",
      "دَا"
    ],
    "emoji": "🐓",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "د",
    "word": "دَار",
    "before": "",
    "after": "ر",
    "correct": "دَا",
    "options": [
      "دَ",
      "دَا",
      "دُو",
      "دِيـ"
    ],
    "emoji": "🏡",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ذ",
    "word": "ذُرَة",
    "before": "",
    "after": "رَة",
    "correct": "ذُ",
    "options": [
      "ذُ",
      "ذُو",
      "ذَ",
      "ذِ"
    ],
    "emoji": "🌽",
    "hint": "ضمة قصيرة على الذال"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ذ",
    "word": "ذِئْب",
    "before": "",
    "after": "ئْب",
    "correct": "ذِ",
    "options": [
      "ذِ",
      "ذِيـ",
      "ذَ",
      "ذُ"
    ],
    "emoji": "🐺",
    "hint": "كسرة قصيرة تحت الذال"
  },
  {
    "category": "long",
    "type": "مد بالياء",
    "letter": "ذ",
    "word": "لَذِيذ",
    "before": "لَ",
    "after": "ذ",
    "correct": "ذِيـ",
    "options": [
      "ذِ",
      "ذِيـ",
      "ذَا",
      "ذُو"
    ],
    "emoji": "😋",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "long",
    "type": "مد بالياء",
    "letter": "ر",
    "word": "رِيشَة",
    "before": "",
    "after": "شَة",
    "correct": "رِيـ",
    "options": [
      "رِ",
      "رِيـ",
      "رَا",
      "رُو"
    ],
    "emoji": "🪶",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ر",
    "word": "رُمَّان",
    "before": "",
    "after": "مَّان",
    "correct": "رُ",
    "options": [
      "رُ",
      "رُو",
      "رَ",
      "رِ"
    ],
    "emoji": "🍓",
    "hint": "ضمة قصيرة على الراء"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ر",
    "word": "رَاسِم",
    "before": "",
    "after": "سِم",
    "correct": "رَا",
    "options": [
      "رَ",
      "رَا",
      "رُ",
      "رُو"
    ],
    "emoji": "🎨",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ز",
    "word": "زَرَافَة",
    "before": "",
    "after": "رَافَة",
    "correct": "زَ",
    "options": [
      "زَ",
      "زَا",
      "زُ",
      "زِ"
    ],
    "emoji": "🦒",
    "hint": "فتحة قصيرة على الزاي"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ز",
    "word": "زُهُور",
    "before": "زُ",
    "after": "ر",
    "correct": "هُو",
    "options": [
      "هُـ",
      "هُو",
      "هَا",
      "هِيـ"
    ],
    "emoji": "💐",
    "hint": "مد طويل بالواو في وسط الكلمة"
  },
  {
    "category": "long",
    "type": "مد بالياء",
    "letter": "ز",
    "word": "زِينَة",
    "before": "",
    "after": "نَة",
    "correct": "زِيـ",
    "options": [
      "زِ",
      "زِيـ",
      "زَا",
      "زُو"
    ],
    "emoji": "🎀",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "س",
    "word": "سَمَكَة",
    "before": "",
    "after": "مَكَة",
    "correct": "سَـ",
    "options": [
      "سَـ",
      "سَا",
      "سُـ",
      "سِـ"
    ],
    "emoji": "🐟",
    "hint": "فتحة قصيرة على السين"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "س",
    "word": "سَاعَة",
    "before": "",
    "after": "عَة",
    "correct": "سَا",
    "options": [
      "سَـ",
      "سَا",
      "سُـ",
      "سُو"
    ],
    "emoji": "⏰",
    "hint": "مد طويل بالألف: ساااعة"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "س",
    "word": "سُوق",
    "before": "",
    "after": "ق",
    "correct": "سُو",
    "options": [
      "سُـ",
      "سُو",
      "سَا",
      "سِيـ"
    ],
    "emoji": "🛒",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ش",
    "word": "شَمْس",
    "before": "",
    "after": "مْس",
    "correct": "شَـ",
    "options": [
      "شَـ",
      "شَا",
      "شُـ",
      "شِـ"
    ],
    "emoji": "☀️",
    "hint": "فتحة قصيرة على الشين"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ش",
    "word": "شَارِع",
    "before": "",
    "after": "رِع",
    "correct": "شَا",
    "options": [
      "شَـ",
      "شَا",
      "شُو",
      "شِيـ"
    ],
    "emoji": "🛣️",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "سكون",
    "letter": "ش",
    "word": "مِشْمِش",
    "before": "مِـ",
    "after": "مِش",
    "correct": "شْـ",
    "options": [
      "شْـ",
      "شَـ",
      "شَا",
      "شِـ"
    ],
    "emoji": "🍑",
    "hint": "سكون: نقف على الحرف بدون حركة"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ص",
    "word": "صَارُوخ",
    "before": "",
    "after": "رُوخ",
    "correct": "صَا",
    "options": [
      "صَـ",
      "صَا",
      "صُو",
      "صِيـ"
    ],
    "emoji": "🚀",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "contrast",
    "type": "مد بالواو",
    "letter": "ص",
    "word": "صُورَة",
    "before": "",
    "after": "رَة",
    "correct": "صُو",
    "options": [
      "صُـ",
      "صُو",
      "صَـ",
      "صَا"
    ],
    "emoji": "🖼️",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ص",
    "word": "صَقْر",
    "before": "",
    "after": "قْر",
    "correct": "صَـ",
    "options": [
      "صَـ",
      "صَا",
      "صُـ",
      "صِـ"
    ],
    "emoji": "🦅",
    "hint": "فتحة قصيرة على الصاد"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ض",
    "word": "ضِفْدَع",
    "before": "",
    "after": "فْدَع",
    "correct": "ضِـ",
    "options": [
      "ضِـ",
      "ضِيـ",
      "ضَـ",
      "ضُـ"
    ],
    "emoji": "🐸",
    "hint": "كسرة قصيرة تحت الضاد"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ض",
    "word": "ضَابِط",
    "before": "",
    "after": "بِط",
    "correct": "ضَا",
    "options": [
      "ضَـ",
      "ضَا",
      "ضُو",
      "ضِيـ"
    ],
    "emoji": "👮",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ط",
    "word": "طَائِرَة",
    "before": "",
    "after": "ئِرَة",
    "correct": "طَا",
    "options": [
      "طَـ",
      "طَا",
      "طُو",
      "طِيـ"
    ],
    "emoji": "✈️",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ط",
    "word": "طُيُور",
    "before": "",
    "after": "يُور",
    "correct": "طُـ",
    "options": [
      "طُـ",
      "طُو",
      "طَـ",
      "طِـ"
    ],
    "emoji": "🕊️",
    "hint": "ضمة قصيرة على الطاء"
  },
  {
    "category": "contrast",
    "type": "مد بالياء",
    "letter": "ط",
    "word": "طِين",
    "before": "",
    "after": "ن",
    "correct": "طِيـ",
    "options": [
      "طِـ",
      "طِيـ",
      "طَـ",
      "طَا"
    ],
    "emoji": "🏺",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ظ",
    "word": "ظَرْف",
    "before": "",
    "after": "رْف",
    "correct": "ظَـ",
    "options": [
      "ظَـ",
      "ظَا",
      "ظُـ",
      "ظِـ"
    ],
    "emoji": "✉️",
    "hint": "فتحة قصيرة على الظاء"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ظ",
    "word": "ظِلّ",
    "before": "",
    "after": "لّ",
    "correct": "ظِـ",
    "options": [
      "ظِـ",
      "ظِيـ",
      "ظَـ",
      "ظُـ"
    ],
    "emoji": "👤",
    "hint": "كسرة قصيرة تحت الظاء"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ع",
    "word": "عِنَب",
    "before": "",
    "after": "نَب",
    "correct": "عِـ",
    "options": [
      "عِـ",
      "عِيـ",
      "عَـ",
      "عُـ"
    ],
    "emoji": "🍇",
    "hint": "كسرة قصيرة تحت العين"
  },
  {
    "category": "contrast",
    "type": "مد بالياء",
    "letter": "ع",
    "word": "عِيد",
    "before": "",
    "after": "د",
    "correct": "عِيـ",
    "options": [
      "عِـ",
      "عِيـ",
      "عَـ",
      "عَا"
    ],
    "emoji": "🎉",
    "hint": "مد طويل بالياء: عيييد"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ع",
    "word": "عُود",
    "before": "",
    "after": "د",
    "correct": "عُو",
    "options": [
      "عُـ",
      "عُو",
      "عَا",
      "عِيـ"
    ],
    "emoji": "🪕",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "غ",
    "word": "غَزَال",
    "before": "",
    "after": "زَال",
    "correct": "غَـ",
    "options": [
      "غَـ",
      "غَا",
      "غُـ",
      "غِـ"
    ],
    "emoji": "🦌",
    "hint": "فتحة قصيرة على الغين"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "غ",
    "word": "غَابَة",
    "before": "",
    "after": "بَة",
    "correct": "غَا",
    "options": [
      "غَـ",
      "غَا",
      "غُـ",
      "غُو"
    ],
    "emoji": "🌲",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "غ",
    "word": "غُرَاب",
    "before": "",
    "after": "رَاب",
    "correct": "غُـ",
    "options": [
      "غُـ",
      "غُو",
      "غَـ",
      "غِـ"
    ],
    "emoji": "🐦‍⬛",
    "hint": "ضمة قصيرة على الغين"
  },
  {
    "category": "contrast",
    "type": "مد بالياء",
    "letter": "ف",
    "word": "فِيل",
    "before": "",
    "after": "ل",
    "correct": "فِيـ",
    "options": [
      "فِـ",
      "فِيـ",
      "فُـ",
      "فُو"
    ],
    "emoji": "🐘",
    "hint": "مد طويل بالياء: فيييل"
  },
  {
    "category": "contrast",
    "type": "مد بالواو",
    "letter": "ف",
    "word": "فُول",
    "before": "",
    "after": "ل",
    "correct": "فُو",
    "options": [
      "فُـ",
      "فُو",
      "فَـ",
      "فَا"
    ],
    "emoji": "🫘",
    "hint": "قارن مع فُلّ: هنا مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ف",
    "word": "فُلّ",
    "before": "",
    "after": "لّ",
    "correct": "فُـ",
    "options": [
      "فُـ",
      "فُو",
      "فَـ",
      "فِـ"
    ],
    "emoji": "🌼",
    "hint": "ضمة قصيرة وسريعة"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ف",
    "word": "فَانُوس",
    "before": "",
    "after": "نُوس",
    "correct": "فَا",
    "options": [
      "فَـ",
      "فَا",
      "فُو",
      "فِيـ"
    ],
    "emoji": "🏮",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ق",
    "word": "قَلَم",
    "before": "",
    "after": "لَم",
    "correct": "قَـ",
    "options": [
      "قَـ",
      "قَا",
      "قُـ",
      "قِـ"
    ],
    "emoji": "✏️",
    "hint": "فتحة قصيرة على القاف"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ق",
    "word": "قَارِب",
    "before": "",
    "after": "رِب",
    "correct": "قَا",
    "options": [
      "قَـ",
      "قَا",
      "قُـ",
      "قُو"
    ],
    "emoji": "⛵",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ق",
    "word": "قِطَّة",
    "before": "",
    "after": "طَّة",
    "correct": "قِـ",
    "options": [
      "قِـ",
      "قِيـ",
      "قَـ",
      "قُـ"
    ],
    "emoji": "🐱",
    "hint": "كسرة قصيرة تحت القاف"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ك",
    "word": "كَتَبَ",
    "before": "",
    "after": "تَبَ",
    "correct": "كَـ",
    "options": [
      "كَـ",
      "كَا",
      "كُـ",
      "كِـ"
    ],
    "emoji": "✍️",
    "hint": "فتحة قصيرة: كَتَبَ"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ك",
    "word": "كَاتِب",
    "before": "",
    "after": "تِب",
    "correct": "كَا",
    "options": [
      "كَـ",
      "كَا",
      "كُـ",
      "كُو"
    ],
    "emoji": "🧑‍💻",
    "hint": "قارن مع كَتَبَ: هنا مد طويل بالألف"
  },
  {
    "category": "long",
    "type": "مد بالواو",
    "letter": "ك",
    "word": "كُوب",
    "before": "",
    "after": "ب",
    "correct": "كُو",
    "options": [
      "كُـ",
      "كُو",
      "كَا",
      "كِيـ"
    ],
    "emoji": "🥤",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "long",
    "type": "مد بالياء",
    "letter": "ك",
    "word": "كِيس",
    "before": "",
    "after": "س",
    "correct": "كِيـ",
    "options": [
      "كِـ",
      "كِيـ",
      "كَا",
      "كُو"
    ],
    "emoji": "🛍️",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ل",
    "word": "لَيْمُون",
    "before": "",
    "after": "يْمُون",
    "correct": "لَـ",
    "options": [
      "لَـ",
      "لَا",
      "لُـ",
      "لِـ"
    ],
    "emoji": "🍋",
    "hint": "فتحة قصيرة على اللام"
  },
  {
    "category": "short",
    "type": "ضمة",
    "letter": "ل",
    "word": "لُعْبَة",
    "before": "",
    "after": "عْبَة",
    "correct": "لُـ",
    "options": [
      "لُـ",
      "لُو",
      "لَـ",
      "لِـ"
    ],
    "emoji": "🧸",
    "hint": "ضمة قصيرة على اللام"
  },
  {
    "category": "short",
    "type": "سكون",
    "letter": "ل",
    "word": "كَلْب",
    "before": "كَـ",
    "after": "ب",
    "correct": "ـلْـ",
    "options": [
      "ـلْـ",
      "ـلَـ",
      "ـلُـ",
      "ـلِـ"
    ],
    "emoji": "🐶",
    "hint": "حرف ساكن في وسط الكلمة"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "م",
    "word": "مَاء",
    "before": "",
    "after": "ء",
    "correct": "مَا",
    "options": [
      "مَـ",
      "مَا",
      "مُو",
      "مِيـ"
    ],
    "emoji": "💧",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "م",
    "word": "مَوْز",
    "before": "",
    "after": "وْز",
    "correct": "مَـ",
    "options": [
      "مَـ",
      "مَا",
      "مُـ",
      "مِـ"
    ],
    "emoji": "🍌",
    "hint": "فتحة قصيرة على الميم"
  },
  {
    "category": "long",
    "type": "مد بالياء",
    "letter": "م",
    "word": "مِيزَان",
    "before": "",
    "after": "زَان",
    "correct": "مِيـ",
    "options": [
      "مِـ",
      "مِيـ",
      "مَا",
      "مُو"
    ],
    "emoji": "⚖️",
    "hint": "مد طويل بالياء"
  },
  {
    "category": "short",
    "type": "سكون",
    "letter": "م",
    "word": "شَمْس",
    "before": "شَـ",
    "after": "س",
    "correct": "ـمْـ",
    "options": [
      "ـمْـ",
      "ـمَـ",
      "ـمُـ",
      "ـمِـ"
    ],
    "emoji": "☀️",
    "hint": "سكون على الميم"
  },
  {
    "category": "contrast",
    "type": "مد بالألف",
    "letter": "ن",
    "word": "نَار",
    "before": "",
    "after": "ر",
    "correct": "نَا",
    "options": [
      "نَـ",
      "نَا",
      "نُـ",
      "نُو"
    ],
    "emoji": "🔥",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "contrast",
    "type": "مد بالواو",
    "letter": "ن",
    "word": "نُور",
    "before": "",
    "after": "ر",
    "correct": "نُو",
    "options": [
      "نُـ",
      "نُو",
      "نَـ",
      "نَا"
    ],
    "emoji": "💡",
    "hint": "مد طويل بالواو"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ن",
    "word": "نَحْلَة",
    "before": "",
    "after": "حْلَة",
    "correct": "نَـ",
    "options": [
      "نَـ",
      "نَا",
      "نُـ",
      "نِـ"
    ],
    "emoji": "🐝",
    "hint": "فتحة قصيرة على النون"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ه",
    "word": "هَاتِف",
    "before": "",
    "after": "تِف",
    "correct": "هَا",
    "options": [
      "هَـ",
      "هَا",
      "هُو",
      "هِيـ"
    ],
    "emoji": "📱",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "كسرة",
    "letter": "ه",
    "word": "هِلَال",
    "before": "",
    "after": "لَال",
    "correct": "هِـ",
    "options": [
      "هِـ",
      "هِيـ",
      "هَـ",
      "هُـ"
    ],
    "emoji": "🌙",
    "hint": "كسرة قصيرة تحت الهاء"
  },
  {
    "category": "short",
    "type": "سكون",
    "letter": "ه",
    "word": "نَهْر",
    "before": "نَـ",
    "after": "ر",
    "correct": "ـهْـ",
    "options": [
      "ـهْـ",
      "ـهَـ",
      "ـهُـ",
      "ـهِـ"
    ],
    "emoji": "🏞️",
    "hint": "سكون على الهاء في وسط الكلمة"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "و",
    "word": "وَرْدَة",
    "before": "",
    "after": "رْدَة",
    "correct": "وَ",
    "options": [
      "وَ",
      "وَا",
      "وُ",
      "وِ"
    ],
    "emoji": "🌹",
    "hint": "فتحة قصيرة على الواو"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "و",
    "word": "وَاحِد",
    "before": "",
    "after": "حِد",
    "correct": "وَا",
    "options": [
      "وَ",
      "وَا",
      "وُ",
      "وِ"
    ],
    "emoji": "1️⃣",
    "hint": "مد طويل بالألف"
  },
  {
    "category": "short",
    "type": "فتحة",
    "letter": "ي",
    "word": "يَد",
    "before": "",
    "after": "د",
    "correct": "يَـ",
    "options": [
      "يَـ",
      "يَا",
      "يُـ",
      "يِـ"
    ],
    "emoji": "✋",
    "hint": "فتحة قصيرة على الياء"
  },
  {
    "category": "long",
    "type": "مد بالألف",
    "letter": "ي",
    "word": "يَاسَمِين",
    "before": "",
    "after": "سَمِين",
    "correct": "يَا",
    "options": [
      "يَـ",
      "يَا",
      "يُو",
      "يِـ"
    ],
    "emoji": "🌼",
    "hint": "مد طويل بالألف"
  }
];
