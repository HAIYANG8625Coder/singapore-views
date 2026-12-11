// Lion City Story: what Windy (小小) says. Text follows design/script.md (approved 2026-12-11).
// bg: scene file in img/scenes (without .webp). fx: where the scene's subject is, 0–100 % across, so phones crop well.
// mood: one of happy | thinking | surprised | sad | proud | laughing (img/windy/face-<mood>.webp).
// **text** is shown bold, *text* italic. quiz "ok" is the index of the right answer.
window.SCENES = {
  opening: { fx: 30 }, temasek: { fx: 62 }, storm: { fx: 62 }, beast: { fx: 88 }, fortcanning: { fx: 62 },
  "orang-laut": { fx: 70 }, arrival: { fx: 40 }, port: { fx: 50 }, landing: { fx: 80 },
  "chinatown-old": { fx: 75 }, "kampong-glam": { fx: 55 }, "little-india": { fx: 62 }, southbridge: { fx: 75 },
  "war-sky": { fx: 60 }, battlebox: { fx: 55 }, syonan: { fx: 80 }, memorial: { fx: 72 },
  padang: { fx: 70 }, tv1965: { fx: 55 }, "small-island": { fx: 50 }, ndp: { fx: 50 },
  fire1961: { fx: 55 }, hdb: { fx: 60 }, "garden-city": { fx: 62 }, "river-clean": { fx: 40 }, water: { fx: 60 }, changi: { fx: 60 },
  reclaim: { fx: 50 }, merlion: { fx: 85 }, supertrees: { fx: 70 }, jewel: { fx: 60 }, hawker: { fx: 70 }
};

const W = (t) => ({ t, u: "https://en.wikipedia.org/wiki/" + t.replace(/ /g, "_") });

