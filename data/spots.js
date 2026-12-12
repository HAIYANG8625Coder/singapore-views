// Singapore spots. Intros and tips are our own words.
// wiki: English Wikipedia page used to find a free-licence photo. "none" = the script skips it: either there is no free
//   photo (the card shows a placeholder) or the photo was added by hand from Openverse (see data/photos.js, "via").
// photoFile: optional Wikimedia Commons file to use instead of the page's main image.
// trail: hiking spots only. km = usual walk, diff = easy | moderate | hard, start = how to get there.
// free: "yes" | "partly" (free to enter, some parts paid) | "no"
window.SPOTS = [
  {
    id: "gardens-by-the-bay", wiki: "Gardens_by_the_Bay", cat: "nature", area: "Marina Bay",
    lat: 1.2816, lng: 103.8636, free: "partly", hours: 3,
    name: { zh: "滨海湾花园", en: "Gardens by the Bay" },
    intro: {
      zh: "巨型“擎天大树”和两座冷室温室（花穹、云雾林）组成的未来感花园，是新加坡最出片的地方之一。",
      en: "A futuristic garden of giant Supertrees and two cooled conservatories, the Flower Dome and Cloud Forest."
    },
    tips: {
      zh: "户外花园免费；每晚 7:45 和 8:45 有免费灯光秀 Garden Rhapsody，躺在擎天树下看最舒服。",
      en: "The outdoor gardens are free. Catch the free Garden Rhapsody light show at 7:45 pm or 8:45 pm."
    }
  },
  {
    id: "marina-bay-sands", wiki: "Marina_Bay_Sands", cat: "landmark", area: "Marina Bay",
    lat: 1.2834, lng: 103.8607, free: "partly", hours: 2,
    name: { zh: "滨海湾金沙", en: "Marina Bay Sands" },
    intro: {
      zh: "三栋大楼顶着一艘“空中船”，新加坡天际线的代表。楼下是购物中心和艺术科学博物馆。",
      en: "Three towers topped by a sky-high 'ship', the icon of the skyline, with a mall and the ArtScience Museum below."
    },
    tips: {
      zh: "晚上可以在金沙前的活动广场看免费的 Spectra 灯光水舞秀。",
      en: "Watch the free Spectra light and water show on the Event Plaza in the evening."
    }
  },
  {
    id: "merlion-park", wiki: "Merlion_Park", cat: "landmark", area: "Marina Bay",
    lat: 1.2868, lng: 103.8545, free: "yes", hours: 1,
    name: { zh: "鱼尾狮公园", en: "Merlion Park" },
    intro: {
      zh: "狮头鱼身的鱼尾狮是新加坡的象征，正对滨海湾，可以同时拍到金沙和城市天际线。",
      en: "Home of the half-lion, half-fish Merlion, facing Marina Bay with Marina Bay Sands behind it."
    },
    tips: {
      zh: "清晨人少光线柔和；傍晚可以顺路沿滨海湾步行到金沙。",
      en: "Go early for soft light and few people, or at dusk and walk round the bay to Marina Bay Sands."
    }
  },
  {
    id: "singapore-flyer", wiki: "Singapore_Flyer", cat: "landmark", area: "Marina Bay",
    lat: 1.2893, lng: 103.8631, free: "no", hours: 1,
    name: { zh: "新加坡摩天观景轮", en: "Singapore Flyer" },
    intro: {
      zh: "亚洲最大的观景摩天轮之一，转一圈约 30 分钟，能看到滨海湾和远处的海峡。",
      en: "One of Asia's largest observation wheels. A ride takes about 30 minutes and looks over the bay and the strait."
    },
    tips: {
      zh: "日落前后上去，可以一次看到白天和夜景。",
      en: "Ride around sunset to see the city in daylight and lit up at night."
    }
  },
  {
    id: "sentosa", wiki: "Sentosa", cat: "family", area: "Sentosa",
    lat: 1.2494, lng: 103.8303, free: "partly", hours: 6,
    name: { zh: "圣淘沙", en: "Sentosa" },
    intro: {
      zh: "度假岛，有沙滩、缆车、海洋馆和各种乐园，适合安排一整天。",
      en: "A resort island with beaches, a cable car, an aquarium and theme parks. Plan a full day."
    },
    tips: {
      zh: "从 VivoCity 坐 Sentosa Express 单轨上岛；西乐索、巴拉湾海滩比较安静。",
      en: "Take the Sentosa Express from VivoCity. Siloso and Palawan beaches are the quieter ones."
    }
  },
  {
    id: "universal-studios", wiki: "Universal_Studios_Singapore", cat: "family", area: "Sentosa",
    lat: 1.2540, lng: 103.8238, free: "no", hours: 8,
    name: { zh: "新加坡环球影城", en: "Universal Studios Singapore" },
    intro: {
      zh: "东南亚第一座环球影城，分好几个主题区，过山车和水上项目都有。",
      en: "South-east Asia's first Universal Studios park, with several themed zones, roller coasters and water rides."
    },
    tips: {
      zh: "提前网上买票；开园就去最热门的项目，下午容易排长队。",
      en: "Book tickets online and head to the most popular rides at opening time, before the queues build."
    }
  },
  {
    id: "botanic-gardens", wiki: "Singapore_Botanic_Gardens", cat: "nature", area: "Tanglin",
    lat: 1.3138, lng: 103.8159, free: "partly", hours: 3,
    name: { zh: "新加坡植物园", en: "Singapore Botanic Gardens" },
    intro: {
      zh: "新加坡第一个联合国教科文组织世界遗产，160 多年历史，草坪、湖泊和雨林都很适合散步。",
      en: "Singapore's first UNESCO World Heritage Site, over 160 years old, with lawns, lakes and a patch of rainforest."
    },
    tips: {
      zh: "园区免费，国家胡姬花园（兰花园）收费但很值得。早上去比较凉快。",
      en: "Entry is free. The National Orchid Garden charges a fee and is worth it. Go in the cool of the morning."
    }
  },
  {
    id: "macritchie", wiki: "MacRitchie_Reservoir", cat: "hiking", area: "Central",
    photoFile: "File:Treetop Walk in MacRitchie Nature Trail, Singapore.jpg",
    lat: 1.3448, lng: 103.8232, free: "yes", hours: 4,
    trail: { km: 10, diff: "moderate", start: { zh: "Caldecott 地铁站或 Venus Drive 入口", en: "Caldecott MRT or the Venus Drive entrance" } },
    name: { zh: "麦里芝蓄水池 · 树顶吊桥", en: "MacRitchie & TreeTop Walk" },
    intro: {
      zh: "城市中心的热带雨林步道，土路和木栈道交替，最高点是离地 25 米的树顶吊桥 TreeTop Walk，常能看到猴子和巨蜥。",
      en: "Rainforest trails in the middle of the island, on dirt paths and boardwalks, up to the TreeTop Walk bridge 25 m above the forest floor."
    },
    tips: {
      zh: "全程约 10 公里，带够水；树顶吊桥是单向通行，周一（公共假期除外）不开放。不要给猴子喂食，也别把食物拿在手上。",
      en: "The loop is about 10 km, so bring water. The TreeTop Walk is one-way and closed on Mondays except public holidays. Don't feed the monkeys."
    }
  },
  {
    id: "henderson-waves", wiki: "Henderson_Waves", cat: "hiking", area: "Southern Ridges",
    lat: 1.2760, lng: 103.8155, free: "yes", hours: 4,
    trail: { km: 10, diff: "easy", start: { zh: "HarbourFront 地铁站（花柏山）→ Kent Ridge 地铁站", en: "HarbourFront MRT (Mount Faber) to Kent Ridge MRT" } },
    name: { zh: "南部山脊 · 亨德森波浪桥", en: "Southern Ridges & Henderson Waves" },
    intro: {
      zh: "把花柏山、直落布兰雅山、园艺公园和肯特岗公园连成一线的空中步道，亮点是新加坡最高的步行桥亨德森波浪桥，可以俯瞰树林和港口。",
      en: "A 10 km ridge walk linking Mount Faber, Telok Blangah Hill, HortPark and Kent Ridge Park, crossing Henderson Waves, Singapore's highest footbridge."
    },
    tips: {
      zh: "大部分是铺好的路和高架步道，适合新手。下午出发，走到亨德森波浪桥刚好看日落，晚上 7 点后桥上亮灯。",
      en: "Mostly paved paths and elevated walkways, good for beginners. Start in the afternoon to reach Henderson Waves at sunset; it lights up after 7 pm."
    }
  },
  {
    id: "bukit-timah", wiki: "Bukit_Timah_Nature_Reserve", cat: "hiking", area: "Bukit Timah",
    lat: 1.3545, lng: 103.7764, free: "yes", hours: 2,
    trail: { km: 3, diff: "moderate", start: { zh: "Beauty World 地铁站，步行到 Hindhede Drive 游客中心", en: "Beauty World MRT, then walk to the Hindhede Drive visitor centre" } },
    name: { zh: "武吉知马自然保护区", en: "Bukit Timah Nature Reserve" },
    intro: {
      zh: "新加坡最高的山（约 164 米），保留着原始热带雨林，是东盟遗产公园。登顶的主路是铺好的陡坡，往返大约一个半小时。",
      en: "Singapore's highest hill (about 164 m), covered in primary rainforest and an ASEAN Heritage Park. The paved summit path is short but steep."
    },
    tips: {
      zh: "坡很陡，穿防滑的鞋；想走得更野可以从山顶接其他土路步道。猴子很多，零食收好。",
      en: "The slope is steep, so wear shoes with grip. Add a dirt-trail loop from the summit for a longer hike. Keep snacks out of sight of the monkeys."
    }
  },
  {
    id: "sungei-buloh", wiki: "Sungei_Buloh_Wetland_Reserve", cat: "hiking", area: "Kranji",
    photoFile: "File:Sungei Buloh Wetland Reserve sunset, Singapore - 49630331732.jpg",
    lat: 1.4467, lng: 103.7300, free: "yes", hours: 3,
    trail: { km: 4, diff: "easy", start: { zh: "Kranji 地铁站转巴士到湿地保护区", en: "Kranji MRT, then a bus to the reserve" } },
    name: { zh: "双溪布洛湿地保护区", en: "Sungei Buloh Wetland Reserve" },
    intro: {
      zh: "红树林里的木栈道，能看到巨蜥、弹涂鱼、水獭，运气好还能看到河口鳄。也是候鸟南迁的中转站。",
      en: "Boardwalks through the mangroves, with monitor lizards, mudskippers, otters and sometimes saltwater crocodiles. A stop for migratory birds."
    },
    tips: {
      zh: "9 月到次年 3 月是看候鸟的季节；退潮时泥滩上动物最多。鳄鱼是野生的，别靠近水边。",
      en: "September to March is migratory bird season, and low tide shows the most wildlife. The crocodiles are wild, so stay away from the water's edge."
    }
  },
  {
    id: "labrador", wiki: "Labrador_Nature_Reserve", cat: "hiking", area: "Pasir Panjang",
    lat: 1.2660, lng: 103.8020, free: "yes", hours: 2,
    trail: { km: 3, diff: "easy", start: { zh: "Labrador Park 地铁站", en: "Labrador Park MRT" } },
    name: { zh: "拉柏多自然保护区", en: "Labrador Nature Reserve" },
    intro: {
      zh: "海边的小树林，藏着二战时期的炮台和地堡，旁边的 Berlayer Creek 红树林栈道可以一起走。",
      en: "A seaside patch of forest hiding World War II gun posts and bunkers, next to the Berlayer Creek mangrove boardwalk."
    },
    tips: {
      zh: "可以和南部山脊连起来走：从 Labrador 经 Alexandra 连道接到园艺公园。",
      en: "Link it to the Southern Ridges by walking via the Alexandra connector to HortPark."
    }
  },
  {
    id: "coney-island", wiki: "Coney_Island,_Singapore", cat: "hiking", area: "Punggol",
    lat: 1.4100, lng: 103.9210, free: "yes", hours: 2,
    trail: { km: 2.5, diff: "easy", start: { zh: "Punggol 地铁站转巴士到 Punggol Point，从西入口进", en: "Punggol MRT, bus to Punggol Point, enter by the west bridge" } },
    name: { zh: "科尼岛", en: "Coney Island" },
    intro: {
      zh: "一条平坦的林间土路贯穿全岛，两边是木麻黄林和小沙滩，很有野趣，适合散步和骑车。",
      en: "A flat dirt trail runs the length of the island through casuarina woods to small beaches. Good for walking or cycling."
    },
    tips: {
      zh: "岛上没有路灯和电，天黑前离开；从一头走到另一头再从另一座桥出去，不用走回头路。",
      en: "There are no lights or power on the island, so leave before dark. Walk end to end and exit by the other bridge."
    }
  },
  {
    id: "rail-corridor", wiki: "Rail_Corridor", cat: "hiking", area: "Bukit Timah",
    photoFile: "File:Rail Corridor - Bukit Timah Truss Bridge 08-08-2025(1).jpg",
    lat: 1.3409, lng: 103.7769, free: "yes", hours: 2,
    trail: { km: 4, diff: "easy", start: { zh: "Hillview 或 Beauty World 地铁站", en: "Hillview or Beauty World MRT" } },
    name: { zh: "铁道走廊", en: "Rail Corridor" },
    intro: {
      zh: "旧马来亚铁路改成的绿色走廊，全长 24 公里。最受欢迎的一段在武吉知马老火车站和铁桥附近，平坦好走。",
      en: "The old Malayan railway line, now a 24 km green corridor. The best-loved stretch passes the old Bukit Timah station and its steel truss bridge."
    },
    tips: {
      zh: "雨后土路会很泥，穿旧鞋；可以只走火车站到铁桥这一段，来回大约 4 公里。",
      en: "The dirt sections get muddy after rain, so wear old shoes. The station-to-bridge stretch is about 4 km there and back."
    }
  },
  {
    id: "little-guilin", wiki: "Bukit_Batok_Town_Park", cat: "hiking", area: "Bukit Batok",
    lat: 1.3489, lng: 103.7633, free: "yes", hours: 1,
    trail: { km: 1.5, diff: "easy", start: { zh: "Bukit Gombak 地铁站", en: "Bukit Gombak MRT" } },
    name: { zh: "小桂林（武吉巴督公园）", en: "Little Guilin (Bukit Batok Town Park)" },
    intro: {
      zh: "废弃花岗岩采石场变成的湖，石壁倒映在水里，很像桂林山水。环湖一圈很短，适合顺路拍照。",
      en: "A flooded granite quarry whose rock walls reflect in the lake, said to look like Guilin in China. A short, easy loop."
    },
    tips: {
      zh: "傍晚光线最好；可以接着去旁边的武吉巴督自然公园多走一段。",
      en: "Best in the late-afternoon light. Continue into the neighbouring Bukit Batok Nature Park for a longer walk."
    }
  },
  {
    id: "pulau-ubin", wiki: "Pulau_Ubin", cat: "nature", area: "North-East",
    photoFile: "File:Pulau Ubin kampong house.jpg",
    lat: 1.4044, lng: 103.9625, free: "yes", hours: 5,
    name: { zh: "乌敏岛", en: "Pulau Ubin" },
    intro: {
      zh: "保留了 1960 年代甘榜（村庄）风貌的小岛，租辆自行车骑到仄爪哇湿地看红树林。",
      en: "A small island that still looks like 1960s kampong Singapore. Rent a bike and ride to the Chek Jawa wetlands."
    },
    tips: {
      zh: "从樟宜村码头坐小船（bumboat）约 10 分钟，船费付现金比较稳妥。",
      en: "Bumboats leave from Changi Point Ferry Terminal and take about 10 minutes. Bring cash for the fare."
    }
  },
  {
    id: "chinatown", wiki: "Chinatown,_Singapore", cat: "culture", area: "Outram",
    lat: 1.2836, lng: 103.8443, free: "yes", hours: 3,
    name: { zh: "牛车水", en: "Chinatown" },
    intro: {
      zh: "新加坡的唐人街，有佛牙寺、马里安曼兴都庙和老店屋，小贩中心的美食很多。",
      en: "Singapore's Chinatown, with the Buddha Tooth Relic Temple, Sri Mariamman Temple, old shophouses and hawker food."
    },
    tips: {
      zh: "麦士威熟食中心和牛车水大厦熟食中心都值得一吃。",
      en: "Eat at Maxwell Food Centre or the Chinatown Complex hawker centre."
    }
  },
  {
    id: "little-india", wiki: "Little_India,_Singapore", cat: "culture", area: "Rochor",
    lat: 1.3066, lng: 103.8518, free: "yes", hours: 2,
    name: { zh: "小印度", en: "Little India" },
    intro: {
      zh: "色彩鲜艳的印度街区，香料、花环、彩色房子和寺庙，屠妈妈之家（陈东龄故居）是网红拍照点。",
      en: "A colourful Indian quarter of spices, flower garlands and temples. The bright Tan Teng Niah house is a photo favourite."
    },
    tips: {
      zh: "竹脚中心可以吃到地道的印度菜；屠灯节前后最热闹。",
      en: "Try Indian food at Tekka Centre. The area is at its liveliest around Deepavali."
    }
  },
  {
    id: "kampong-glam", wiki: "Kampong_Glam", cat: "culture", area: "Rochor",
    lat: 1.3022, lng: 103.8590, free: "yes", hours: 2,
    name: { zh: "甘榜格南", en: "Kampong Glam" },
    intro: {
      zh: "马来和阿拉伯文化街区，金色圆顶的苏丹回教堂旁边是满墙涂鸦的哈芝巷。",
      en: "The Malay-Arab quarter, where the golden-domed Sultan Mosque sits next to the murals of Haji Lane."
    },
    tips: {
      zh: "进入清真寺要穿过膝衣物，门口可借罩袍；周五中午礼拜时段不开放参观。",
      en: "Cover knees and shoulders to enter the mosque (robes are lent at the door). It closes to visitors for Friday prayers."
    }
  },
  {
    id: "clarke-quay", wiki: "Clarke_Quay", cat: "culture", area: "Singapore River",
    lat: 1.2906, lng: 103.8465, free: "yes", hours: 2,
    name: { zh: "克拉码头", en: "Clarke Quay" },
    intro: {
      zh: "新加坡河边的老货仓改成了餐厅和酒吧，晚上很热闹，可以坐游船看河岸夜景。",
      en: "Old riverside warehouses turned into restaurants and bars, busy at night. Take a river cruise past the lights."
    },
    tips: {
      zh: "游船可以一路开到滨海湾，晚上坐最好看。",
      en: "River cruises run all the way to Marina Bay and look best after dark."
    }
  },
  {
    id: "fort-canning", wiki: "Fort_Canning_Park", cat: "culture", area: "Museum",
    lat: 1.2950, lng: 103.8460, free: "yes", hours: 2,
    name: { zh: "福康宁公园", en: "Fort Canning Park" },
    intro: {
      zh: "市中心小山丘上的历史公园，古代马来王宫遗址，有一条很出片的“树隧道”楼梯。",
      en: "A hilltop park on the site of an old Malay palace, with the much-photographed 'tree tunnel' staircase."
    },
    tips: {
      zh: "树隧道在 Dhoby Ghaut 站附近的螺旋楼梯，从下往上拍最好看。",
      en: "The tree tunnel is the spiral stair near Dhoby Ghaut MRT. Shoot it looking up from the bottom."
    }
  },
  {
    id: "national-gallery", wiki: "National_Gallery_Singapore", cat: "culture", area: "Civic District",
    lat: 1.2903, lng: 103.8515, free: "partly", hours: 3,
    name: { zh: "新加坡国家美术馆", en: "National Gallery Singapore" },
    intro: {
      zh: "由旧最高法院和市政厅改建，收藏东南亚最多的现代艺术，屋顶可以看滨海湾。",
      en: "The former Supreme Court and City Hall, now holding the largest collection of modern South-east Asian art."
    },
    tips: {
      zh: "屋顶花园免费开放，可以看到滨海湾和政府大厦大草场。",
      en: "The rooftop garden is free and looks out over the Padang and Marina Bay."
    }
  },
  {
    id: "haw-par-villa", wiki: "Haw_Par_Villa", cat: "culture", area: "Pasir Panjang",
    lat: 1.2834, lng: 103.7820, free: "yes", hours: 2,
    name: { zh: "虎豹别墅", en: "Haw Par Villa" },
    intro: {
      zh: "虎标万金油的胡氏兄弟建造的主题公园，上千座讲中国神话的雕塑，最有名的是“十殿阎罗”。",
      en: "A park built by the Tiger Balm brothers, with over a thousand statues from Chinese myths, including the Ten Courts of Hell."
    },
    tips: {
      zh: "公园免费，地狱馆展区单独收费，有些场景小朋友可能会害怕。",
      en: "The park is free. The Hell's Museum section is paid, and some scenes may scare small children."
    }
  },
  {
    id: "singapore-zoo", wiki: "Singapore_Zoo", cat: "family", area: "Mandai",
    lat: 1.4043, lng: 103.7930, free: "no", hours: 5,
    name: { zh: "新加坡动物园", en: "Singapore Zoo" },
    intro: {
      zh: "开放式动物园，动物生活在接近自然的环境里。旁边还有夜间动物园和飞禽公园。",
      en: "An open zoo where animals live in near-natural settings, next to the Night Safari and Bird Paradise."
    },
    tips: {
      zh: "白天逛动物园，晚上接着去夜间动物园，可以买联票。",
      en: "Do the zoo by day and the Night Safari after dark. Combo tickets are available."
    }
  },
  {
    id: "jewel-changi", wiki: "Jewel_Changi_Airport", cat: "landmark", area: "Changi",
    photoFile: "File:Rain Vortex Jewel Changi Airport.jpg",
    lat: 1.3602, lng: 103.9898, free: "partly", hours: 2,
    name: { zh: "星耀樟宜", en: "Jewel Changi Airport" },
    intro: {
      zh: "机场旁的玻璃穹顶综合体，中间是 40 米高的室内瀑布“雨漩涡”，周围是森林谷。",
      en: "A glass-domed complex at the airport, built around the 40 m indoor waterfall called the Rain Vortex."
    },
    tips: {
      zh: "晚上瀑布有灯光秀；登机前留出 2 小时来逛最合适。",
      en: "The waterfall has a light show in the evening. Leave about two hours before a flight to visit."
    }
  },
  {
    id: "orchard-road", wiki: "Orchard_Road", cat: "landmark", area: "Orchard",
    lat: 1.3048, lng: 103.8318, free: "yes", hours: 3,
    name: { zh: "乌节路", en: "Orchard Road" },
    intro: {
      zh: "新加坡最有名的购物大道，两公里多的街上全是商场，圣诞节前后有整条街的灯饰。",
      en: "Singapore's main shopping street, over 2 km of malls, lit up along its whole length at Christmas."
    },
    tips: {
      zh: "商场之间大多有地下通道相连，下雨天也能逛。",
      en: "Most malls are linked by underground walkways, so it works on rainy days too."
    }
  },
  {
    id: "jacob-ballas", wiki: "none", cat: "playground", area: "Botanic Gardens",
    art: "images/jacob-ballas-art.jpg",
    lat: 1.3207, lng: 103.8176, free: "yes", hours: 3,
    name: { zh: "雅格巴拉斯儿童花园", en: "Jacob Ballas Children's Garden" },
    intro: {
      zh: "新加坡植物园里专为小朋友做的花园，有树屋、吊桥和玩水区，在玩的时候认识植物。",
      en: "A garden built for children inside the Botanic Gardens, with a treehouse, suspension bridges and a water play area."
    },
    tips: {
      zh: "只接待 14 岁及以下的孩子和陪同的大人；离 Botanic Gardens 地铁站很近。开放时间常有调整，出发前查植物园官网。",
      en: "Only for children aged 14 and under with their adults. It's close to Botanic Gardens MRT. Check the Gardens' website for opening hours before you go."
    }
  },
  {
    id: "gbtb-children", wiki: "none", cat: "playground", area: "Marina Bay",
    art: "images/gbtb-children-art.jpg",
    lat: 1.2843, lng: 103.8680, free: "yes", hours: 2,
    name: { zh: "滨海湾花园儿童乐园", en: "Children's Garden at Gardens by the Bay" },
    intro: {
      zh: "滨海湾花园里的免费儿童乐园，有玩水区和树屋步道，大人可以顺路看擎天树。",
      en: "A free children's garden at Gardens by the Bay with water play and a treehouse trail, a short walk from the Supertrees."
    },
    tips: {
      zh: "带泳衣、毛巾和替换衣服。玩水区有固定的维护日，去之前查滨海湾花园官网的开放时间。",
      en: "Bring swimwear, a towel and spare clothes. The water play area has maintenance days, so check the Gardens by the Bay website first."
    }
  },
  {
    id: "admiralty-park", wiki: "none", cat: "playground", area: "Woodlands",
    art: "images/admiralty-park-art.jpg",
    lat: 1.4464, lng: 103.7807, free: "yes", hours: 3,
    name: { zh: "海军部公园", en: "Admiralty Park" },
    intro: {
      zh: "北部的大公园，游乐场有二十多条滑梯，旁边还有红树林和河边步道。",
      en: "A big park in the north whose playground has more than twenty slides, next to mangroves and a riverside trail."
    },
    tips: {
      zh: "滑梯晒了太阳会很烫，早上或傍晚去；周末下午人多。",
      en: "The slides get hot in the sun, so go in the morning or late afternoon. Weekend afternoons are busy."
    }
  },
  {
    id: "west-coast-park", wiki: "West_Coast_Park", cat: "playground", area: "West Coast",
    art: "images/west-coast-park-art.jpg",
    photoFile: "File:Aerial panorama of West Coast Park, shot 2016.jpg",
    lat: 1.2910, lng: 103.7670, free: "yes", hours: 3,
    name: { zh: "西海岸公园", en: "West Coast Park" },
    intro: {
      zh: "海边的大公园，有一片大型冒险游乐场，攀爬网、滑索都有，适合精力旺盛的大孩子。",
      en: "A seaside park with a large adventure playground, climbing nets and a flying fox, good for older kids with energy to burn."
    },
    tips: {
      zh: "从 Clementi 地铁站转巴士或打车过去；草地很大，可以带野餐垫。",
      en: "Take a bus or taxi from Clementi MRT. The lawns are big, so bring a picnic mat."
    }
  },
  {
    id: "east-coast-park", wiki: "East_Coast_Park", cat: "playground", area: "East Coast",
    art: "images/east-coast-park-art.jpg",
    lat: 1.3040, lng: 103.9264, free: "yes", hours: 4,
    name: { zh: "东海岸公园", en: "East Coast Park" },
    intro: {
      zh: "沿海岸线的长条公园，有沙滩、好几个游乐场和骑车道，可以租自行车一路骑。",
      en: "A long beachfront park with sand, several playgrounds and cycling paths. Rent a bike and ride along the coast."
    },
    tips: {
      zh: "傍晚海风最舒服；公园里有租车点和小贩中心，玩累了可以直接吃饭。",
      en: "Evenings are the coolest time. There are bike rental kiosks and a hawker centre in the park for dinner."
    }
  },
  {
    id: "heights-park", wiki: "none", cat: "playground", area: "Toa Payoh",
    art: "images/heights-park-art.jpg",
    lat: 1.3345, lng: 103.8442, free: "yes", hours: 2,
    name: { zh: "大巴窑 Heights Park 戏水游乐场", en: "Play @ Heights Park, Toa Payoh" },
    intro: {
      zh: "组屋区里的免费戏水游乐场，有弯弯的小船水道、海盗船和喷泉；旁边还有沙池、飞索、吊桥和滑梯。",
      en: "A free neighbourhood water playground with a winding toy-boat channel, a play ship and fountains, plus a sand pit, flying fox, hanging walkway and slides next to it."
    },
    tips: {
      zh: "在 Toa Payoh Lorong 2 第 144 座组屋前面。戏水区一般早上 8 点到晚上 9 点开放，有冲洗的地方；带上泳衣、毛巾和一只小玩具船。",
      en: "It's in front of Block 144, Toa Payoh Lorong 2. The water area usually runs from 8 am to 9 pm and has showers. Bring swimwear, a towel and a small toy boat."
    }
  }
];

// path = the category's own address (…/singapore-views/playgrounds/). After a change here, run scripts/make_pages.py
window.CATEGORIES = {
  all:      { zh: "全部", en: "All" },
  landmark: { zh: "地标", en: "Landmarks", path: "landmarks" },
  nature:   { zh: "自然", en: "Nature", path: "nature" },
  culture:  { zh: "人文街区", en: "Culture", path: "culture" },
  hiking:   { zh: "徒步", en: "Hiking", path: "hiking" },
  family:   { zh: "亲子乐园", en: "Family", path: "family" },
  playground: { zh: "游乐场", en: "Playgrounds", path: "playgrounds" }
};
