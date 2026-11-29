// Singapore spots. Intros and tips are our own words.
// wiki: English Wikipedia page used to find a free-licence photo.
// photoFile: optional Wikimedia Commons file to use instead of the page's main image.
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
    id: "macritchie", wiki: "MacRitchie_Reservoir", cat: "nature", area: "Central",
    photoFile: "File:Treetop Walk in MacRitchie Nature Trail, Singapore.jpg",
    lat: 1.3448, lng: 103.8232, free: "yes", hours: 4,
    name: { zh: "麦里芝蓄水池", en: "MacRitchie Reservoir" },
    intro: {
      zh: "城市中心的热带雨林步道，可以走到树顶吊桥 TreeTop Walk，常能看到猴子和巨蜥。",
      en: "Rainforest trails in the middle of the island, leading to the TreeTop Walk suspension bridge. Look out for monkeys."
    },
    tips: {
      zh: "全程约 10 公里，带够水；不要给猴子喂食，也别把食物拿在手上。",
      en: "The loop is about 10 km, so bring water. Don't feed the monkeys or carry food in your hands."
    }
  },
  {
    id: "henderson-waves", wiki: "Henderson_Waves", cat: "nature", area: "Southern Ridges",
    lat: 1.2760, lng: 103.8155, free: "yes", hours: 2,
    name: { zh: "亨德森波浪桥", en: "Henderson Waves" },
    intro: {
      zh: "新加坡最高的步行桥，波浪形木结构，是南部山脊步道的一段，可以俯瞰树林和港口。",
      en: "Singapore's highest pedestrian bridge, a wave-shaped walkway on the Southern Ridges trail above the treetops."
    },
    tips: {
      zh: "傍晚 7 点后桥上会亮灯；可以从花柏山一路走过来。",
      en: "The bridge is lit up after 7 pm. Walk over from Mount Faber for the full trail."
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
  }
];

window.CATEGORIES = {
  all:      { zh: "全部", en: "All" },
  landmark: { zh: "地标", en: "Landmarks" },
  nature:   { zh: "自然", en: "Nature" },
  culture:  { zh: "人文街区", en: "Culture" },
  family:   { zh: "亲子乐园", en: "Family" }
};
