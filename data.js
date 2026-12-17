window.QUIETREAD_DATA = {
  user: {
    name: 'FAN',
    badge: '深度阅读者',
    streakDays: 14,
    finishedCount: 3,
    totalHours: 42.5,
    weeklyHours: 6.1,
    dailyAvgMin: 52,
    weeklyDelta: '+18%',
    monthCheckins: 19,
    monthTotal: 31,
    longestStreak: 21,
    weeklyBars: [
      { day: '一', min: 42 },
      { day: '二', min: 58 },
      { day: '三', min: 34 },
      { day: '四', min: 72 },
      { day: '五', min: 46 },
      { day: '六', min: 54 },
      { day: '今', min: 56, today: true }
    ],
    // 31 days checkin intensity (0..3)
    heatmap: [
      0, 2, 3, 1, 2, 3, 2,
      1, 2, 3, 2, 1, 3, 1,
      2, 2, 3, 2, 1, 3, 2,
      0, 1, 2, 3, 2, 3, 2,
      1, 2, 3
    ],
    hourlyWaveform: [1,1,0,1,0,1,2,3,2,1,2,3,3,2,1,1,2,2,3,4,5,5,4,3]
  },

  books: [
    {
      id: 'karamazov',
      title: '卡拉马佐夫兄弟',
      author: '陀思妥耶夫斯基',
      cover: './assets/covers/karamazov.svg',
      status: 'reading',
      currentTag: true,
      chapterLabel: '第一卷 第一章',
      page: 3,
      totalPages: 428,
      progress: 12,
      bookmarkCount: 3,
      noteCount: 2
    },
    {
      id: 'crime',
      title: '罪与罚',
      author: '陀思妥耶夫斯基',
      cover: './assets/covers/crime.svg',
      status: 'reading',
      chapterLabel: '第三部 第二章',
      page: 148,
      totalPages: 218,
      progress: 68,
      bookmarkCount: 7,
      noteCount: 4
    },
    {
      id: 'idiot',
      title: '白痴',
      author: '陀思妥耶夫斯基',
      cover: './assets/covers/idiot.svg',
      status: 'reading',
      chapterLabel: '第一部 第五章',
      page: 82,
      totalPages: 240,
      progress: 34,
      bookmarkCount: 2,
      noteCount: 1
    },
    {
      id: 'anna',
      title: '安娜·卡列尼娜',
      author: '列夫·托尔斯泰',
      cover: './assets/covers/anna.svg',
      status: 'finished',
      chapterLabel: '第八部 · 全本已读',
      page: 560,
      totalPages: 560,
      progress: 100,
      bookmarkCount: 5,
      noteCount: 3
    },
    {
      id: 'war',
      title: '战争与和平',
      author: '列夫·托尔斯泰',
      cover: './assets/covers/war.svg',
      status: 'reading',
      chapterLabel: '第二卷 第三章',
      page: 312,
      totalPages: 690,
      progress: 45,
      bookmarkCount: 6,
      noteCount: 3
    },
    {
      id: 'solitude',
      title: '百年孤独',
      author: '加西亚·马尔克斯',
      cover: './assets/covers/solitude.svg',
      status: 'reading',
      chapterLabel: '第六章',
      page: 94,
      totalPages: 425,
      progress: 22,
      bookmarkCount: 4,
      noteCount: 2
    },
    {
      id: 'stranger',
      title: '局外人',
      author: '阿尔贝·加缪',
      cover: './assets/covers/stranger.svg',
      status: 'finished',
      chapterLabel: '第二部 · 全本已读',
      page: 168,
      totalPages: 168,
      progress: 100,
      bookmarkCount: 6,
      noteCount: 4
    },
    {
      id: 'sea',
      title: '老人与海',
      author: '海明威',
      cover: './assets/covers/sea.svg',
      status: 'finished',
      chapterLabel: '全本已读',
      page: 112,
      totalPages: 112,
      progress: 100,
      bookmarkCount: 3,
      noteCount: 2
    }
  ],

  chapters: [
    {
      id: 1,
      vol: '第一卷 · 费多尔·巴夫洛维奇的家史',
      title: '第一章 · 费多尔·巴夫洛维奇·卡拉马佐夫',
      shortTitle: '第一卷 第一章 · 费多尔的家史',
      pages: '第 1–8 页',
      progress: 12,
      paragraphs: [
        '阿历克赛·费多罗维奇·卡拉马佐夫是我县地主费多尔·巴夫洛维奇·卡拉马佐夫的第三个儿子。老费多尔在整整十三年以前就莫名其妙地惨死了，那段公案曾使他名闻一时（我们县里至今还有人记得他哩）。关于那个案子，请容我以后再细讲。现在我所要叙述的，就是这位“地主”（我们县里这样称呼他，虽然他几乎有生以来从来也没有在自己的领地上住过），这是一个虽然古里古怪，但是时常可以遇见的人物，是一个既恶劣又荒唐，同时又头脑糊涂的人的典型。不过，他这类糊涂人却会非常高明地经营他自己的财产，而且大概也只有在这类事情上十分在行。譬如说吧，费多尔·巴夫洛维奇起初差不多什么也没有，他是个最起码的小地主，常跑到别人家去吃闲饭，抢着做人家的食客，但在他死的时候，却积攒了十万卢布的现钱。不过尽管如此，他仍旧一辈子都可以说是我们全县中一个最头脑不清的狂人。我还要重复一句：他并不愚蠢；这类狂人大都是十分聪明和狡猾的。他只是浑噩，还是一种特别的、带有民族特色的浑噩。',
        '他结过两次婚，有三个儿子，长子德米特里·费多罗维奇，第一位太太生的，其余两个，伊凡和阿列克赛，是第二位太太生的。费多尔·巴夫洛维奇的第一位太太出身于有财有势的贵族米乌索夫家，也是我们县里的地主。一个富有嫁资，既非常聪明美丽，又活泼愉快的小姐，怎么竟会嫁给这种像人们常叫的，不值钱的“废物”，我也不多说了，因为这种事在我们这一代里并不稀罕，过去时代也发生过。我还认识一个女孩子，也是属于过去的“浪漫派”一代的，她对于一位先生暗暗爱了好几年，本来可以用极安静的方式嫁给他的，结果却因为自己认为障碍无法克服，在一个狂风暴雨的夜里，从巉岩般的高岸上投入很深很急的河里自杀了。所以阿杰莱达·伊凡诺芙娜·米乌索娃的行为无疑地是受了别人的流风的影响，也是由于气愤所致。她也许想表示妇女的独立，反对社会的压迫，反对自己宗族和家庭的专制，而容易唤起的幻想又使她相信，费多尔·巴夫洛维奇尽管被人叫做食客，仍是日趋进步的时代里一个大胆和最好嘲弄的人，而其实，他只不过是一个恶毒的丑角，别的什么也不是。',
        '婚后不久，阿杰莱达·伊凡诺芙娜便看清了丈夫的真面目，对这位只知谄媚讨好却又虚伪无耻的小丑只剩厌恶与轻蔑。结婚不久，她甚至当真对这位丈夫动起手来，终于在一个秋夜撇下刚满三岁的长子德米特里，只身逃往彼得堡，在那里过起清苦却自由的日子。费多尔·巴夫洛维奇起初竟因摆脱束缚而暗自庆幸，立刻在家里摆开酒席，把各路闲汉招进门来日夜狂欢；至于那个年幼的长子，若不是老管家格里戈里在后院小屋里悉心照料，只怕早已被生父忘在脑后。后来还是妻兄彼得·亚历山德罗维奇·米乌索夫从巴黎赶回，出于对这荒唐家庭的义愤与对孩子命运的怜惜，毅然将小德米特里接去抚养。',
        '几年之后，彼得堡传来阿杰莱达·伊凡诺芙娜患斑疹伤寒病逝的消息。费多尔·巴夫洛维奇听闻噩耗时正喝得酩酊大醉，竟一边仰天大哭一边在大厅里跑来跑去，逢人便夸赞亡妻美貌，仿佛自己成了世间最深情的鳏夫；可不出几个月，他便在远方的省城续娶了第二位太太——索菲娅·伊凡诺芙娜。这位姑娘出身贫寒小官吏之家，自幼失去双亲，在一位性情乖戾的将军遗孀家当养女。她天性温顺柔和、怯懦虔诚，被老地主花言巧语骗进门后，整整八年都在丈夫放荡吵闹的屋檐下默默忍受着委屈，相继生下了次子伊凡与幼子阿历克赛。',
        '索菲娅·伊凡诺芙娜终究没能熬过长期的惊惧与郁结，婚后第八年便因精神衰弱早早辞世，留下年仅七岁的伊凡与四岁的阿历克赛。母亲下葬那天，幼小的阿历克赛站在灵前默默仰望圣像，窗外斜斜照进一束夕阳的微光，这一幕竟深深印在他一生的记忆里。母丧之后，两个孩子照旧被抛在老仆人格里戈里手中；直到当年收养过索菲娅的那位将军夫人闻讯怒不可遏，亲自坐着马车冲进卡拉马佐夫家的院子，一怒之下把两个可怜的孩子连同小床一并抱走。待老夫人不久也离世后，她忠厚善良的继承人叶菲姆·彼得罗维奇·波列诺夫接过了照料兄弟俩的重任，把他们视如己出，不仅用心培育他们读书成长，还为日后兄弟各自走上截然不同的人生道路埋下了伏笔。'
      ]
    },
    {
      id: 2,
      vol: '第一卷 · 费多尔·巴夫洛维奇的家史',
      title: '第二章 · 长子被打发',
      shortTitle: '第一卷 第二章 · 长子被打发',
      pages: '第 9–16 页',
      progress: 16,
      paragraphs: [
        '不用说，这位小地主当场就把自己那位从前一直是十分要好的朋友、也算得上是恩人的地主老爷吓了一跳。这老头儿名叫彼得·亚历山德罗维奇·米乌索夫，也是我们县里的一位地主，而且还是极有教养的贵族，曾长期旅居巴黎和国外。',
        '他听完费多尔·巴夫洛维奇这番荒唐透顶的话，先是一愣，随即就发觉根本用不着同这个满嘴胡言的丑角认真理论。于是他冷冷地打断了对方，只说了一句：看在故人之情，孩子的事他可以暂且过问，但绝不容许费多尔到修道院去撒野。',
        '原来，阿杰莱达·伊凡诺芙娜去世后留下的长子德米特里，一直由表亲米乌索夫抚养照看。然而米乌索夫不久又动身前往巴黎，把孩子托付给亲戚轮流看管，直到德米特里长大成人，父子之间却几乎从未见过几面。',
        '至于第二位太太生下的伊凡和阿历克赛，命运也同样坎坷：伊凡凭着自己惊人的才智早早去莫斯科求学并靠投稿维生；年幼的阿历克赛则性情温和笃诚，最后竟决定走进本县的修道院，跟随佐西马长老修行。'
      ]
    },
    {
      id: 3,
      vol: '第一卷 · 费多尔·巴夫洛维奇的家史',
      title: '第三章 · 第二次婚姻与两个儿子',
      shortTitle: '第一卷 第三章 · 第二次婚姻',
      pages: '第 17–25 页',
      progress: 22,
      paragraphs: [
        '费多尔·巴夫洛维奇的第二任妻子索菲娅·伊凡诺芙娜为他生下了次子伊凡与幼子阿历克赛。母亲早逝后，年幼的两兄弟在波列诺夫的监护下长大，彼此性格却走向了迥然不同的两极。',
        '伊凡沉默寡言却思维敏锐，年纪轻轻便以尖锐而深沉的宗教哲学随笔引起文坛注意；而弟弟阿历克赛则以赤诚、宽容与倾听的天赋赢得了身边所有人的信任，甚至连性格暴躁的德米特里与多疑的费多尔都愿意向他敞开心扉。'
      ]
    },
    { id: 4, vol: '第一卷 · 费多尔的家史', title: '第四章 · 幼子阿历克赛', pages: '第 26–34 页', progress: 28, paragraphs: ['（本章展示目录预览与跳转体验，可返回第一章或第二章继续精读正文。）', '阿历克赛来到本县修道院后，深深折服于佐西马长老的智慧与慈悲，决心留下来做一名见习修士……'] },
    { id: 5, vol: '第一卷 · 费多尔的家史', title: '第五章 · 长老制度', pages: '第 35–48 页', progress: 35, paragraphs: ['（本章展示目录预览与跳转体验）关于俄罗斯修道院的「长老制度」，佐西马长老在众人心中享有极高的精神威望……'] },
    { id: 6, vol: '第二卷 · 不合时宜的聚会', title: '第一章 · 来到修道院', pages: '第 49–58 页', progress: 42, paragraphs: ['（本章展示目录预览与跳转体验）八月底一个晴朗温暖的日子，费多尔·巴夫洛维奇与米乌索夫、伊凡、德米特里约定前往修道院与佐西马长老会面调解家产纠纷……'] }
  ],

  characters: [
    {
      id: 'fyodor',
      fullName: '费多尔·巴夫洛维奇·卡拉马佐夫',
      nick: '小名 / 别称：老费多尔',
      role: '本县地主 · 卡拉马佐夫家父亲',
      bio: '县里的地主，性格粗鄙、荒唐而浑噩，常被人称作食客与丑角；但他却极会经营财产，去世时积攒了十万卢布现钱。',
      spoilerFreeScope: '第一章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 人物身份', desc: '被当地人称作“地主”，却几乎不住在自己的领地上。', quoteTargetChapter: 1 },
        { chapter: 1, title: '第一章 · 家庭关系', desc: '长子德米特里为前妻所生，伊凡与阿历克赛为续弦所生。', quoteTargetChapter: 1 },
        { chapter: 2, title: '第二章 · 修道院冲突', desc: '被米乌索夫冷冷打断，严厉警告绝不许去修道院撒野。', quoteTargetChapter: 2, isSpoilerBeyondCh1: true }
      ]
    },
    {
      id: 'alexei',
      fullName: '阿历克赛·费多罗维奇·卡拉马佐夫',
      nick: '小名：阿廖沙',
      role: '卡拉马佐夫家幼子',
      bio: '老地主费多尔的三儿子。性情温和真诚、天然关心他人；他并非脱离现实的幻想者，而是以清醒温厚的目光看待世界。',
      spoilerFreeScope: '第一章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 人物身份', desc: '老费多尔的第三个儿子，母亲丧礼上的夕阳微光深深印在他记忆里。', quoteTargetChapter: 1 },
        { chapter: 1, title: '第一章 · 童年经历', desc: '与二哥伊凡一同被将军夫人抱走，后由波列诺夫照料长大。', quoteTargetChapter: 1 },
        { chapter: 2, title: '第二章 · 修道院修行', desc: '决定走进本县修道院，跟随佐西马长老修行。', quoteTargetChapter: 2, isSpoilerBeyondCh1: true }
      ]
    },
    {
      id: 'dmitri',
      fullName: '德米特里·费多罗维奇·卡拉马佐夫',
      nick: '小名：米嘉',
      role: '卡拉马佐夫家长子',
      bio: '老费多尔与第一位太太阿杰莱达所生的长子。三岁时生母出走，幼年先由忠仆格里戈里照料，后被表亲米乌索夫接去抚养。',
      spoilerFreeScope: '第一至二章已读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 父母离异', desc: '三岁时生母逃往彼得堡，被留给老管家格里戈里看顾。', quoteTargetChapter: 1 },
        { chapter: 2, title: '第二章 · 委托抚养', desc: '由表亲米乌索夫从巴黎赶回接走，与生父聚少离多。', quoteTargetChapter: 2, isSpoilerBeyondCh1: true }
      ]
    },
    {
      id: 'ivan',
      fullName: '伊凡·费多罗维奇·卡拉马佐夫',
      nick: '行二 · 青年学者',
      role: '费多尔次子 · 索菲娅所生',
      bio: '老费多尔第二位太太所生，阿历克赛的同胞哥哥。七岁失恃，因才智惊人早年赴莫斯科求学，靠投稿独立维生。',
      spoilerFreeScope: '第一至二章已读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 童年丧母', desc: '七岁时母亲索菲娅辞世，与弟弟一同被将军夫人抱走。', quoteTargetChapter: 1 },
        { chapter: 2, title: '第二章 · 远赴求学', desc: '由波列诺夫抚育成长，凭才智赴莫斯科求学并自立。', quoteTargetChapter: 2, isSpoilerBeyondCh1: true }
      ]
    },
    {
      id: 'adelaida',
      fullName: '阿杰莱达·伊凡诺芙娜·米乌索娃',
      nick: '第一任妻子',
      role: '贵族小姐 · 德米特里生母',
      bio: '出身富足贵族米乌索夫家的聪明活泼小姐。受浪漫思潮影响一时冲动与老费多尔私奔，婚后看清其丑角本质便果断出走。',
      spoilerFreeScope: '第一章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 冲动私奔', desc: '不顾家族反对与费多尔结合，婚后却迅速幻灭并动手反抗。', quoteTargetChapter: 1 },
        { chapter: 1, title: '第一章 · 逃往彼得堡', desc: '秋夜撇下三岁幼子逃往彼得堡，几年后因斑疹伤寒病逝。', quoteTargetChapter: 1 }
      ]
    },
    {
      id: 'miusov',
      fullName: '彼得·亚历山德罗维奇·米乌索夫',
      nick: '表亲 · 贵族地主',
      role: '受过教养的自由派贵族',
      bio: '阿杰莱达的富贵表亲，长期旅居巴黎与国外。对老费多尔的荒唐极其反感，却念及故人之情出面接走并照看德米特里。',
      spoilerFreeScope: '第一至二章已读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 接走长子', desc: '从巴黎赶回后出于义愤接走小德米特里，托付亲戚抚养。', quoteTargetChapter: 1 },
        { chapter: 2, title: '第二章 · 修道院警告', desc: '冷冷打断费多尔的胡言，严禁他到修道院去撒野。', quoteTargetChapter: 2, isSpoilerBeyondCh1: true }
      ]
    },
    {
      id: 'grigory',
      fullName: '格里戈里·瓦西里耶维奇',
      nick: '老仆人 · 老管家',
      role: '卡拉马佐夫家忠实老仆',
      bio: '侍奉卡拉马佐夫家多年的忠厚老管家。每当老费多尔沉溺狂欢、将年幼儿子遗忘时，总是他在后院小屋默默照料孩子。',
      spoilerFreeScope: '第一章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 照看德米特里', desc: '女主人逃走后，在后院小屋悉心照料年仅三岁的长子。', quoteTargetChapter: 1 },
        { chapter: 1, title: '第一章 · 守护两兄弟', desc: '索菲娅去世后再次看顾七岁的伊凡与四岁的阿历克赛。', quoteTargetChapter: 1 }
      ]
    },
    {
      id: 'sofya',
      fullName: '索菲娅·伊凡诺芙娜',
      nick: '第二任妻子',
      role: '伊凡与阿历克赛生母',
      bio: '出身贫寒小官吏之家，自幼失去双亲，在乖戾将军遗孀家当养女。被花言巧语骗进门后忍辱八年，生下伊凡与阿廖沙后早逝。',
      spoilerFreeScope: '第一章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 八年隐忍', desc: '嫁给老费多尔后在放荡屋檐下默默忍受，育有次子与幼子。', quoteTargetChapter: 1 },
        { chapter: 1, title: '第一章 · 灵前夕阳', desc: '婚后第八年精神衰弱辞世，四岁幼子牢记母丧夕阳微光。', quoteTargetChapter: 1 }
      ]
    },
    {
      id: 'polenov',
      fullName: '叶菲姆·彼得罗维奇·波列诺夫',
      nick: '善良监护人',
      role: '将军遗孀的继承人',
      bio: '当年收养索菲娅的将军夫人去世后，作为忠厚善良的继承人接过照料伊凡与阿历克赛的重任，视兄弟俩如己出并悉心培养。',
      spoilerFreeScope: '第一章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 1, title: '第一章 · 接手托孤', desc: '在将军夫人离世后毅然承担起抚养伊凡与阿历克赛的责任。', quoteTargetChapter: 1 },
        { chapter: 1, title: '第一章 · 悉心培育', desc: '用心栽培兄弟俩读书成长，为其日后不同道路奠定基础。', quoteTargetChapter: 1 }
      ]
    },
    {
      id: 'zosima',
      fullName: '佐西马长老',
      nick: '修道院长老',
      role: '本县修道院德高望重长老',
      bio: '本县修道院中深受敬重的修行长老。性情温和笃诚的幼子阿历克赛在成长后决定走进修道院，跟随长老潜心修行。',
      spoilerFreeScope: '第二章当前阅读位置 · 已屏蔽后续剧透',
      events: [
        { chapter: 2, title: '第二章 · 阿廖沙拜师', desc: '年幼的阿历克赛决定走进本县修道院，跟随佐西马长老修行。', quoteTargetChapter: 2 },
        { chapter: 2, title: '第二章 · 家族暗流', desc: '米乌索夫曾严厉警告老费多尔绝不可前往修道院撒野。', quoteTargetChapter: 2 }
      ]
    }
  ],

  nameRules: [
    { kw: '阿杰莱达·伊凡诺芙娜·米乌索娃', id: 'adelaida' },
    { kw: '阿历克赛·费多罗维奇·卡拉马佐夫', id: 'alexei' },
    { kw: '费多尔·巴夫洛维奇·卡拉马佐夫', id: 'fyodor' },
    { kw: '彼得·亚历山德罗维奇·米乌索夫', id: 'miusov' },
    { kw: '叶菲姆·彼得罗维奇·波列诺夫', id: 'polenov' },
    { kw: '阿杰莱达·伊凡诺芙娜', id: 'adelaida' },
    { kw: '阿杰莱达·伊万诺夫娜', id: 'adelaida' },
    { kw: '德米特里·费多罗维奇', id: 'dmitri' },
    { kw: '费多尔·巴夫洛维奇', id: 'fyodor' },
    { kw: '索菲娅·伊凡诺芙娜', id: 'sofya' },
    { kw: '小德米特里', id: 'dmitri' },
    { kw: '佐西马长老', id: 'zosima' },
    { kw: '老费多尔', id: 'fyodor' },
    { kw: '米乌索夫', id: 'miusov' },
    { kw: '格里戈里', id: 'grigory' },
    { kw: '波列诺夫', id: 'polenov' },
    { kw: '阿历克赛', id: 'alexei' },
    { kw: '阿列克赛', id: 'alexei' },
    { kw: '德米特里', id: 'dmitri' },
    { kw: '索菲娅', id: 'sofya' },
    { kw: '费多尔', id: 'fyodor' },
    { kw: '伊凡', id: 'ivan' }
  ],

  initialBookmarks: [
    {
      id: 'bm-1',
      bookId: 'karamazov',
      type: 'bookmark',
      chapterId: 1,
      chapterTitle: '第一卷 第一章 · 人物出场',
      pageLabel: '第 3 页',
      timeLabel: '10:42',
      excerpt: '“阿历克赛·费多罗维奇·卡拉马佐夫是我县地主费多尔·巴夫洛维奇·卡拉马佐夫的第三个儿子。”',
      note: '',
      tag: '人物线索',
      progress: 12,
      addedTs: 500,
      readTs: 500,
      favTs: 400
    },
    {
      id: 'bm-2',
      bookId: 'karamazov',
      type: 'note',
      chapterId: 1,
      chapterTitle: '第一卷 第一章 · 费多尔的家产',
      pageLabel: '第 2 页',
      timeLabel: '昨天 21:15',
      excerpt: '“他是个最起码的小地主，常跑到别人家去吃闲饭……但在他死的时候，却积攒了十万卢布的现钱。”',
      note: '备注：看似荒唐糊涂，实则在钱财上极度精明，人物反差感很强。',
      tag: '带备注书签',
      progress: 8,
      addedTs: 400,
      readTs: 450,
      favTs: 500
    },
    {
      id: 'bm-3',
      bookId: 'karamazov',
      type: 'note',
      chapterId: 1,
      chapterTitle: '第一卷 第一章 · 第一位太太',
      pageLabel: '第 5 页',
      timeLabel: '12月2日',
      excerpt: '“阿杰莱达·伊凡诺芙娜·米乌索娃的行为无疑地是受了别人的流风的影响，也是由于气愤所致。”',
      note: '',
      tag: '划线笔记',
      progress: 18,
      addedTs: 300,
      readTs: 320,
      favTs: 300
    }
  ],

  initialComments: [
    {
      id: 'c-1',
      author: '阿廖沙的观察者',
      avatar: '阿',
      time: '2 小时前',
      body: '开篇几百字就把老费多尔写得活灵活现——既荒唐浑噩，又在钱财上精明无比，这种强烈的反差感一下子立住了。',
      likes: 42,
      liked: false,
      replies: ['完全同意，这就是陀思妥耶夫斯基的笔力！'],
      spoiler: false
    },
    {
      id: 'c-2',
      author: '涅瓦河边读经典',
      avatar: '涅',
      time: '昨天 22:18',
      body: '阿历克赛（阿廖沙）作为幼子登场，后面配合人物回顾卡片不剧透梳理出身关系，读俄国长篇太省心了。',
      likes: 29,
      liked: false,
      replies: [],
      spoiler: false
    },
    {
      id: 'c-3',
      author: '彼得堡书友',
      avatar: '彼',
      time: '12月5日',
      body: '米乌索夫接走德米特里那一段讽刺感好强，一开场就把三兄弟各自的成长环境交待得清清楚楚。',
      likes: 18,
      liked: false,
      replies: [],
      spoiler: false
    },
    {
      id: 'c-4',
      author: '后期深度读者',
      avatar: '深',
      time: '3 天前',
      body: '［后续剧透］其实到了后面审判章回再回头看第一章老费多尔的性格伏笔，一切命运早有草蛇灰线！',
      likes: 35,
      liked: false,
      replies: [],
      spoiler: true
    }
  ]
};
