// Short spoken intros for each spot, in a young child's voice (our little guide, 小导游).
// Each line is about 15–20 seconds. Facts come from data/spots.js; keep them in step.
// The audio is audio/<lang>/<id>.mp3, made with a HeyGen instant voice clone (see README).
window.VOICE = {
  "gardens-by-the-bay": {
    zh: "哇，这里是滨海湾花园！你看，好多超级大的“擎天大树”，像外星人的树一样！晚上它们会亮灯、唱歌。我最喜欢躺在树下面看灯光秀，好漂亮呀！",
    en: "Wow, this is Gardens by the Bay! Look at the giant Supertrees. They look like alien trees! At night they light up and play music. I like lying under them to watch the light show. So pretty!"
  },
  "marina-bay-sands": {
    zh: "这是滨海湾金沙！三栋好高好高的大楼，上面顶着一艘大船。船怎么会在天上呢？好神奇！晚上楼下还有水和灯光的表演，是免费的哦！",
    en: "This is Marina Bay Sands! Three super tall towers with a big ship on top. How did a ship get up in the sky? So cool! At night there's a free water and light show downstairs."
  },
  "merlion-park": {
    zh: "大家好！这里是鱼尾狮公园。鱼尾狮是一半狮子、一半鱼，它的嘴巴会一直喷水哦！你可以站在旁边，假装用嘴巴接水，拍一张好玩的照片！",
    en: "Hello everyone! This is Merlion Park. The Merlion is half lion and half fish, and it sprays water all day long! Stand next to it and pretend to drink the water. It makes a really funny photo!"
  },
  "singapore-flyer": {
    zh: "这是新加坡摩天观景轮，一个超级大的摩天轮！转一圈要差不多半个小时。坐到最高的地方，可以看到大海和好多好多船。太阳下山的时候去最好看！",
    en: "This is the Singapore Flyer, a really, really big Ferris wheel! One ride takes about half an hour. From the very top you can see the sea and lots of ships. Go at sunset, it's the best!"
  },
  "sentosa": {
    zh: "我们去圣淘沙岛玩吧！这里有沙滩，可以堆沙堡，还有缆车、海洋馆和好多乐园。坐小火车就能上岛哦。玩一整天都不够！",
    en: "Let's go to Sentosa island! There are beaches for building sandcastles, cable cars, an aquarium and lots of fun parks. You can ride a little train onto the island. One whole day is not enough!"
  },
  "universal-studios": {
    zh: "这里是新加坡环球影城！有过山车，还有会把你淋湿的水上项目，好刺激！告诉你一个秘密：早上一开门就去玩最热门的，下午排队会很长很长。",
    en: "This is Universal Studios Singapore! There are roller coasters and water rides that get you all wet. So exciting! Here's a secret: go on the most popular rides as soon as it opens. In the afternoon the lines get really long."
  },
  "botanic-gardens": {
    zh: "这是新加坡植物园，已经一百六十多岁了，比爷爷的爷爷还老！这里有大草地、湖里有乌龟和天鹅，还有一个开满兰花的花园。早上来最凉快！",
    en: "This is the Singapore Botanic Gardens. It's more than 160 years old. That's older than my grandpa's grandpa! There's a big lawn, a lake with turtles and swans, and a garden full of orchids. Come in the morning, it's cooler!"
  },
  "macritchie": {
    zh: "这里是麦里芝，有一座挂在大树上面的吊桥，离地面有二十五米高！走在上面摇一摇，我有一点点害怕。这里有好多猴子，千万不要喂它们，零食要藏好哦！",
    en: "This is MacRitchie! There's a bridge hanging way up in the treetops, 25 metres high! It wobbles a little and I was a bit scared. There are lots of monkeys here. Never feed them, and hide your snacks!"
  },
  "henderson-waves": {
    zh: "看！这座桥弯弯的，像大海的波浪，它叫亨德森波浪桥，是新加坡最高的走路的桥。下午走过去，刚好可以看太阳下山。晚上桥还会亮灯呢！",
    en: "Look! This bridge is curvy like waves in the sea. It's called Henderson Waves, the highest walking bridge in Singapore. Walk there in the afternoon and you can watch the sunset. At night the bridge lights up!"
  },
  "bukit-timah": {
    zh: "这是武吉知马山，是新加坡最高的山！可是只有一百六十多米，爬上去有点累，坡好陡呀。山上有真正的热带雨林，还有好多猴子。加油，我们一起爬到山顶！",
    en: "This is Bukit Timah Hill, the highest hill in Singapore! It's only about 160 metres, but the path is really steep. There's a real rainforest and lots of monkeys. Come on, let's climb to the top together!"
  },
  "sungei-buloh": {
    zh: "这里是双溪布洛湿地，可以看到好多动物！有大大的巨蜥、会跳的弹涂鱼，还有水獭。这里还住着真的鳄鱼哦，所以不要靠近水边，好吗？",
    en: "This is Sungei Buloh Wetland. You can see so many animals! Big monitor lizards, jumping mudskippers and otters. Real crocodiles live here too, so don't go near the water, okay?"
  },
  "labrador": {
    zh: "这是拉柏多公园，在海边的小树林里。这里藏着很久很久以前打仗时候的大炮和地堡，好像在探险一样！旁边还有一条红树林的小木桥可以走。",
    en: "This is Labrador Park, a little forest by the sea. Hidden inside are old big guns and bunkers from a war a long, long time ago. It feels like an adventure! There's a mangrove boardwalk next to it too."
  },
  "coney-island": {
    zh: "这是科尼岛，一个很安静的小岛。有一条长长的小路，两边都是树和小沙滩，可以走路，也可以骑自行车。岛上没有路灯，所以天黑以前要回家哦！",
    en: "This is Coney Island, a quiet little island. A long path goes through the trees, with small beaches on the side. You can walk or ride a bike. There are no street lights, so go home before it gets dark!"
  },
  "rail-corridor": {
    zh: "很久以前，这里有火车开过！现在铁轨不见了，变成了一条长长的绿色小路，有二十四公里那么长。这里还有老火车站和一座铁桥。下雨以后会很泥，要穿旧鞋子！",
    en: "A long time ago, trains used to run here! Now the tracks are gone and it's a long green path, 24 kilometres long. There's an old train station and an iron bridge. After rain it gets muddy, so wear old shoes!"
  },
  "little-guilin": {
    zh: "这里叫小桂林！以前是挖石头的地方，后来变成了一个湖。大石头倒映在水里，好像一幅画。傍晚来拍照最好看！",
    en: "This place is called Little Guilin! People used to dig rocks here, and then it turned into a lake. The big rocks shine in the water like a painting. Come in the evening for the best photos!"
  },
  "pulau-ubin": {
    zh: "我们坐小船去乌敏岛吧！只要十分钟就到了。岛上像以前的老村子一样。我们可以租自行车，骑到红树林去看小螃蟹。出发啦！",
    en: "Let's take a little boat to Pulau Ubin! It only takes ten minutes. The island looks like an old village from long ago. We can rent bikes and ride to the mangroves to look for little crabs. Let's go!"
  },
  "chinatown": {
    zh: "这里是牛车水，就是新加坡的唐人街！有红红的灯笼、老房子和漂亮的寺庙。还有好多好吃的，我最喜欢在熟食中心吃鸡饭。你想吃什么呢？",
    en: "This is Chinatown! There are red lanterns, old shophouses and beautiful temples. And lots of yummy food. My favourite is chicken rice at the hawker centre. What do you want to eat?"
  },
  "little-india": {
    zh: "欢迎来到小印度！这里的房子好多颜色，红的、黄的、蓝的，像彩虹一样！还能闻到香香的香料，看到好多花环。过屠妖节的时候，这里最热闹了！",
    en: "Welcome to Little India! The houses are so colourful, red, yellow, blue, like a rainbow! You can smell yummy spices and see lots of flower garlands. During Deepavali it's the busiest and brightest!"
  },
  "kampong-glam": {
    zh: "这里是甘榜格南。你看，那座清真寺有一个金色的大圆顶，在太阳下面闪闪发光！旁边的哈芝巷，墙上画满了好看的画。进清真寺要穿长一点的衣服哦。",
    en: "This is Kampong Glam. Look, the mosque has a big golden dome that shines in the sun! Next to it is Haji Lane, where the walls are covered in cool paintings. Wear longer clothes to go inside the mosque."
  },
  "clarke-quay": {
    zh: "这是克拉码头，在新加坡河的旁边。晚上灯亮起来，五颜六色的，好热闹！我们可以坐游船，在河上慢慢地开，一直开到滨海湾。",
    en: "This is Clarke Quay, right by the Singapore River. At night it's full of colourful lights. So lively! We can ride a boat slowly down the river, all the way to Marina Bay."
  },
  "fort-canning": {
    zh: "这是福康宁公园，在一座小山上。很久很久以前，马来的国王就住在这里！这里还有一个“树隧道”，抬头往上看，树叶围成一个大圆圈，好神奇！",
    en: "This is Fort Canning Park, on a little hill. A long, long time ago, Malay kings lived up here! There's a tree tunnel too. Look up, and the leaves make a big round circle. So amazing!"
  },
  "national-gallery": {
    zh: "这是国家美术馆，里面有好多好多画。这栋房子以前是法院和市政厅哦！我们可以爬到屋顶去，看到滨海湾和大草场。",
    en: "This is the National Gallery, full of so many paintings. The building used to be a courthouse and the city hall! We can go up to the roof and see Marina Bay and the big field."
  },
  "haw-par-villa": {
    zh: "这里是虎豹别墅，有一千多个讲中国神话故事的雕像！有些很好笑，有些有一点点吓人。里面的地狱馆我不太敢进去，你敢吗？",
    en: "This is Haw Par Villa, with more than a thousand statues telling old Chinese stories! Some are funny and some are a little bit scary. I'm not brave enough for the hell section. Are you?"
  },
  "singapore-zoo": {
    zh: "我们去动物园吧！新加坡动物园里的动物，住的地方很像在大自然里。可以看到猩猩、长颈鹿和白老虎。晚上还可以去夜间动物园，看晚上才出来的动物！",
    en: "Let's go to the zoo! At Singapore Zoo, the animals live in places that look like nature. You can see orangutans, giraffes and white tigers. At night you can visit the Night Safari to see animals that wake up in the dark!"
  },
  "jewel-changi": {
    zh: "哇，你看！这是星耀樟宜，里面有一个从屋顶掉下来的大瀑布，有四十米那么高！它是在房子里面的哦！旁边还有一个大森林。晚上瀑布还有灯光秀呢！",
    en: "Wow, look! This is Jewel Changi. There's a giant waterfall falling from the roof, 40 metres tall, and it's inside a building! There's a big forest around it too. At night the waterfall has a light show!"
  },
  "orchard-road": {
    zh: "这是乌节路，一条长长的街，两边都是大商场。圣诞节的时候，整条街都挂满了灯，好漂亮！下雨也不怕，可以从地下走到另一个商场。",
    en: "This is Orchard Road, a long street full of big shopping malls. At Christmas the whole street is covered in lights. So pretty! And if it rains, no problem. You can walk underground from one mall to the next."
  },
  "jacob-ballas": {
    zh: "这是雅格巴拉斯儿童花园，是专门给小朋友玩的！有树屋、吊桥，还可以玩水。大人要和小朋友一起才能进来哦。我们去树屋上面看看吧！",
    en: "This is Jacob Ballas Children's Garden, made just for kids! There are treehouses, wobbly bridges and water play. Grown-ups can only come in with a child. Let's climb up to the treehouse!"
  },
  "gbtb-children": {
    zh: "这是滨海湾花园的儿童乐园，免费的！有好多会喷水的地方，玩得全身都湿透啦！记得带泳衣和毛巾，还有换的衣服哦。",
    en: "This is the Children's Garden at Gardens by the Bay, and it's free! There are lots of water fountains to play in. You'll get soaking wet! Remember to bring a swimsuit, a towel and spare clothes."
  },
  "admiralty-park": {
    zh: "海军部公园有二十多条滑梯！长长的、弯弯的、快快的，我每一条都想滑！太阳大的时候滑梯会很烫，早上或者傍晚来玩最好。",
    en: "Admiralty Park has more than twenty slides! Long ones, twisty ones, fast ones. I want to try every single one! In the hot sun the slides get really hot, so come in the morning or evening."
  },
  "west-coast-park": {
    zh: "西海岸公园在海边，有一个超级大的冒险乐园！可以爬好高的绳网，还可以玩滑索，“咻”的一下飞过去！草地也很大，可以带野餐垫来野餐。",
    en: "West Coast Park is by the sea, with a huge adventure playground! You can climb tall rope nets and ride the flying fox, whoosh! The grass is really big too, so bring a mat for a picnic."
  },
  "east-coast-park": {
    zh: "东海岸公园在海边，好长好长！有沙滩、游乐场，还可以租自行车一直骑。傍晚的海风吹着好舒服。玩累了，还可以在这里吃好吃的！",
    en: "East Coast Park is by the sea and it's super long! There are beaches and playgrounds, and you can rent a bike and ride and ride. The sea breeze feels so nice in the evening. When you're tired, there's yummy food here too!"
  },
  "heights-park": {
    zh: "快来大巴窑玩水吧！这里有一条弯弯曲曲的小水道，可以放小船，看它一直漂、一直漂！还有一艘海盗船和会喷水的喷泉。旁边有滑梯和摇摇晃晃的吊桥，而且是免费的哦！记得带毛巾和小船！",
    en: "Let's play with water in Toa Payoh! There's a long wiggly water channel. Put your toy boat in and watch it float away! There's a pirate ship and a splashy fountain too. Next to it are slides and a wobbly bridge. And it's free! Remember your towel and your little boat!"
  }
};

// Spots whose audio files exist, per language: all 32 in both (voice v2, made 2026-12-12).
// To drop one, list the ids instead, e.g. { zh: ["merlion-park"], en: [...] }.
window.VOICE_READY = { zh: Object.keys(VOICE), en: Object.keys(VOICE) };
