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
  },
  {
    id: 18,
    hanzi: "家",
    pinyin: "jiā",
    pos: "noun",
    level: 1,
    meaning: { en: "home; family", vi: "nhà, gia đình" },
    example: {
      hanzi: "我晚上回家。",
      pinyin: "Wǒ wǎnshang huí jiā.",
      en: "I go home in the evening.",
      vi: "Buổi tối tôi về nhà."
    }
  },
  {
    id: 19,
    hanzi: "看",
    pinyin: "kàn",
    pos: "verb",
    level: 1,
    meaning: { en: "to look; to watch; to read", vi: "nhìn, xem, đọc" },
    example: {
      hanzi: "我在看书。",
      pinyin: "Wǒ zài kàn shū.",
      en: "I am reading a book.",
      vi: "Tôi đang đọc sách."
    }
  },
  {
    id: 20,
    hanzi: "听",
    pinyin: "tīng",
    pos: "verb",
    level: 1,
    meaning: { en: "to listen", vi: "nghe" },
    example: {
      hanzi: "他喜欢听音乐。",
      pinyin: "Tā xǐhuan tīng yīnyuè.",
      en: "He likes listening to music.",
      vi: "Anh ấy thích nghe nhạc."
    }
  },
  {
    id: 21,
    hanzi: "说",
    pinyin: "shuō",
    pos: "verb",
    level: 1,
    meaning: { en: "to speak; to say", vi: "nói" },
    example: {
      hanzi: "请再说一遍。",
      pinyin: "Qǐng zài shuō yí biàn.",
      en: "Please say it one more time.",
      vi: "Làm ơn nói lại một lần nữa."
    }
  },
  {
    id: 22,
    hanzi: "写",
    pinyin: "xiě",
    pos: "verb",
    level: 1,
    meaning: { en: "to write", vi: "viết" },
    example: {
      hanzi: "我在写汉字。",
      pinyin: "Wǒ zài xiě Hànzì.",
      en: "I am writing Chinese characters.",
      vi: "Tôi đang viết chữ Hán."
    }
  },
  {
    id: 23,
    hanzi: "买",
    pinyin: "mǎi",
    pos: "verb",
    level: 1,
    meaning: { en: "to buy", vi: "mua" },
    example: {
      hanzi: "我想买一件衣服。",
      pinyin: "Wǒ xiǎng mǎi yí jiàn yīfu.",
      en: "I want to buy a piece of clothing.",
      vi: "Tôi muốn mua một bộ quần áo."
    }
  },
  {
    id: 24,
    hanzi: "钱",
    pinyin: "qián",
    pos: "noun",
    level: 1,
    meaning: { en: "money", vi: "tiền" },
    example: {
      hanzi: "这个多少钱？",
      pinyin: "Zhège duōshao qián?",
      en: "How much is this?",
      vi: "Cái này bao nhiêu tiền?"
    }
  },
  {
    id: 25,
    hanzi: "书",
    pinyin: "shū",
    pos: "noun",
    level: 1,
    meaning: { en: "book", vi: "sách" },
    example: {
      hanzi: "桌子上有两本书。",
      pinyin: "Zhuōzi shang yǒu liǎng běn shū.",
      en: "There are two books on the table.",
      vi: "Trên bàn có hai quyển sách."
    }
  },
  {
    id: 26,
    hanzi: "学校",
    pinyin: "xuéxiào",
    pos: "noun",
    level: 1,
    meaning: { en: "school", vi: "trường học" },
    example: {
      hanzi: "我家离学校很近。",
      pinyin: "Wǒ jiā lí xuéxiào hěn jìn.",
      en: "My home is very close to the school.",
      vi: "Nhà tôi rất gần trường học."
    }
  },
  {
    id: 27,
    hanzi: "睡觉",
    pinyin: "shuìjiào",
    pos: "verb",
    level: 1,
    meaning: { en: "to sleep", vi: "ngủ" },
    example: {
      hanzi: "我十一点睡觉。",
      pinyin: "Wǒ shíyī diǎn shuìjiào.",
      en: "I go to sleep at 11 o'clock.",
      vi: "Tôi đi ngủ lúc 11 giờ."
    }
  },
  {
    id: 28,
    hanzi: "高兴",
    pinyin: "gāoxìng",
    pos: "adjective",
    level: 1,
    meaning: { en: "happy; glad", vi: "vui, vui mừng" },
    example: {
      hanzi: "认识你很高兴。",
      pinyin: "Rènshi nǐ hěn gāoxìng.",
      en: "Nice to meet you.",
      vi: "Rất vui được quen biết bạn."
    }
  },
  {
    id: 29,
    hanzi: "天气",
    pinyin: "tiānqì",
    pos: "noun",
    level: 1,
    meaning: { en: "weather", vi: "thời tiết" },
    example: {
      hanzi: "明天的天气怎么样？",
      pinyin: "Míngtiān de tiānqì zěnmeyàng?",
      en: "How is the weather tomorrow?",
      vi: "Thời tiết ngày mai thế nào?"
    }
  },
  {
    id: 30,
    hanzi: "冷",
    pinyin: "lěng",
    pos: "adjective",
    level: 1,
    meaning: { en: "cold", vi: "lạnh" },
    example: {
      hanzi: "今天外面很冷。",
      pinyin: "Jīntiān wàimiàn hěn lěng.",
      en: "It is very cold outside today.",
      vi: "Hôm nay bên ngoài rất lạnh."
    }
  },
  {
    id: 31,
    hanzi: "热",
    pinyin: "rè",
    pos: "adjective",
    level: 1,
    meaning: { en: "hot", vi: "nóng" },
    example: {
      hanzi: "夏天非常热。",
      pinyin: "Xiàtiān fēicháng rè.",
      en: "Summer is very hot.",
      vi: "Mùa hè rất nóng."
    }
  },
  {
    id: 32,
    hanzi: "米饭",
    pinyin: "mǐfàn",
    pos: "noun",
    level: 1,
    meaning: { en: "cooked rice", vi: "cơm" },
    example: {
      hanzi: "我中午吃米饭。",
      pinyin: "Wǒ zhōngwǔ chī mǐfàn.",
      en: "I eat rice for lunch.",
      vi: "Buổi trưa tôi ăn cơm."
    }
  },
  {
    id: 33,
    hanzi: "茶",
    pinyin: "chá",
    pos: "noun",
    level: 1,
    meaning: { en: "tea", vi: "trà" },
    example: {
      hanzi: "你想喝热茶吗？",
      pinyin: "Nǐ xiǎng hē rè chá ma?",
      en: "Do you want to drink hot tea?",
      vi: "Bạn có muốn uống trà nóng không?"
    }
  },
  {
    id: 34,
    hanzi: "电话",
    pinyin: "diànhuà",
    pos: "noun",
    level: 1,
    meaning: { en: "telephone; phone call", vi: "điện thoại" },
    example: {
      hanzi: "我晚上给你打电话。",
      pinyin: "Wǒ wǎnshang gěi nǐ dǎ diànhuà.",
      en: "I will call you tonight.",
      vi: "Tối nay tôi sẽ gọi điện cho bạn."
    }
  },
  {
    id: 35,
    hanzi: "时间",
    pinyin: "shíjiān",
    pos: "noun",
    level: 2,
    meaning: { en: "time", vi: "thời gian" },
    example: {
      hanzi: "我今天没有时间。",
      pinyin: "Wǒ jīntiān méiyǒu shíjiān.",
      en: "I don't have time today.",
      vi: "Hôm nay tôi không có thời gian."
    }
  },
  {
    id: 36,
    hanzi: "因为",
    pinyin: "yīnwèi",
    pos: "conjunction",
    level: 2,
    meaning: { en: "because", vi: "bởi vì, vì" },
    example: {
      hanzi: "因为下雨，我没去跑步。",
      pinyin: "Yīnwèi xiàyǔ, wǒ méi qù pǎobù.",
      en: "Because it rained, I didn't go running.",
      vi: "Vì trời mưa nên tôi không đi chạy bộ."
    }
  },
  {
    id: 37,
    hanzi: "所以",
    pinyin: "suǒyǐ",
    pos: "conjunction",
    level: 2,
    meaning: { en: "so; therefore", vi: "cho nên, vì vậy" },
    example: {
      hanzi: "他病了，所以没来上课。",
      pinyin: "Tā bìng le, suǒyǐ méi lái shàngkè.",
      en: "He is sick, so he didn't come to class.",
      vi: "Anh ấy bị ốm nên không đến lớp."
    }
  },
  {
    id: 38,
    hanzi: "准备",
    pinyin: "zhǔnbèi",
    pos: "verb",
    level: 2,
    meaning: { en: "to prepare; to get ready", vi: "chuẩn bị" },
    example: {
      hanzi: "我在准备明天的考试。",
      pinyin: "Wǒ zài zhǔnbèi míngtiān de kǎoshì.",
      en: "I am preparing for tomorrow's exam.",
      vi: "Tôi đang chuẩn bị cho kỳ thi ngày mai."
    }
  },
  {
    id: 39,
    hanzi: "开始",
    pinyin: "kāishǐ",
    pos: "verb",
    level: 2,
    meaning: { en: "to begin; to start", vi: "bắt đầu" },
    example: {
      hanzi: "我们八点开始上课。",
      pinyin: "Wǒmen bā diǎn kāishǐ shàngkè.",
      en: "We start class at 8 o'clock.",
      vi: "Chúng tôi bắt đầu học lúc 8 giờ."
    }
  },
  {
    id: 40,
    hanzi: "问题",
    pinyin: "wèntí",
    pos: "noun",
    level: 2,
    meaning: { en: "question; problem", vi: "câu hỏi, vấn đề" },
    example: {
      hanzi: "这个问题有点儿难。",
      pinyin: "Zhège wèntí yǒudiǎnr nán.",
      en: "This question is a bit difficult.",
      vi: "Câu hỏi này hơi khó một chút."
    }
  },
  {
    id: 41,
    hanzi: "帮助",
    pinyin: "bāngzhù",
    pos: "verb / noun",
    level: 2,
    meaning: { en: "to help; help", vi: "giúp đỡ" },
    example: {
      hanzi: "他经常帮助我。",
      pinyin: "Tā jīngcháng bāngzhù wǒ.",
      en: "He often helps me.",
      vi: "Anh ấy thường xuyên giúp đỡ tôi."
    }
  },
  {
    id: 42,
    hanzi: "觉得",
    pinyin: "juéde",
    pos: "verb",
    level: 2,
    meaning: { en: "to feel; to think", vi: "cảm thấy, thấy rằng" },
    example: {
      hanzi: "我觉得汉语很有意思。",
      pinyin: "Wǒ juéde Hànyǔ hěn yǒuyìsi.",
      en: "I think Chinese is very interesting.",
      vi: "Tôi thấy tiếng Trung rất thú vị."
    }
  },
  {
    id: 43,
    hanzi: "希望",
    pinyin: "xīwàng",
    pos: "verb",
    level: 2,
    meaning: { en: "to hope; to wish", vi: "hy vọng" },
    example: {
      hanzi: "我希望明天天气好。",
      pinyin: "Wǒ xīwàng míngtiān tiānqì hǎo.",
      en: "I hope the weather is nice tomorrow.",
      vi: "Tôi hy vọng ngày mai thời tiết đẹp."
    }
  },
  {
    id: 44,
    hanzi: "咖啡",
    pinyin: "kāfēi",
    pos: "noun",
    level: 2,
    meaning: { en: "coffee", vi: "cà phê" },
    example: {
      hanzi: "我早上喝一杯咖啡。",
      pinyin: "Wǒ zǎoshang hē yì bēi kāfēi.",
      en: "I drink a cup of coffee in the morning.",
      vi: "Buổi sáng tôi uống một cốc cà phê."
    }
  },
  {
    id: 45,
    hanzi: "手机",
    pinyin: "shǒujī",
    pos: "noun",
    level: 2,
    meaning: { en: "mobile phone", vi: "điện thoại di động" },
    example: {
      hanzi: "我的手机在包里。",
      pinyin: "Wǒ de shǒujī zài bāo li.",
      en: "My phone is in my bag.",
      vi: "Điện thoại của tôi ở trong túi."
    }
  },
  {
    id: 46,
    hanzi: "公司",
    pinyin: "gōngsī",
    pos: "noun",
    level: 2,
    meaning: { en: "company", vi: "công ty" },
    example: {
      hanzi: "他在一家大公司工作。",
      pinyin: "Tā zài yì jiā dà gōngsī gōngzuò.",
      en: "He works at a big company.",
      vi: "Anh ấy làm việc ở một công ty lớn."
    }
  },
  {
    id: 47,
    hanzi: "运动",
    pinyin: "yùndòng",
    pos: "verb / noun",
    level: 2,
    meaning: { en: "to exercise; sports", vi: "tập thể dục, thể thao" },
    example: {
      hanzi: "我每两天做一次运动。",
      pinyin: "Wǒ měi liǎng tiān zuò yí cì yùndòng.",
      en: "I exercise every two days.",
      vi: "Cứ hai ngày tôi tập thể dục một lần."
    }
  },
  {
    id: 48,
    hanzi: "起床",
    pinyin: "qǐchuáng",
    pos: "verb",
    level: 2,
    meaning: { en: "to get up", vi: "thức dậy, dậy" },
    example: {
      hanzi: "你每天几点起床？",
      pinyin: "Nǐ měitiān jǐ diǎn qǐchuáng?",
      en: "What time do you get up every day?",
      vi: "Mỗi ngày bạn dậy lúc mấy giờ?"
    }
  },
  {
    id: 49,
    hanzi: "走路",
    pinyin: "zǒulù",
    pos: "verb",
    level: 2,
    meaning: { en: "to walk", vi: "đi bộ" },
    example: {
      hanzi: "我喜欢走路去学校。",
      pinyin: "Wǒ xǐhuan zǒulù qù xuéxiào.",
      en: "I like walking to school.",
      vi: "Tôi thích đi bộ đến trường."
    }
  },
  {
    id: 50,
    hanzi: "休息",
    pinyin: "xiūxi",
    pos: "verb",
    level: 2,
    meaning: { en: "to rest; to take a break", vi: "nghỉ ngơi" },
    example: {
      hanzi: "你累了，休息一下吧。",
      pinyin: "Nǐ lèi le, xiūxi yíxià ba.",
      en: "You're tired, take a short rest.",
      vi: "Bạn mệt rồi, nghỉ ngơi một chút đi."
    }
  }
];