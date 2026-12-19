const LETTERS_DATA = [
  {
    "id": "alif",
    "letter": "أ",
    "name": "الألف",
    "nonConnector": true,
    "forms": {
      "isolated": "أ",
      "initial": "أ",
      "medial": "ـأ",
      "final": "ـأ"
    },
    "exercises": [
      {
        "word": "أَسَد",
        "before": "",
        "after": "سَد",
        "pos": "initial",
        "correctForm": "أ",
        "emoji": "🦁",
        "hint": "الحرف في أول الكلمة ولا يتصل بما بعده"
      },
      {
        "word": "فَأْس",
        "before": "فَ",
        "after": "س",
        "pos": "medial",
        "correctForm": "ـأ",
        "emoji": "🪓",
        "hint": "الحرف في وسط الكلمة ويتصل بما قبله فقط"
      },
      {
        "word": "قَرَأَ",
        "before": "قَرَ",
        "after": "",
        "pos": "final",
        "correctForm": "أ",
        "emoji": "📖",
        "hint": "الحرف في آخر الكلمة وقبله حرف رافس (ر)"
      }
    ]
  },
  {
    "id": "baa",
    "letter": "ب",
    "name": "الباء",
    "nonConnector": false,
    "forms": {
      "isolated": "ب",
      "initial": "بـ",
      "medial": "ـبـ",
      "final": "ـب"
    },
    "exercises": [
      {
        "word": "بَطَّة",
        "before": "",
        "after": "ـطَّة",
        "pos": "initial",
        "correctForm": "بـ",
        "emoji": "🦆",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "جَبَل",
        "before": "جَـ",
        "after": "ـل",
        "pos": "medial",
        "correctForm": "ـبـ",
        "emoji": "⛰️",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "كَلْب",
        "before": "كَلْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـب",
        "emoji": "🐶",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "taa",
    "letter": "ت",
    "name": "التاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ت",
      "initial": "تـ",
      "medial": "ـتـ",
      "final": "ـت"
    },
    "exercises": [
      {
        "word": "تُفَّاح",
        "before": "",
        "after": "ـفَّاح",
        "pos": "initial",
        "correctForm": "تـ",
        "emoji": "🍎",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "كِتَاب",
        "before": "كِـ",
        "after": "ـاب",
        "pos": "medial",
        "correctForm": "ـتـ",
        "emoji": "📘",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "بَيْت",
        "before": "بَيْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـت",
        "emoji": "🏠",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "thaa",
    "letter": "ث",
    "name": "الثاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ث",
      "initial": "ثـ",
      "medial": "ـثـ",
      "final": "ـث"
    },
    "exercises": [
      {
        "word": "ثَعْلَب",
        "before": "",
        "after": "ـعْلَب",
        "pos": "initial",
        "correctForm": "ثـ",
        "emoji": "🦊",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "مُثَلَّث",
        "before": "مُـ",
        "after": "ـلَّث",
        "pos": "medial",
        "correctForm": "ـثـ",
        "emoji": "🔺",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "بَحْث",
        "before": "بَحْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـث",
        "emoji": "🔍",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "jeem",
    "letter": "ج",
    "name": "الجيم",
    "nonConnector": false,
    "forms": {
      "isolated": "ج",
      "initial": "جـ",
      "medial": "ـجـ",
      "final": "ـج"
    },
    "exercises": [
      {
        "word": "جَمَل",
        "before": "",
        "after": "ـمَل",
        "pos": "initial",
        "correctForm": "جـ",
        "emoji": "🐪",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "شَجَرَة",
        "before": "شَـ",
        "after": "ـرَة",
        "pos": "medial",
        "correctForm": "ـجـ",
        "emoji": "🌳",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "ثَلْج",
        "before": "ثَلْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـج",
        "emoji": "❄️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "haa",
    "letter": "ح",
    "name": "الحاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ح",
      "initial": "حـ",
      "medial": "ـحـ",
      "final": "ـح"
    },
    "exercises": [
      {
        "word": "حِصَان",
        "before": "",
        "after": "ـصَان",
        "pos": "initial",
        "correctForm": "حـ",
        "emoji": "🐴",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "بَحْر",
        "before": "بَـ",
        "after": "ـر",
        "pos": "medial",
        "correctForm": "ـحـ",
        "emoji": "🌊",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "مِلْح",
        "before": "مِلْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـح",
        "emoji": "🧂",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "khaa",
    "letter": "خ",
    "name": "الخاء",
    "nonConnector": false,
    "forms": {
      "isolated": "خ",
      "initial": "خـ",
      "medial": "ـخـ",
      "final": "ـخ"
    },
    "exercises": [
      {
        "word": "خَرُوف",
        "before": "",
        "after": "ـرُوف",
        "pos": "initial",
        "correctForm": "خـ",
        "emoji": "🐑",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "نَخْلَة",
        "before": "نَـ",
        "after": "ـلَة",
        "pos": "medial",
        "correctForm": "ـخـ",
        "emoji": "🌴",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "مَطْبَخ",
        "before": "مَطْبَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـخ",
        "emoji": "🍳",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "dal",
    "letter": "د",
    "name": "الدال",
    "nonConnector": true,
    "forms": {
      "isolated": "د",
      "initial": "د",
      "medial": "ـد",
      "final": "ـد"
    },
    "exercises": [
      {
        "word": "دُبّ",
        "before": "",
        "after": "بّ",
        "pos": "initial",
        "correctForm": "د",
        "emoji": "🐻",
        "hint": "الدال حرف رافس لا يتصل بما بعده"
      },
      {
        "word": "حَدِيقَة",
        "before": "حَـ",
        "after": "يقَة",
        "pos": "medial",
        "correctForm": "ـد",
        "emoji": "🌻",
        "hint": "في وسط الكلمة يتصل بما قبله فقط"
      },
      {
        "word": "يَد",
        "before": "يَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـد",
        "emoji": "✋",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "dhal",
    "letter": "ذ",
    "name": "الذال",
    "nonConnector": true,
    "forms": {
      "isolated": "ذ",
      "initial": "ذ",
      "medial": "ـذ",
      "final": "ـذ"
    },
    "exercises": [
      {
        "word": "ذُرَة",
        "before": "",
        "after": "رَة",
        "pos": "initial",
        "correctForm": "ذ",
        "emoji": "🌽",
        "hint": "الذال حرف رافس لا يتصل بما بعده"
      },
      {
        "word": "حِذَاء",
        "before": "حِـ",
        "after": "اء",
        "pos": "medial",
        "correctForm": "ـذ",
        "emoji": "👟",
        "hint": "في وسط الكلمة يتصل بما قبله فقط"
      },
      {
        "word": "قُنْفُذ",
        "before": "قُنْفُـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـذ",
        "emoji": "🦔",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "raa",
    "letter": "ر",
    "name": "الراء",
    "nonConnector": true,
    "forms": {
      "isolated": "ر",
      "initial": "ر",
      "medial": "ـر",
      "final": "ـر"
    },
    "exercises": [
      {
        "word": "رُمَّان",
        "before": "",
        "after": "مَّان",
        "pos": "initial",
        "correctForm": "ر",
        "emoji": "🍓",
        "hint": "الراء حرف رافس لا يتصل بما بعده"
      },
      {
        "word": "فَرَاشَة",
        "before": "فَـ",
        "after": "اشَة",
        "pos": "medial",
        "correctForm": "ـر",
        "emoji": "🦋",
        "hint": "في وسط الكلمة يتصل بما قبله فقط"
      },
      {
        "word": "قَمَر",
        "before": "قَمَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـر",
        "emoji": "🌙",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "zay",
    "letter": "ز",
    "name": "الزاي",
    "nonConnector": true,
    "forms": {
      "isolated": "ز",
      "initial": "ز",
      "medial": "ـز",
      "final": "ـز"
    },
    "exercises": [
      {
        "word": "زَرَافَة",
        "before": "",
        "after": "رَافَة",
        "pos": "initial",
        "correctForm": "ز",
        "emoji": "🦒",
        "hint": "الزاي حرف رافس لا يتصل بما بعده"
      },
      {
        "word": "جَزَر",
        "before": "جَـ",
        "after": "ر",
        "pos": "medial",
        "correctForm": "ـز",
        "emoji": "🥕",
        "hint": "في وسط الكلمة يتصل بما قبله فقط"
      },
      {
        "word": "خُبْز",
        "before": "خُبْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـز",
        "emoji": "🍞",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "seen",
    "letter": "س",
    "name": "السين",
    "nonConnector": false,
    "forms": {
      "isolated": "س",
      "initial": "سـ",
      "medial": "ـسـ",
      "final": "ـس"
    },
    "exercises": [
      {
        "word": "سَمَكَة",
        "before": "",
        "after": "ـمَكَة",
        "pos": "initial",
        "correctForm": "سـ",
        "emoji": "🐟",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "عَسَل",
        "before": "عَـ",
        "after": "ـل",
        "pos": "medial",
        "correctForm": "ـسـ",
        "emoji": "🍯",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "شَمْس",
        "before": "شَمْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـس",
        "emoji": "☀️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "sheen",
    "letter": "ش",
    "name": "الشين",
    "nonConnector": false,
    "forms": {
      "isolated": "ش",
      "initial": "شـ",
      "medial": "ـشـ",
      "final": "ـش"
    },
    "exercises": [
      {
        "word": "شَمْعَة",
        "before": "",
        "after": "ـمْعَة",
        "pos": "initial",
        "correctForm": "شـ",
        "emoji": "🕯️",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "مِشْمِش",
        "before": "مِـ",
        "after": "ـمِش",
        "pos": "medial",
        "correctForm": "ـشـ",
        "emoji": "🍑",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "عُشّ",
        "before": "عُـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـش",
        "emoji": "🪺",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "saad",
    "letter": "ص",
    "name": "الصاد",
    "nonConnector": false,
    "forms": {
      "isolated": "ص",
      "initial": "صـ",
      "medial": "ـصـ",
      "final": "ـص"
    },
    "exercises": [
      {
        "word": "صَقْر",
        "before": "",
        "after": "ـقْر",
        "pos": "initial",
        "correctForm": "صـ",
        "emoji": "🦅",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "عُصْفُور",
        "before": "عُـ",
        "after": "ـفُور",
        "pos": "medial",
        "correctForm": "ـصـ",
        "emoji": "🐦",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "مِقَصّ",
        "before": "مِقَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـص",
        "emoji": "✂️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "daad",
    "letter": "ض",
    "name": "الضاد",
    "nonConnector": false,
    "forms": {
      "isolated": "ض",
      "initial": "ضـ",
      "medial": "ـضـ",
      "final": "ـض"
    },
    "exercises": [
      {
        "word": "ضِفْدَع",
        "before": "",
        "after": "ـفْدَع",
        "pos": "initial",
        "correctForm": "ضـ",
        "emoji": "🐸",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "خُضَار",
        "before": "خُـ",
        "after": "ـار",
        "pos": "medial",
        "correctForm": "ـضـ",
        "emoji": "🥦",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "بَيْض",
        "before": "بَيْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـض",
        "emoji": "🥚",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "taa2",
    "letter": "ط",
    "name": "الطاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ط",
      "initial": "طـ",
      "medial": "ـطـ",
      "final": "ـط"
    },
    "exercises": [
      {
        "word": "طَائِرَة",
        "before": "",
        "after": "ـائِرَة",
        "pos": "initial",
        "correctForm": "طـ",
        "emoji": "✈️",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "قِطَار",
        "before": "قِـ",
        "after": "ـار",
        "pos": "medial",
        "correctForm": "ـطـ",
        "emoji": "🚆",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "قِطّ",
        "before": "قِـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـط",
        "emoji": "🐱",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "zaa2",
    "letter": "ظ",
    "name": "الظاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ظ",
      "initial": "ظـ",
      "medial": "ـظـ",
      "final": "ـظ"
    },
    "exercises": [
      {
        "word": "ظَرْف",
        "before": "",
        "after": "ـرْف",
        "pos": "initial",
        "correctForm": "ظـ",
        "emoji": "✉️",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "مِظَلَّة",
        "before": "مِـ",
        "after": "ـلَّة",
        "pos": "medial",
        "correctForm": "ـظـ",
        "emoji": "☂️",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "حَافِظ",
        "before": "حَافِـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـظ",
        "emoji": "🛡️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "ayn",
    "letter": "ع",
    "name": "العين",
    "nonConnector": false,
    "forms": {
      "isolated": "ع",
      "initial": "عـ",
      "medial": "ـعـ",
      "final": "ـع"
    },
    "exercises": [
      {
        "word": "عِنَب",
        "before": "",
        "after": "ـنَب",
        "pos": "initial",
        "correctForm": "عـ",
        "emoji": "🍇",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "مِلْعَقَة",
        "before": "مِلْـ",
        "after": "ـقَة",
        "pos": "medial",
        "correctForm": "ـعـ",
        "emoji": "🥄",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "إِصْبَع",
        "before": "إِصْبَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـع",
        "emoji": "☝️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "ghayn",
    "letter": "غ",
    "name": "الغين",
    "nonConnector": false,
    "forms": {
      "isolated": "غ",
      "initial": "غـ",
      "medial": "ـغـ",
      "final": "ـغ"
    },
    "exercises": [
      {
        "word": "غَزَال",
        "before": "",
        "after": "ـزَال",
        "pos": "initial",
        "correctForm": "غـ",
        "emoji": "🦌",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "بَبَّغَاء",
        "before": "بَبَّـ",
        "after": "ـاء",
        "pos": "medial",
        "correctForm": "ـغـ",
        "emoji": "🦜",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "صَمْغ",
        "before": "صَمْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـغ",
        "emoji": "🧴",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "faa",
    "letter": "ف",
    "name": "الفاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ف",
      "initial": "فـ",
      "medial": "ـفـ",
      "final": "ـف"
    },
    "exercises": [
      {
        "word": "فِيل",
        "before": "",
        "after": "ـيل",
        "pos": "initial",
        "correctForm": "فـ",
        "emoji": "🐘",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "عُصْفُور",
        "before": "عُصْـ",
        "after": "ـور",
        "pos": "medial",
        "correctForm": "ـفـ",
        "emoji": "🐦",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "هَاتِف",
        "before": "هَاتِـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـف",
        "emoji": "📱",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "qaf",
    "letter": "ق",
    "name": "القاف",
    "nonConnector": false,
    "forms": {
      "isolated": "ق",
      "initial": "قـ",
      "medial": "ـقـ",
      "final": "ـق"
    },
    "exercises": [
      {
        "word": "قَلَم",
        "before": "",
        "after": "ـلَم",
        "pos": "initial",
        "correctForm": "قـ",
        "emoji": "✏️",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "بَقَرَة",
        "before": "بَـ",
        "after": "ـرَة",
        "pos": "medial",
        "correctForm": "ـقـ",
        "emoji": "🐄",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "طَبَق",
        "before": "طَبَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـق",
        "emoji": "🍽️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "kaf",
    "letter": "ك",
    "name": "الكاف",
    "nonConnector": false,
    "forms": {
      "isolated": "ك",
      "initial": "كـ",
      "medial": "ـكـ",
      "final": "ـك"
    },
    "exercises": [
      {
        "word": "كُرَة",
        "before": "",
        "after": "ـرَة",
        "pos": "initial",
        "correctForm": "كـ",
        "emoji": "⚽",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "مَكْتَب",
        "before": "مَـ",
        "after": "ـتَب",
        "pos": "medial",
        "correctForm": "ـكـ",
        "emoji": "🪑",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "سَمَك",
        "before": "سَمَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـك",
        "emoji": "🐟",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "lam",
    "letter": "ل",
    "name": "اللام",
    "nonConnector": false,
    "forms": {
      "isolated": "ل",
      "initial": "لـ",
      "medial": "ـلـ",
      "final": "ـل"
    },
    "exercises": [
      {
        "word": "لَيْمُون",
        "before": "",
        "after": "ـيْمُون",
        "pos": "initial",
        "correctForm": "لـ",
        "emoji": "🍋",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "عَلَم",
        "before": "عَـ",
        "after": "ـم",
        "pos": "medial",
        "correctForm": "ـلـ",
        "emoji": "🚩",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "جَبَل",
        "before": "جَبَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـل",
        "emoji": "⛰️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "meem",
    "letter": "م",
    "name": "الميم",
    "nonConnector": false,
    "forms": {
      "isolated": "م",
      "initial": "مـ",
      "medial": "ـمـ",
      "final": "ـم"
    },
    "exercises": [
      {
        "word": "مَوْز",
        "before": "",
        "after": "ـوْز",
        "pos": "initial",
        "correctForm": "مـ",
        "emoji": "🍌",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "شَمْس",
        "before": "شَـ",
        "after": "ـس",
        "pos": "medial",
        "correctForm": "ـمـ",
        "emoji": "☀️",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "قَلَم",
        "before": "قَلَـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـم",
        "emoji": "✏️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "noon",
    "letter": "ن",
    "name": "النون",
    "nonConnector": false,
    "forms": {
      "isolated": "ن",
      "initial": "نـ",
      "medial": "ـنـ",
      "final": "ـن"
    },
    "exercises": [
      {
        "word": "نَحْلَة",
        "before": "",
        "after": "ـحْلَة",
        "pos": "initial",
        "correctForm": "نـ",
        "emoji": "🐝",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "عِنَب",
        "before": "عِـ",
        "after": "ـب",
        "pos": "medial",
        "correctForm": "ـنـ",
        "emoji": "🍇",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "عَيْن",
        "before": "عَيْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـن",
        "emoji": "👁️",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "haa2",
    "letter": "ه",
    "name": "الهاء",
    "nonConnector": false,
    "forms": {
      "isolated": "ه",
      "initial": "هـ",
      "medial": "ـهـ",
      "final": "ـه"
    },
    "exercises": [
      {
        "word": "هِلَال",
        "before": "",
        "after": "ـلَال",
        "pos": "initial",
        "correctForm": "هـ",
        "emoji": "🌙",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "نَهْر",
        "before": "نَـ",
        "after": "ـر",
        "pos": "medial",
        "correctForm": "ـهـ",
        "emoji": "🏞️",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "وَجْه",
        "before": "وَجْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـه",
        "emoji": "😊",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "waw",
    "letter": "و",
    "name": "الواو",
    "nonConnector": true,
    "forms": {
      "isolated": "و",
      "initial": "و",
      "medial": "ـو",
      "final": "ـو"
    },
    "exercises": [
      {
        "word": "وَرْدَة",
        "before": "",
        "after": "رْدَة",
        "pos": "initial",
        "correctForm": "و",
        "emoji": "🌹",
        "hint": "الواو حرف رافس لا يتصل بما بعده"
      },
      {
        "word": "مَوْز",
        "before": "مَـ",
        "after": "ز",
        "pos": "medial",
        "correctForm": "ـو",
        "emoji": "🍌",
        "hint": "في وسط الكلمة يتصل بما قبله فقط"
      },
      {
        "word": "دَلْو",
        "before": "دَلْـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـو",
        "emoji": "🪣",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  },
  {
    "id": "yaa",
    "letter": "ي",
    "name": "الياء",
    "nonConnector": false,
    "forms": {
      "isolated": "ي",
      "initial": "يـ",
      "medial": "ـيـ",
      "final": "ـي"
    },
    "exercises": [
      {
        "word": "يَد",
        "before": "",
        "after": "ـد",
        "pos": "initial",
        "correctForm": "يـ",
        "emoji": "✋",
        "hint": "في أول الكلمة يتصل بما بعده"
      },
      {
        "word": "بَيْت",
        "before": "بَـ",
        "after": "ـت",
        "pos": "medial",
        "correctForm": "ـيـ",
        "emoji": "🏠",
        "hint": "في وسط الكلمة يتصل بما قبله وما بعده"
      },
      {
        "word": "كُرْسِي",
        "before": "كُرْسِـ",
        "after": "",
        "pos": "final",
        "correctForm": "ـي",
        "emoji": "🪑",
        "hint": "في آخر الكلمة متصل بما قبله"
      }
    ]
  }
];
