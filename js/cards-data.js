const CARDS = [
  {
    id: 1,
    hanzi: "学习",
    pinyin: "xuéxí",
    pos: "verb",
    level: 1,
    meaning: { en: "to study; to learn", vi: "học, học tập" },
    example: {
      hanzi: "我每天学习汉语。",
      pinyin: "Wǒ měitiān xuéxí Hànyǔ.",
      en: "I study Chinese every day.",
      vi: "Mỗi ngày tôi học tiếng Trung."
    }
  },
  {
    id: 2,
    hanzi: "朋友",
    pinyin: "péngyou",
    pos: "noun",
    level: 1,
    meaning: { en: "friend", vi: "bạn, bạn bè" },
    example: {
      hanzi: "他是我的朋友。",
      pinyin: "Tā shì wǒ de péngyou.",
      en: "He is my friend.",
      vi: "Anh ấy là bạn của tôi."
    }
  },
  {
    id: 3,
    hanzi: "谢谢",
    pinyin: "xièxie",
    pos: "verb",
    level: 1,
    meaning: { en: "to thank; thank you", vi: "cảm ơn" },
    example: {
      hanzi: "谢谢你的帮助。",
      pinyin: "Xièxie nǐ de bāngzhù.",
      en: "Thank you for your help.",
      vi: "Cảm ơn sự giúp đỡ của bạn."
    }
  },
  {
    id: 4,
    hanzi: "你好",
    pinyin: "nǐ hǎo",
    pos: "phrase",
    level: 1,
    meaning: { en: "hello", vi: "xin chào" },
    example: {
      hanzi: "你好，我叫小明。",
      pinyin: "Nǐ hǎo, wǒ jiào Xiǎomíng.",
      en: "Hello, my name is Xiaoming.",
      vi: "Xin chào, tôi tên là Tiểu Minh."
    }
  },
  {
    id: 5,
    hanzi: "再见",
    pinyin: "zàijiàn",
    pos: "verb",
    level: 1,
    meaning: { en: "goodbye; see you", vi: "tạm biệt" },
    example: {
      hanzi: "明天见，再见！",
      pinyin: "Míngtiān jiàn, zàijiàn!",
      en: "See you tomorrow, goodbye!",
      vi: "Hẹn mai gặp, tạm biệt!"
    }
  },
  {
    id: 6,
    hanzi: "老师",
    pinyin: "lǎoshī",
    pos: "noun",
    level: 1,
    meaning: { en: "teacher", vi: "giáo viên, thầy cô giáo" },
    example: {
      hanzi: "她是我的汉语老师。",
      pinyin: "Tā shì wǒ de Hànyǔ lǎoshī.",
      en: "She is my Chinese teacher.",
      vi: "Cô ấy là giáo viên tiếng Trung của tôi."
    }
  },
  {
    id: 7,
    hanzi: "学生",
    pinyin: "xuésheng",
    pos: "noun",
    level: 1,
    meaning: { en: "student", vi: "học sinh, sinh viên" },
    example: {
      hanzi: "这个学校有很多学生。",
      pinyin: "Zhège xuéxiào yǒu hěn duō xuésheng.",
      en: "This school has many students.",
      vi: "Trường này có rất nhiều học sinh."
    }
  },
  {
    id: 8,
    hanzi: "喜欢",
    pinyin: "xǐhuan",
    pos: "verb",
    level: 1,
    meaning: { en: "to like", vi: "thích" },
    example: {
      hanzi: "我喜欢喝茶。",
      pinyin: "Wǒ xǐhuan hē chá.",
      en: "I like drinking tea.",
      vi: "Tôi thích uống trà."
    }
  },
  {
    id: 9,
    hanzi: "吃",
    pinyin: "chī",
    pos: "verb",
    level: 1,
    meaning: { en: "to eat", vi: "ăn" },
    example: {
      hanzi: "你想吃什么？",
      pinyin: "Nǐ xiǎng chī shénme?",
      en: "What do you want to eat?",
      vi: "Bạn muốn ăn gì?"
    }
  },
  {
    id: 10,
    hanzi: "喝",
    pinyin: "hē",
    pos: "verb",
    level: 1,
    meaning: { en: "to drink", vi: "uống" },
    example: {
      hanzi: "我每天喝很多水。",
      pinyin: "Wǒ měitiān hē hěn duō shuǐ.",
      en: "I drink a lot of water every day.",
      vi: "Mỗi ngày tôi uống rất nhiều nước."
    }
  },
  {
    id: 11,
    hanzi: "水",
    pinyin: "shuǐ",
    pos: "noun",
    level: 1,
    meaning: { en: "water", vi: "nước" },
    example: {
      hanzi: "请给我一杯水。",
      pinyin: "Qǐng gěi wǒ yì bēi shuǐ.",
      en: "Please give me a glass of water.",
      vi: "Làm ơn cho tôi một cốc nước."
    }
  },
  {
    id: 12,
    hanzi: "今天",
    pinyin: "jīntiān",
    pos: "noun",
    level: 1,
    meaning: { en: "today", vi: "hôm nay" },
    example: {
      hanzi: "今天天气很好。",
      pinyin: "Jīntiān tiānqì hěn hǎo.",
      en: "The weather is very nice today.",
      vi: "Hôm nay thời tiết rất đẹp."
    }
  },
  {
    id: 13,
    hanzi: "明天",
    pinyin: "míngtiān",
    pos: "noun",
    level: 1,
    meaning: { en: "tomorrow", vi: "ngày mai" },
    example: {
      hanzi: "明天你有时间吗？",
      pinyin: "Míngtiān nǐ yǒu shíjiān ma?",
      en: "Do you have time tomorrow?",
      vi: "Ngày mai bạn có thời gian không?"
    }
  },
  {
    id: 14,
    hanzi: "中国",
    pinyin: "Zhōngguó",
    pos: "noun",
    level: 1,
    meaning: { en: "China", vi: "Trung Quốc" },
    example: {
      hanzi: "他住在中国。",
      pinyin: "Tā zhù zài Zhōngguó.",
      en: "He lives in China.",
      vi: "Anh ấy sống ở Trung Quốc."
    }
  },
  {
    id: 15,
    hanzi: "越南",
    pinyin: "Yuènán",
    pos: "noun",
    level: null, // not in the older HSK 1 list: check the official list you use
    meaning: { en: "Vietnam", vi: "Việt Nam" },
    example: {
      hanzi: "我是越南人。",
      pinyin: "Wǒ shì Yuènán rén.",
      en: "I am Vietnamese.",
      vi: "Tôi là người Việt Nam."
    }
  },
  {
    id: 16,
    hanzi: "汉语",
    pinyin: "Hànyǔ",
    pos: "noun",
    level: 1,
    meaning: { en: "Chinese (language)", vi: "tiếng Hán, tiếng Trung" },
    example: {
      hanzi: "汉语不太难。",
      pinyin: "Hànyǔ bú tài nán.",
      en: "Chinese is not too difficult.",
      vi: "Tiếng Trung không quá khó."
    }
  },
  {
    id: 17,
    hanzi: "工作",
    pinyin: "gōngzuò",
    pos: "verb / noun",
    level: 1,
    meaning: { en: "to work; job", vi: "làm việc; công việc" },
    example: {
      hanzi: "我在咖啡店工作。",
      pinyin: "Wǒ zài kāfēidiàn gōngzuò.",
      en: "I work at a café.",
      vi: "Tôi làm việc ở một quán cà phê."
    }
  }
];