window.STORY = {
  opening: {
    lines: [
      { bg: "opening", mood: "proud",
        en: "For hundreds of years, the monsoon winds carried ships to this little island. I came with the wind too!",
        zh: "几百年来，季风把一艘艘船吹到这个小岛。我也是乘着风来的！" },
      { bg: "opening", mood: "happy",
        en: "I've watched this island grow from a fishing village into a city. Want to see?",
        zh: "我看着这座小岛从渔村变成大城市。想看看吗？" },
      { bg: "opening", mood: "laughing",
        en: "Tap a chapter and let's go!",
        zh: "选一章，我们出发吧！" }
    ]
  },

  chapters: [
    {
      id: "temasek", n: 1, years: "1300s",
      title: { en: "Temasek and the legend of the lion", zh: "淡马锡与狮子的传说" },
      lines: [
        { bg: "temasek", mood: "happy",
          en: "Long ago, this island was called **Temasek**. It means \"sea town\".",
          zh: "很久以前，这座岛叫**淡马锡**（Temasek），意思是\"海城\"。" },
        { bg: "temasek", mood: "thinking",
          en: "Around 1330, a Chinese traveller named **Wang Dayuan** visited and wrote about it. He called it 单马锡.",
          zh: "大约 1330 年，中国旅行家**汪大渊**来过这里，在书里把它写作\"单马锡\"。" },
        { bg: "storm", mood: "surprised",
          en: "Now for the legend! A prince named **Sang Nila Utama** was sailing here when a huge storm hit.",
          zh: "接下来是传说！一位名叫**桑尼拉乌他马**的王子航行途中遇到了大风暴。" },
        { bg: "storm", mood: "surprised",
          en: "He threw his crown into the sea, and the storm stopped!",
          zh: "他把王冠扔进大海，风暴竟然停了！" },
        { bg: "beast", mood: "happy",
          en: "On the beach he saw a strange, fast animal with a red body and a black head. People told him it was a lion.",
          zh: "他在海滩上看到一只奇怪又敏捷的动物，红身黑头。有人说，那是狮子。" },
        { bg: "beast", mood: "proud",
          en: "So he named the island **Singapura**: *Singa* means lion and *pura* means city. That makes it the **Lion City**!",
          zh: "于是他给小岛取名**新加坡拉**：\"Singa\"是狮子，\"pura\"是城市，也就是**狮城**！" },
        { bg: "beast", mood: "laughing",
          en: "Fun fact: there were probably never any lions here. It might have been a tiger! Shh, don't tell anyone.",
          zh: "冷知识：这里很可能从来没有狮子，他看到的也许是老虎！嘘，别告诉别人～" },
        { bg: "fortcanning", mood: "thinking",
          en: "The kings lived on a hill called **Bukit Larangan**, the \"Forbidden Hill\". Today it's Fort Canning Park, and people have dug up 700-year-old pottery and gold there.",
          zh: "国王住在**禁山**（Bukit Larangan）上，就是今天的福康宁公园。人们在那里挖出了 700 年前的陶瓷和金饰。" }
      ],
      spots: ["fort-canning"],
      quiz: [
        { q: { en: "What does \"Singapura\" mean?", zh: "\"Singapura\"是什么意思？" },
          a: [ { en: "Lion City", zh: "狮城" }, { en: "Sea Town", zh: "海城" }, { en: "Big Island", zh: "大岛" } ], ok: 0 },
        { q: { en: "What did the prince throw into the sea?", zh: "王子把什么扔进了大海？" },
          a: [ { en: "His sword", zh: "他的剑" }, { en: "His crown", zh: "他的王冠" }, { en: "His shoes", zh: "他的鞋子" } ], ok: 1 },
        { q: { en: "What is the Forbidden Hill called today?", zh: "禁山今天叫什么？" },
          a: [ { en: "Mount Faber", zh: "花柏山" }, { en: "Bukit Timah", zh: "武吉知马" }, { en: "Fort Canning", zh: "福康宁" } ], ok: 2 }
      ],
      sources: [
        { t: "Sejarah Melayu (Malay Annals): the Sang Nila Utama legend", u: "https://en.wikipedia.org/wiki/Malay_Annals" },
        W("Sang Nila Utama"), W("Temasek"), W("Wang Dayuan"), W("Fort Canning Hill")
      ]
    },

    {
      id: "raffles", n: 2, years: "1819",
      title: { en: "Raffles and the trading port", zh: "莱佛士与贸易港" },
      lines: [
        { bg: "orang-laut", mood: "thinking",
          en: "After Temasek faded, the island stayed quiet for a long time. Fishermen and sea people called the **Orang Laut** lived here.",
          zh: "淡马锡衰落之后，小岛安静了很久，住着渔民和\"海上人\"**奥朗劳特**（Orang Laut）。" },
        { bg: "arrival", mood: "surprised",
          en: "In **January 1819**, a British man named **Stamford Raffles** arrived. He worked for the East India Company.",
          zh: "**1819 年 1 月**，一位叫**史丹福·莱佛士**的英国人来到这里，他为东印度公司工作。" },
        { bg: "arrival", mood: "thinking",
          en: "On **6 February 1819**, he signed a treaty with the local Malay rulers, Sultan Hussein and the Temenggong, to set up a trading post.",
          zh: "**1819 年 2 月 6 日**，他和本地马来统治者（苏丹胡先和天猛公）签约，在这里开设贸易站。" },
        { bg: "port", mood: "happy",
          en: "Singapore became a **free port**: ships didn't pay tax to trade here. So ships came from China, India, Arabia and Europe!",
          zh: "新加坡成了**自由港**，船只在这里做生意不用交税。中国、印度、阿拉伯、欧洲的船都来了！" },
        { bg: "port", mood: "proud",
          en: "The Singapore River was full of boats. Coolies carried sacks from the ships to the warehouses all day long.",
          zh: "新加坡河上挤满了船，苦力们整天把一袋袋货物从船上扛进货仓。" },
        { bg: "landing", mood: "thinking",
          en: "Today you can stand where Raffles landed. There's a white statue of him by the river.",
          zh: "今天你可以站在莱佛士登陆的地方，河边有一座他的白色雕像。" }
      ],
      spots: ["clarke-quay"],
      quiz: [
        { q: { en: "In what year did Raffles arrive?", zh: "莱佛士是哪一年来的？" },
          a: [ { en: "1965", zh: "1965 年" }, { en: "1819", zh: "1819 年" }, { en: "1942", zh: "1942 年" } ], ok: 1 },
        { q: { en: "What is a \"free port\"?", zh: "什么是\"自由港\"？" },
          a: [ { en: "Ships don't pay tax to trade", zh: "船只做生意不用交税" }, { en: "Free food for sailors", zh: "水手吃饭免费" }, { en: "Anyone can live there", zh: "谁都可以住在那里" } ], ok: 0 },
        { q: { en: "Who lived on the island before 1819?", zh: "1819 年以前，岛上住着谁？" },
          a: [ { en: "Nobody", zh: "没有人" }, { en: "Only lions", zh: "只有狮子" }, { en: "Malays, the Orang Laut and Chinese planters", zh: "马来人、奥朗劳特人和华人种植者" } ], ok: 2 }
      ],
      sources: [ W("Founding of modern Singapore"), W("Treaty of Singapore"), W("Orang Laut"), W("Stamford Raffles") ]
    },

    {
      id: "people", n: 3, years: "1820s–",
      title: { en: "People from everywhere", zh: "来自四面八方的人" },
      lines: [
        { bg: "chinatown-old", mood: "happy",
          en: "Ships brought people! Chinese, Malays, Indians, Arabs, Europeans and more came to work and trade.",
          zh: "船带来了人！华人、马来人、印度人、阿拉伯人、欧洲人……都来这里打工、做生意。" },
        { bg: "chinatown-old", mood: "thinking",
          en: "The 1822 town plan gave each community its own area. That's why we still have Chinatown, Kampong Glam and Little India!",
          zh: "1822 年的城市规划给每个族群划了区域，所以今天还有牛车水、甘榜格南和小印度！" },
        { bg: "chinatown-old", mood: "laughing",
          en: "Chinatown's Chinese name is **牛车水**, \"bullock-cart water\", because bullock carts brought water to the houses!",
          zh: "牛车水这个名字，是因为当年用牛车运水给家家户户！" },
        { bg: "kampong-glam", mood: "proud",
          en: "Kampong Glam is home to the golden-domed **Sultan Mosque**. \"Glam\" comes from the *gelam* tree that grew here.",
          zh: "甘榜格南有金色圆顶的**苏丹回教堂**。\"Glam\"来自这里生长的格兰树（gelam）。" },
        { bg: "little-india", mood: "happy",
          en: "Little India smells of jasmine and spices. It grew around Serangoon Road, where cattle were once traded.",
          zh: "小印度飘着茉莉花和香料的味道，它沿着实龙岗路发展起来，那里以前做牛只买卖。" },
        { bg: "southbridge", mood: "proud",
          en: "On South Bridge Road, a Hindu temple, a mosque and a Buddhist temple stand on the same street. Neighbours!",
          zh: "在桥南路上，兴都庙、清真寺和佛寺在同一条街上，就像邻居！" }
      ],
      spots: ["chinatown", "kampong-glam", "little-india"],
      quiz: [
        { q: { en: "Why is Chinatown called 牛车水?", zh: "牛车水为什么叫牛车水？" },
          a: [ { en: "There was a cow river", zh: "那里有一条牛河" }, { en: "Bullock carts brought water", zh: "当年用牛车运水" }, { en: "Cows drank there", zh: "牛在那里喝水" } ], ok: 1 },
        { q: { en: "What gives Kampong Glam its name?", zh: "甘榜格南的名字来自什么？" },
          a: [ { en: "The gelam tree", zh: "格兰树" }, { en: "A king named Glam", zh: "一位叫 Glam 的国王" }, { en: "A glamorous market", zh: "一个很漂亮的市场" } ], ok: 0 },
        { q: { en: "Which road did Little India grow around?", zh: "小印度是沿着哪条路发展起来的？" },
          a: [ { en: "Orchard Road", zh: "乌节路" }, { en: "Changi Road", zh: "樟宜路" }, { en: "Serangoon Road", zh: "实龙岗路" } ], ok: 2 }
      ],
      sources: [ W("Jackson Plan"), W("Chinatown, Singapore"), W("Kampong Glam"), W("Sultan Mosque, Singapore"), W("Little India, Singapore"), W("South Bridge Road") ]
    },

    {
      id: "war", n: 4, years: "1942–1945",
      title: { en: "War and the fall of Singapore", zh: "战争与沦陷" },
      lines: [
        { bg: "war-sky", mood: "sad",
          en: "This chapter is a sad one. Let's walk through it together, okay?",
          zh: "这一章有点难过。我们一起慢慢看，好吗？" },
        { bg: "war-sky", mood: "thinking",
          en: "In **1942**, during World War II, the Japanese army came down through Malaya and crossed to Singapore.",
          zh: "**1942 年**，第二次世界大战期间，日军从马来亚一路南下，渡海攻打新加坡。" },
        { bg: "war-sky", mood: "sad",
          en: "On **15 February 1942**, the British surrendered. It was the first day of Chinese New Year.",
          zh: "**1942 年 2 月 15 日**，英军投降了，那天正是农历新年初一。" },
        { bg: "battlebox", mood: "thinking",
          en: "The British commanders made their plans in an underground bunker at Fort Canning called the **Battlebox**. You can visit it today.",
          zh: "英军指挥官在福康宁地下的**战时地下指挥所**（Battlebox）里作战，今天还能参观。" },
        { bg: "syonan", mood: "sad",
          en: "For three and a half years, Singapore was renamed **Syonan-to**. Food was scarce, and people ate tapioca and sweet potatoes.",
          zh: "接下来三年半，新加坡被改名为**昭南岛**。粮食很少，大家靠木薯和番薯过日子。" },
        { bg: "memorial", mood: "sad",
          en: "In the **Sook Ching**, many Chinese men were taken away and killed. Families never forgot them.",
          zh: "在\"**肃清**\"中，许多华人男子被带走杀害，他们的家人永远记得。" },
        { bg: "memorial", mood: "proud",
          en: "In **September 1945**, the war ended. Every 15 February, Singapore remembers, and promises to protect itself.",
          zh: "**1945 年 9 月**，战争结束。每年 2 月 15 日，新加坡都会纪念这一天，也提醒自己要守护家园。" }
      ],
      spots: ["fort-canning"],
      quiz: [
        { q: { en: "On which day did Singapore fall?", zh: "新加坡是哪一天沦陷的？" },
          a: [ { en: "9 August 1965", zh: "1965 年 8 月 9 日" }, { en: "15 February 1942", zh: "1942 年 2 月 15 日" }, { en: "1 January 1900", zh: "1900 年 1 月 1 日" } ], ok: 1 },
        { q: { en: "What was Singapore called during the occupation?", zh: "日据时期新加坡被叫做什么？" },
          a: [ { en: "Syonan-to", zh: "昭南岛" }, { en: "Temasek", zh: "淡马锡" }, { en: "Singapura", zh: "新加坡拉" } ], ok: 0 },
        { q: { en: "What is the Battlebox?", zh: "Battlebox 是什么？" },
          a: [ { en: "A toy shop", zh: "一家玩具店" }, { en: "A boxing ring", zh: "一个拳击场" }, { en: "An underground command bunker", zh: "一个地下指挥所" } ], ok: 2 }
      ],
      sources: [ W("Fall of Singapore"), W("Japanese occupation of Singapore"), W("Sook Ching"), W("Battlebox"), W("Civilian War Memorial"), W("Total Defence") ]
    },

    {
      id: "independence", n: 5, years: "1963–1965",
      title: { en: "Merger, separation and independence", zh: "合并、分家与独立" },
      lines: [
        { bg: "padang", mood: "thinking",
          en: "After the war, people wanted to run their own country. In **1959**, Singapore got self-government, and **Lee Kuan Yew** became Prime Minister.",
          zh: "战后，大家想自己当家作主。**1959 年**新加坡自治，**李光耀**成为总理。" },
        { bg: "padang", mood: "happy",
          en: "In **1963**, Singapore joined **Malaysia**. Many hoped it would be a big, strong family.",
          zh: "**1963 年**，新加坡加入**马来西亚**，很多人希望大家庭会更强大。" },
        { bg: "tv1965", mood: "sad",
          en: "But there were deep disagreements, and in 1964 there were riots between communities.",
          zh: "可是双方分歧很大，1964 年还发生了种族骚乱。" },
        { bg: "tv1965", mood: "sad",
          en: "On **9 August 1965**, Singapore separated from Malaysia. Lee Kuan Yew cried on TV. He called it \"a moment of anguish\".",
          zh: "**1965 年 8 月 9 日**，新加坡脱离马来西亚。李光耀在电视上流下了眼泪，说这是\"痛苦的时刻\"。" },
        { bg: "small-island", mood: "thinking",
          en: "A tiny island with no water, no oil and few resources. Could it survive?",
          zh: "一个没有水源、没有石油、资源很少的小岛，活得下去吗？" },
        { bg: "ndp", mood: "proud",
          en: "Singapore decided: we will try! 9 August became **National Day**, with a big parade every year.",
          zh: "新加坡决定：我们试试看！8 月 9 日成了**国庆日**，每年都有盛大的游行。" }
      ],
      spots: ["national-gallery"],
      quiz: [
        { q: { en: "When did Singapore become independent?", zh: "新加坡是什么时候独立的？" },
          a: [ { en: "9 August 1965", zh: "1965 年 8 月 9 日" }, { en: "15 February 1942", zh: "1942 年 2 月 15 日" }, { en: "6 February 1819", zh: "1819 年 2 月 6 日" } ], ok: 0 },
        { q: { en: "Which country did Singapore join in 1963?", zh: "1963 年新加坡加入了哪个国家？" },
          a: [ { en: "Indonesia", zh: "印度尼西亚" }, { en: "China", zh: "中国" }, { en: "Malaysia", zh: "马来西亚" } ], ok: 2 },
        { q: { en: "What happens every 9 August?", zh: "每年 8 月 9 日有什么活动？" },
          a: [ { en: "Chinese New Year", zh: "农历新年" }, { en: "The National Day Parade", zh: "国庆庆典游行" }, { en: "The F1 race", zh: "F1 赛车" } ], ok: 1 }
      ],
      sources: [ W("Singapore in Malaysia"), W("1964 race riots in Singapore"), W("Proclamation of Singapore"), W("National Day Parade"), W("Lee Kuan Yew") ]
    },

    {
      id: "nation", n: 6, years: "1960s–",
      title: { en: "Building a nation", zh: "建设国家" },
      lines: [
        { bg: "fire1961", mood: "sad",
          en: "In 1961, a huge fire at **Bukit Ho Swee** left about 16,000 people without homes.",
          zh: "1961 年，**河水山**发生大火，约 16,000 人一夜之间无家可归。" },
        { bg: "hdb", mood: "proud",
          en: "The new **Housing & Development Board (HDB)** built flats super fast. Today about 8 in 10 Singaporeans live in HDB flats!",
          zh: "新成立的**建屋发展局（HDB）**飞快地盖起组屋。今天大约十个新加坡人里有八个住在组屋！" },
        { bg: "garden-city", mood: "happy",
          en: "Lee Kuan Yew planted a tree in 1963, and in **1967** he said Singapore should be a **Garden City**. Millions of trees followed!",
          zh: "李光耀在 1963 年种下一棵树，**1967 年**又提出要把新加坡变成**花园城市**，之后种了数以百万计的树！" },
        { bg: "river-clean", mood: "surprised",
          en: "The Singapore River was dirty and smelly. From 1977, a 10-year clean-up made it fresh again. Now fish live there!",
          zh: "新加坡河曾经又脏又臭。从 1977 年起花了十年清理，现在河里又有鱼了！" },
        { bg: "water", mood: "thinking",
          en: "No big rivers and not much rain storage? Singapore collects rain, recycles water into **NEWater**, and turns seawater into drinking water.",
          zh: "没有大河、蓄水不够？新加坡就收集雨水，把用过的水净化成**新生水**，还把海水变成饮用水。" },
        { bg: "changi", mood: "proud",
          en: "**Changi Airport** opened in **1981**, and now it's one of the world's best airports.",
          zh: "**樟宜机场**在 **1981 年**启用，现在是世界上最好的机场之一。" }
      ],
      spots: ["botanic-gardens", "jewel-changi"],
      quiz: [
        { q: { en: "What does HDB build?", zh: "建屋发展局（HDB）建什么？" },
          a: [ { en: "Public flats", zh: "组屋" }, { en: "Airports", zh: "机场" }, { en: "Ships", zh: "轮船" } ], ok: 0 },
        { q: { en: "What did Lee Kuan Yew want Singapore to become in 1967?", zh: "1967 年李光耀希望新加坡成为什么？" },
          a: [ { en: "A Desert City", zh: "沙漠城市" }, { en: "A Garden City", zh: "花园城市" }, { en: "A Snow City", zh: "冰雪城市" } ], ok: 1 },
        { q: { en: "What is NEWater?", zh: "新生水是什么？" },
          a: [ { en: "A new drink", zh: "一种新饮料" }, { en: "Sea salt", zh: "海盐" }, { en: "Recycled, cleaned water", zh: "净化再生的水" } ], ok: 2 }
      ],
      sources: [ W("Bukit Ho Swee fire"), W("Housing and Development Board"), W("Garden City (Singapore)"), W("Singapore River"), W("NEWater"), W("Singapore Changi Airport") ]
    },

    {
      id: "today", n: 7, years: { en: "Today", zh: "今天" },
      title: { en: "Singapore today", zh: "今天的新加坡" },
      lines: [
        { bg: "reclaim", mood: "surprised",
          en: "Guess what? Much of Marina Bay used to be sea! Singapore has grown by about a quarter by **reclaiming land**.",
          zh: "你知道吗？滨海湾很多地方以前是大海！新加坡靠**填海造地**，面积大了约四分之一。" },
        { bg: "merlion", mood: "laughing",
          en: "Meet the **Merlion**, half lion, half fish! It was a tourism logo first, designed in **1964**.",
          zh: "来认识**鱼尾狮**，一半狮子一半鱼！它最早是 **1964 年**设计的旅游局标志。" },
        { bg: "merlion", mood: "proud",
          en: "The fish tail stands for the old fishing village, and the lion head for \"Singapura\". The statue was unveiled in **1972**.",
          zh: "鱼身代表古老的渔村，狮头代表\"狮城\"。雕像在 **1972 年**揭幕。" },
        { bg: "supertrees", mood: "happy",
          en: "**Gardens by the Bay** opened in **2012**. The Supertrees are vertical gardens covered in plants, and some collect solar power!",
          zh: "**滨海湾花园**在 **2012 年**开放。擎天树是种满植物的垂直花园，有的还能收集太阳能！" },
        { bg: "jewel", mood: "surprised",
          en: "At **Jewel Changi**, the **Rain Vortex** is the world's tallest indoor waterfall, about 40 metres high!",
          zh: "**星耀樟宜**的**雨漩涡**是世界上最高的室内瀑布，大约 40 米！" },
        { bg: "hawker", mood: "laughing",
          en: "And the food! In **2020**, Singapore's **hawker culture** was added to UNESCO's list of cultural heritage. Chicken rice, laksa, roti prata… I'm hungry!",
          zh: "还有美食！**2020 年**，新加坡**小贩文化**被列入联合国教科文组织非物质文化遗产名录。鸡饭、叻沙、印度煎饼……我饿了！" },
        { bg: "supertrees", mood: "proud",
          en: "From a sea town to the Lion City. Thanks for travelling with me! Where shall we go next?",
          zh: "从海城到狮城，谢谢你陪我一起走！下一站，去哪里呢？" }
      ],
      spots: ["merlion-park", "marina-bay-sands", "gardens-by-the-bay", "jewel-changi"],
      quiz: [
        { q: { en: "What were the Merlion's lion head and fish tail chosen to stand for?", zh: "鱼尾狮的狮头和鱼身代表什么？" },
          a: [ { en: "A king and a queen", zh: "国王和王后" }, { en: "\"Singapura\" and the old fishing village", zh: "\"狮城\"和古老的渔村" }, { en: "Land and sky", zh: "陆地和天空" } ], ok: 1 },
        { q: { en: "How did Singapore get more land?", zh: "新加坡是怎么得到更多土地的？" },
          a: [ { en: "By reclaiming it from the sea", zh: "填海造地" }, { en: "By buying it", zh: "买来的" }, { en: "By building on clouds", zh: "盖在云上" } ], ok: 0 },
        { q: { en: "What did UNESCO list in 2020?", zh: "2020 年联合国教科文组织把什么列入了名录？" },
          a: [ { en: "The Merlion", zh: "鱼尾狮" }, { en: "Orchard Road", zh: "乌节路" }, { en: "Hawker culture", zh: "小贩文化" } ], ok: 2 }
      ],
      sources: [ W("Land reclamation in Singapore"), W("Merlion"), W("Gardens by the Bay"), W("Jewel Changi Airport"),
        { t: "UNESCO: Hawker culture in Singapore (2020)", u: "https://ich.unesco.org/en/RL/hawker-culture-in-singapore-community-dining-and-culinary-practices-in-a-multicultural-urban-context-01568" } ]
    }
  ],

  // Culture corner: short cards, opened from the chapter menu.
  culture: {
    bg: "hawker",
    title: { en: "Culture corner", zh: "文化小角落" },
    cards: [
      { mood: "proud", icon: "🗣️",
        t: { en: "Four languages", zh: "四种语言" },
        en: "English, Malay, Mandarin and Tamil are all official languages. The national anthem is sung in Malay!",
        zh: "英语、马来语、华语、淡米尔语都是官方语言，国歌用马来语唱！" },
      { mood: "laughing", icon: "😜",
        t: { en: "Singlish", zh: "新式英语" },
        en: "\"Can lah!\" \"Shiok!\" Singlish mixes English with Malay, Hokkien and more.",
        zh: "\"Can lah！\"\"Shiok！\"新式英语混合了英语、马来语、福建话等。" },
      { mood: "happy", icon: "🎉",
        t: { en: "Festivals", zh: "节日" },
        en: "Chinese New Year, Hari Raya, Deepavali and Christmas are all public holidays.",
        zh: "农历新年、开斋节、屠妖节、圣诞节都是公共假期。" },
      { mood: "surprised", icon: "🧻",
        t: { en: "Chope!", zh: "霸位！" },
        en: "Leaving a tissue packet on a table at a hawker centre means \"this seat is taken\"!",
        zh: "在小贩中心桌上放一包纸巾，意思是\"这里有人坐了\"！" }
    ]
  }
};
