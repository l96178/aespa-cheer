/* aespa 應援練習：歌曲與應援資料
 * 內容來源：나무위키「aespa/응원법」（CC BY-NC-SA 2.0 KR，2026-11-29 版）：括號 [ ] 內＝粉絲自己喊（應援），粗體歌詞＝跟著一起唱（跟唱）。
 * 並與「aespa 東京巨蛋 應援法練習」整理頁交叉比對。
 * 同步歌曲的 t（秒）以「官方 MV」的時間軸為準；其他影片用 videos[].offsets 換算（影片時間 = MV 時間 + offset）。
 * type: call = 應援（自己喊）, sing = 跟唱（和成員一起唱）, cheer = 歡呼（不用念字）
 */
(function () {
  var ESPA = { text: "에스파", roma: "aespa", zh: "誒斯怕" };
  function C(cue, text, roma, zh, t) { return { type: "call", cue: cue, text: text, roma: roma || "", zh: zh || "", t: t }; }
  function S(cue, text, roma, zh, t) { return { type: "sing", cue: cue, text: text, roma: roma || "", zh: zh || "", t: t }; }
  function H(cue, t) { return { type: "cheer", cue: cue, text: "（歡呼）", roma: "", zh: "大聲尖叫歡呼，不用念字", t: t }; }
  function E(cue, t) { return C(cue, ESPA.text, ESPA.roma, ESPA.zh, t); }

  var NAMU = "https://namu.wiki/w/aespa/%EC%9D%91%EC%9B%90%EB%B2%95";

  /* ---------- 同步：Supernova（MV phuiiNCxRMg 時間軸） ---------- */
  var OHAY = ["Oh Ay", "", "歐 欸"];
  var supernova = [
    C("「Look at me go」之後跟著重複", "Look at me go", "", "路克 欸特 咪 夠", 11.6),
    C("「재미 좀 볼」之後跟著重複", "재미 좀 볼", "jaemi jom bol", "切咪 窘 播", 13.5),
    S("「빛의 Core」之後一起唱", "So hot hot", "", "搜 哈 哈", 15.4),
    C("「So hot hot」之後連喊", "hot hot hot hot", "", "哈 哈 哈 哈", 16.6),
    S("「날 닮은 너」之後一起唱", "너 누구야", "neo nuguya", "諾 努咕呀", 24.9),
    S("「사건은 다가와 Ah」之後", OHAY[0], OHAY[1], OHAY[2], 28.3),
    S("「거세게 커져가 Ah」之後", OHAY[0], OHAY[1], OHAY[2], 30.3),
    S("「That tick that tick tick」之後", "bomb", "", "巴姆", 32.5),
    S("「That tick that tick tick」之後", "bomb", "", "巴姆", 34.5),
    S("「지금 내 안에선」之後一起唱", "Su su su Supernova", "", "蘇 蘇 蘇 蘇破諾娃", 40.8),
    E("副歌「Nova」之後", 43.7),
    E("「Can't stop hyperstellar」之後", 47.8),
    S("「불러낸 내 우주를 봐 봐」之後", "Supernova", "", "蘇破諾娃", 56.6),
    S("「Ah Body」之後", "bang", "", "棒", 61.9),
    C("「Ah Body bang」之後連喊", "bang bang bang bang", "", "棒 棒 棒 棒", 62.9),
    S("「질문은 계속돼 Ah」之後", OHAY[0], OHAY[1], OHAY[2], 84.3),
    S("「우린 어디서 왔나」之後", OHAY[0], OHAY[1], OHAY[2], 86.4),
    S("「느껴 내 안에선」之後一起唱", "Su su su Supernova", "", "蘇 蘇 蘇 蘇破諾娃", 88.9),
    E("副歌「Nova」之後", 91.8),
    E("「Can't stop hyperstellar」之後", 95.8),
    S("「불러낸 내 우주를 봐 봐」之後", "Supernova", "", "蘇破諾娃", 104.6),
    S("「무한 속의」之後一起唱", "너를 만나", "neoreul manna", "諾魯 滿那", 117.9),
    S("「It's about to」之後", "bang bang", "", "棒 棒", 119.8),
    S("「Don't forget my name」之後", "Su su su Supernova", "", "蘇 蘇 蘇 蘇破諾娃", 125.0),
    S("舞蹈 break：全場一起唱", "사건은 다가와 Ah Oh Ay", "sageoneun dagawa ah oh ay", "撒狗能 他嘎哇 啊 歐 欸", 127.0),
    S("舞蹈 break：全場一起唱", "거세게 커져가 Ah Oh Ay", "geosege keojyeoga ah oh ay", "勾誰給 叩糾嘎 啊 歐 欸", 129.0),
    S("舞蹈 break：全場一起唱", "질문은 계속돼 Ah Oh Ay", "jilmuneun gyesokdwae ah oh ay", "雞兒木能 K搜對 啊 歐 欸", 130.95),
    S("舞蹈 break：全場一起唱", "우린 어디서 왔나 Oh Ay", "urin eodiseo wanna oh ay", "烏林 喔低搜 王那 歐 欸", 133.0),
    S("舞蹈 break：全場一起唱", "사건은 다가와 Ah Oh Ay", "sageoneun dagawa ah oh ay", "撒狗能 他嘎哇 啊 歐 欸", 134.9),
    S("舞蹈 break：全場一起唱", "거세게 커져가 Ah Oh Ay", "geosege keojyeoga ah oh ay", "勾誰給 叩糾嘎 啊 歐 欸", 137.05),
    S("舞蹈 break：全場一起唱", "Tell me, tell me, tell me Oh Ay", "", "跌密 跌密 跌密 歐 欸", 138.95),
    S("舞蹈 break：全場一起唱", "우린 어디서 왔나 Oh Ay", "urin eodiseo wanna oh ay", "烏林 喔低搜 王那 歐 欸", 141.05),
    S("舞蹈 break：全場一起唱", "우린 어디서 왔나 Oh Ay", "urin eodiseo wanna oh ay", "烏林 喔低搜 王那 歐 欸", 143.05),
    S("最後副歌「Nova」之後跟著回", "(Nova)", "", "諾娃", 147.6),
    E("「Can't stop hyperstellar」之後", 151.9),
    S("「불러낸 내 우주를 봐 봐」之後", "Super (Hey) nova (Ha)", "", "蘇破（嘿）諾娃（哈）", 160.7),
    S("尾段：全場一起唱", "사건은 다가와 Ah Oh Ay", "sageoneun dagawa ah oh ay", "撒狗能 他嘎哇 啊 歐 欸", 163.1),
    S("尾段：全場一起唱", "거세게 커져가 Ah Oh Ay", "geosege keojyeoga ah oh ay", "勾誰給 叩糾嘎 啊 歐 欸", 165.05),
    S("尾段：全場一起唱", "질문은 계속돼 Ah Oh Ay", "jilmuneun gyesokdwae ah oh ay", "雞兒木能 K搜對 啊 歐 欸", 167.0),
    S("尾段：全場一起唱", "우린 어디서 왔나 Oh Ay", "urin eodiseo wanna oh ay", "烏林 喔低搜 王那 歐 欸", 169.1),
    S("尾段：全場一起唱", "사건은 다가와 Ah Oh Ay", "sageoneun dagawa ah oh ay", "撒狗能 他嘎哇 啊 歐 欸", 171.1),
    S("尾段：全場一起唱", "거세게 커져가 Ah Oh Ay", "geosege keojyeoga ah oh ay", "勾誰給 叩糾嘎 啊 歐 欸", 173.2),
    S("尾段：全場一起唱", "질문은 계속돼 Ah Oh Ay", "jilmuneun gyesokdwae ah oh ay", "雞兒木能 K搜對 啊 歐 欸", 175.1),
    S("最後一句", "Supernova", "", "蘇破諾娃", 177.3)
  ];

  /* ---------- 同步：Next Level（MV 4TWR90KJl84 時間軸） ---------- */
  var JEKKYEORA = ["제껴라 제껴라 제껴라", "jekkyeora jekkyeora jekkyeora", "賊叫拉 賊叫拉 賊叫拉"];
  var NL = ["Next Level", "", "內克斯特 勒佛"];
  var nextLevel = [
    C("前奏，「I'm on the Next Level」之前", "카리나! 지젤! 윈터! 닝닝! 넥스트! 레벨!", "karina! jijel! winteo! ningning! nekseuteu! rebel!", "卡里那！奇傑爾！溫特！寧寧！內克斯特！勒貝爾！", 10.6),
    S("「위협에 맞서서」之後一起唱", JEKKYEORA[0], JEKKYEORA[1], JEKKYEORA[2], 32.9),
    E("「Woo-wee-woo-wee」之後", 37.6),
    S("「상상도 못한」之後", "Black out", "", "布萊克 奧特", 39.4),
    E("「Too hot too hot」後的「Woo-wee-woo-wee」之後", 46.4),
    S("「맞잡은 손을」之後", "놓쳐", "nochyeo", "諾秋", 48.3),
    S("副歌「저 너머의 문을 열어」之後", NL[0], NL[1], NL[2], 57.0),
    S("「널 결국엔 내가 부셔」之後", NL[0], NL[1], NL[2], 61.4),
    S("「Next Level」之後一起唱", JEKKYEORA[0], JEKKYEORA[1], JEKKYEORA[2], 67.6),
    S("「I see the」之後", "NU EVO", "", "紐 依沃", 79.2),
    S("「That's my／It's my」之後", "nævis … nævis", "", "內維斯 … 內維斯", 87.8),
    S("「Watch me while I work it out」之後", "Work it work it work it out", "", "沃克依特 沃克依特 沃克依特 奧特", 103.1),
    S("「nævis, Calling」之後，每句開頭", "æ!", "ae", "誒！", 127.3),
    S("每句開頭", "æ!", "ae", "誒！", 130.7),
    S("每句開頭", "æ!", "ae", "誒！", 133.3),
    S("「nævis 우리」之後", "æ, æ들을 불러봐", "ae, aedeureul bulleobwa", "誒，誒的熱 撲囉吧", 160.3),
    S("「aespa의 Next Level」之後", "“P.O.S”를 열어봐", "pi-o-eseu-reul yeoreobwa", "P.O.S 了 喲囉吧", 163.3),
    S("「What's the name?」之後", "Black Mamba", "", "布萊克 曼巴", 168.8),
    E("「What's the name? Black Mamba」後的「Woo-wee-woo-wee」之後", 174.4),
    S("「결국 난 문을」之後", "열어", "yeoreo", "喲囉", 176.5),
    E("「그 빛은 네겐 Fire (Too hot too hot)」後的「Woo-wee-woo-wee」之後", 183.2),
    S("「난 궁금해 미치」之後", "겠어", "gesseo", "給搜", 185.4),
    S("副歌「저 너머의 문을 열어」之後", NL[0], NL[1], NL[2], 193.9),
    S("「널 결국엔 내가 부셔」之後", NL[0], NL[1], NL[2], 198.9),
    S("「Next Level」之後一起唱", JEKKYEORA[0], JEKKYEORA[1], JEKKYEORA[2], 204.9),
    S("「더 강해져 자유롭게」之後", NL[0], NL[1], NL[2], 211.5),
    S("「난 광야의 내가 아냐」之後", NL[0], NL[1], NL[2], 216.5),
    S("最後「Next Level」之後一起唱", JEKKYEORA[0], JEKKYEORA[1], JEKKYEORA[2], 222.4)
  ];

  /* ---------- 同步：Whiplash（MV jWQx2f-CErU 時間軸） ---------- */
  function wchorus(times, fast) {
    var f = fast === "Move fast" ? ["Move fast", "木夫 法斯特"] : ["Think fast", "興克 法斯特"];
    return [
      C("「One look give 'em Whiplash」之後回喊", "Whiplash", "", "威普拉許", times[0]),
      C("「Beat drop with a big flash」之後回喊", "big flash", "", "比格 弗拉許", times[1]),
      C(fast === "Move fast" ? "「따라와 어서 Move fast」之後回喊（最後一輪改成 Move fast）" : "「집중해 좀 더 Think fast」之後回喊", f[0], "", f[1], times[2]),
      C("「왜 이제야 Know I did that」之後", "did that", "", "迪 嘚特", times[3]),
      C("「Day 1 know I been bad」之後", "been bad", "", "賓 貝德", times[4]),
      C("「Can't touch that」之後", "Can't touch that", "", "坑特 塔取 嘚特", times[5])
    ];
  }
  var WHIP = ["Whip-Whiplash Whip-Whiplash", "", "威普 威普拉許 ×2"];
  var whiplash = [].concat(
    [C("第一句「One look」之前", "Yeah!", "", "耶！", 7.1)],
    wchorus([9.36, 11.44, 13.16, 16.98, 18.88, 22.6]),
    [E("「Under pressure, body sweating, Can you focus」之後", 26.38),
     E("「어디서나 거침없어 I'm the coldest」之後", 30.2)],
    wchorus([39.86, 41.76, 43.64, 47.46, 49.36, 53.0]),
    [S("副歌後一起唱", WHIP[0], WHIP[1], WHIP[2], 54.82),
     S("副歌後一起唱", WHIP[0], WHIP[1], WHIP[2], 58.6),
     S("副歌後一起唱", WHIP[0], WHIP[1], WHIP[2], 62.3),
     S("副歌後一起唱", "Whip-Whiplash", "", "威普 威普拉許", 66.0),
     S("第二段開頭", "Fancy", "", "番西", 69.4),
     S("「It's glowing and it's」之後", "flashy", "", "弗拉希", 74.0),
     S("「Keep it」之後", "classy", "", "克拉希", 77.7),
     E("「아닌척하지 Yeah」之後", 84.18),
     E("「Can you focus」之後", 87.36),
     E("「I'm the coldest」之後", 91.7),
     C("「눈에 새긴 One time Unforgettable」之後", "gettable gettable", "", "給特波 給特波", 115.2)],
    wchorus([119.84, 121.74, 123.64, 127.48, 129.36, 133.1]),
    wchorus([152.2, 154.12, 156.04, 159.8, 161.74, 165.48], "Move fast"),
    [S("最後一起唱", WHIP[0], WHIP[1], WHIP[2], 167.0),
     S("最後一起唱", WHIP[0], WHIP[1], WHIP[2], 170.9),
     S("最後一起唱", WHIP[0], WHIP[1], WHIP[2], 174.5),
     S("最後一句一起唱", "Whip-Whiplash One look give 'em Whiplash", "", "威普 威普拉許　萬 路克 給姆 威普拉許", 178.5)]
  );

  /* ---------- 手動模式歌曲 ---------- */
  var NAMES = ["카리나! 지젤! 윈터! 닝닝!", "karina! jijel! winteo! ningning!", "卡里那！奇傑爾！溫特！寧寧！"];

  var armageddon = [
    S("開頭「Armageddon」「Imma get 'em」之後", "Shoot … Shoot", "", "咻特 … 咻特"),
    C("第一段「Watch Uh」之後（短促）", "Uh", "", "呃（短促）"),
    S("「Imma bite back」「막아설 땐」之後", "Uh … Uh", "", "呃 … 呃"),
    S("「날아든」「사라진」之後", "It's bad … Feedback", "", "依次 貝德 … 飛的貝克"),
    S("「시작된 Code black」之後", "Uh", "", "呃"),
    S("「뭔갈 숨기려고 해」之後", "I got it, I got it", "", "愛 嘎迪特 愛 嘎迪特"),
    S("預副歌兩次", "Bang chitty bang, Bang chitty bang bang", "", "棒 七滴 棒，棒 七滴 棒 棒"),
    S("副歌「Done」「Get it, gone」之後（成員和聲）", "(Aw wayo wayo) ×2 … (Go way up, way up)", "", "（喔 哇喲 哇喲）… （夠 威 阿普 威 阿普）"),
    S("「Full shot pull it up」之後", "Armageddon", "", "阿瑪給頓"),
    C("第二段「Imma get 'em Hey Ya」之後", "Uh", "", "呃"),
    C("「또 다른 나」之後", "Uh uh", "", "呃 呃"),
    C("「우릴 막지 마」之後（拉長）", "Uh~", "", "呃～（拉長）"),
    S("預副歌兩次", "Bang chitty bang, Bang chitty bang bang", "", "棒 七滴 棒，棒 七滴 棒 棒"),
    S("副歌重複：「Done」「Get it, gone」之後", "(Aw wayo wayo) ×2 … (Go way up, way up) … Armageddon", "", "（喔 哇喲 哇喲）… 阿瑪給頓"),
    S("橋段「(Drop)」之後，兩次", "Throw it back, throw it back, throw it back", "", "抓 依特 貝克 ×3"),
    E("最後一輪副歌「Done」之後"),
    E("「Get it, gone」之後"),
    E("第二個「Done」之後"),
    S("「Full shot pull it up」之後，最後兩次", "Armageddon … Armageddon", "", "阿瑪給頓 … 阿瑪給頓")
  ];

  var DW = ["Dirty Work", "", "德提 沃克"];
  var dirtyWork = [
    C("開場，第一句歌詞之前", "1! 2! 3! 4! 카리나! 지젤! 윈터! 닝닝! 에스파! Dirty Work!", "1 2 3 4 · karina! jijel! winteo! ningning! aespa! dirty work!", "1、2、3、4！卡里那！奇傑爾！溫特！寧寧！誒斯怕！德提沃克！"),
    S("「if you like me,」之後", "like me", "", "賴克 密"),
    S("「wanna play nicely,」之後", "nicely", "", "奈斯利"),
    S("「Open your eyes, come and」之後", "Bite me", "", "拜特 密"),
    S("副歌每句「Real bad business, that's」之後（6 次）", DW[0], DW[1], DW[2]),
    S("副歌後", "Work, work, work, work / work, work, work", "", "沃克 ×7"),
    S("「Call me the reaper I'm」之後", "knock knock knocking", "", "那 那 那kin"),
    S("「I will like it,」之後", "like it", "", "賴克 依特"),
    S("第二次副歌每句「that's」之後（6 次）", DW[0], DW[1], DW[2]),
    S("「내 맘대로」「깨트려」之後", "해 … 내", "hae … nae", "嘿 … 內"),
    S("「Drop it low…」之後，四次", "work it out", "", "沃克 依特 奧特"),
    S("最後副歌每句「that's」之後", DW[0] + "（含 Work, work…）", "", DW[2]),
    C("歌曲最後一個字之後，一字一字喊", "에! 스! 파!", "e! seu! pa!", "誒！斯！怕！")
  ];

  var richMan = [
    S("開頭旁白之後", "I am a Rich Man I am a Rich Man", "", "愛 安 額 瑞取 曼 ×2"),
    H("開頭兩句「I am a Rich Man」之後"),
    S("副歌", "I am a Rich Man Imma carry myself ×2", "", "愛 安 額 瑞取 曼，愛媽 凱瑞 麥賽爾夫"),
    S("「Don't care about what」之後", "they say", "", "嘿 誰"),
    S("「날 밀어 넣고 멋대로」之後", "굴 때", "gul ttae", "古兒 爹"),
    S("「That's me 나는」之後", "Reckless", "", "瑞克勒斯"),
    S("「굳은 멘탈 그것쯤」之後", "웃네", "unne", "溫內"),
    C("「굳은 멘탈 그것쯤 웃네」之後", "하하하하", "hahahaha", "哈哈哈哈"),
    S("副歌「I am a Rich Man」之後", "Imma carry myself", "", "愛媽 凱瑞 麥賽爾夫"),
    S("副歌後", "La la la la la", "", "啦啦啦啦啦"),
    S("「In my closet」「My ideas」", "Yeah, I see it … My ideas", "", "耶 愛 西 依特 … 麥 艾迪亞斯"),
    C("「내 말버릇」之後（節奏要準）", "버릇", "beoreut", "波勒"),
    C("「내 걸음」之後", "걸음", "georeum", "口勒"),
    C("「내 이름」之後", "이름", "ireum", "以勒"),
    C("「24 모두가 Same shade」之後", "Same shade", "", "誰姆 協德"),
    C("「What the tag say?」之後", "tag say", "", "貼格 誰"),
    C("「Make it better on my own — my tag」之後", "my tag", "", "麥 貼格"),
    C("「If you blame it, cameo」之後", "Oh~", "", "喔～"),
    C("「I carry the load, run the show」之後", "Sh~", "", "噓～"),
    C("「This is the real deal」之後（尾音上揚）", "Ah↗", "", "啊↗"),
    H("最後「I am a Rich Man」之後"),
    S("最後副歌", "Imma carry myself … La la la la la", "", "愛媽 凱瑞 麥賽爾夫 … 啦啦啦啦啦")
  ];

  var HEY = ["Hey, Hey!", "", "嘿，嘿！"];
  var drama = [
    E("「Ya Ya I'm the Drama」之後"),
    S("第一段", "Toxic … Zoom … Oh my god … 다쳐 넌 … Boom … Vroom", "… dachyeo neon …", "他克西克 … 祖姆 … 喔 麥 嘎 … 他秋 諾恩 … 布姆 … 夫倫"),
    S("「Li-li-like me when I'm／when I」", "savage … baddest", "", "薩維奇 … 貝帝斯特"),
    S("「Finally Ra ta ta ta 다음 세계를 열어 난」之後", "1, 2", "", "萬，兔"),
    C("「I bring I bring all the Drama-ma-ma-ma」之後", HEY[0], HEY[1], HEY[2]),
    C("「I bring Drama-ma-ma-ma」之後", HEY[0], HEY[1], HEY[2]),
    S("「With my girls in the back」之後", "Girls in the back", "", "格爾斯 因 呢 貝克"),
    C("「Trauma-ma-ma-ma」之後", HEY[0], HEY[1], HEY[2]),
    C("「I break Trauma-ma-ma-ma」之後", HEY[0], HEY[1], HEY[2]),
    S("「With MY WORLD in the back」之後", "나로 시작되는 Drama", "naro sijakdoeneun deurama", "那囉 西加對能 德拉嗎"),
    S("副歌後段", "Drama-ma-ma-ma … Girls in the back … Trauma-ma-ma-ma … 나로 시작되는 Drama", "", "德拉嗎嗎嗎嗎 … 抓嗎嗎嗎嗎"),
    S("第二段", "1, 2, 3 … 4, 3, 2", "", "萬 兔 樹 … 佛 樹 兔"),
    C("「이건 내 Drama」之後", "Drama", "", "德拉嗎"),
    S("「시작된 걸」「알아」之後", "(넌) … (Now)", "neon … now", "（諾恩）…（腦）"),
    C("「Trauma-ma-ma-ma」之後", HEY[0], HEY[1], HEY[2]),
    C("「I break Trauma-ma-ma-ma」之後", HEY[0], HEY[1], HEY[2]),
    S("「With MY WORLD in the back」之後", "나와 함께하는 Drama", "nawa hamkkehaneun deurama", "那哇 哈姆給哈能 德拉嗎"),
    S("「거친 여정 속의 Drama」「모든 Trauma」之後", "(Drama-ma-ma) … (Drama-ma-ma)", "", "（德拉嗎嗎）×2"),
    E("最後第一個「Ya」之後"),
    C("最後第二個「Ya」之後", "Drama", "", "德拉嗎")
  ];

  var LEMON = ["I'll make it LEMONADE", "", "艾歐 妹克依特 檸檬內德"];
  var lemonade = [
    C("開場，第一句歌詞之前", "1! 2! 3! 4! 5! 에스파! LEMONADE!", "1 2 3 4 5 · aespa! lemonade!", "1、2、3、4、5！誒斯怕！檸檬內德！"),
    S("副歌每句結尾", LEMON[0], LEMON[1], LEMON[2]),
    S("第一段", "Way too loud 깨어나 … that's all mine … I don't care", "… kkaeeona …", "威 兔 勞德 給喔那 … 嘚次 歐 麥因 … 艾 冬特 凱爾"),
    E("「I can take whatever put it all over my body 그게 Fashion」之後"),
    S("副歌", LEMON[0] + " … No way no way … ETA-TA-TA", "", "檸檬內德 … 喏 威 喏 威 … 依提欸 他他"),
    S("第二段", "Mixing … Pieces … freaky … Muchas gracias mi amor", "", "密克辛 … 匹西斯 … 夫利奇 … 姆恰斯 格拉西亞斯 米 阿摩"),
    S("副歌", LEMON[0] + " … No way no way … ETA-TA-TA", "", "檸檬內德 … 喏 威 喏 威 … 依提欸 他他"),
    S("「새롭게 Open the door」之後", "I need more", "", "艾 尼德 摩爾"),
    H("「(More LEMONADE)」之後"),
    S("最後副歌", LEMON[0] + " … No way no way … ETA-TA-TA", "", "檸檬內德 … 喏 威 喏 威 … 依提欸 他他"),
    H("最後「Wait, hold up, stop」之後")
  ];

  var WDA = ["Whole Different Animal", "", "厚 帝佛倫特 安尼末"];
  var wda = [
    E("「Don't worry about what else is going on」之後"),
    S("副歌「She's a」之後", WDA[0], WDA[1], WDA[2]),
    S("副歌", "(Crash, crash, crash, crash) … (To it, to it, to it, to it)", "", "（可拉許 ×4）…（兔 依特 ×4）"),
    S("副歌後", "Whole Different Animal … different animal", "", "厚 帝佛倫特 安尼末 … 帝佛倫特 安尼末"),
    S("第二段「Embrace the danger」之後", "Kiss kiss", "", "kiss kiss"),
    S("「I just get」「gun」之後", "harder harder … powder powder woah!", "", "哈得 哈得 … 趴得 趴得 喔！"),
    S("副歌", WDA[0] + " … (Crash ×4) … (Do it ×4)", "", "厚 帝佛倫特 安尼末 … （杜 依特 ×4）"),
    S("「Oh now you wanna hear me go」「Come」之後", "crazy crazy … test me test me", "", "克雷吉 ×2 … 貼斯特 密 ×2"),
    C("「Do som'n」之後回喊", "Do som'n", "", "杜 桑"),
    C("第二個「do som'n」之後回喊", "Do som'n", "", "杜 桑"),
    C("「It's a new era, feel som'n」之後回喊", "feel som'n", "", "飛爾 桑"),
    S("「I just get」「gun」之後", "harder harder … powder powder woah!", "", "哈得 哈得 … 趴得 趴得 喔！"),
    S("最後副歌", WDA[0] + " … (Crash ×4) … (Do it ×4) … powder powder woah!", "", "厚 帝佛倫特 安尼末 … 趴得 趴得 喔！")
  ];

  var DEE = ["Dee da da dee / Dee da da dee ra / Dee da da dee", "", "滴 搭搭 滴／滴 搭搭 滴 啦／滴 搭搭 滴"];
  var kissNTell = [
    C("開場，第一句歌詞之前", "aespa! KISS N TELL!", "aespa! kiss n tell!", "誒斯怕！Kiss 恩 跌兒！"),
    S("副歌", "Girls talk … Spicy … Hush hush", "", "格爾斯 拖克 … 斯拜西 … 哈許 哈許"),
    S("「ねえ ほら Kiss n tell」之後（兩次）", DEE[0], DEE[1], DEE[2]),
    S("「Mhm Don't forget」之後", "味方だから", "mikata dakara", "咪卡塔 搭卡拉"),
    S("副歌", "Girls talk … Spicy … Hush hush", "", "格爾斯 拖克 … 斯拜西 … 哈許 哈許"),
    S("「ねえ ほら Kiss n tell」之後（兩次）", DEE[0], DEE[1], DEE[2]),
    S("「強くなるもっと」之後", "Oh, I'm gonna shout it!", "", "喔 愛姆 咖那 小特 依特！"),
    S("最後副歌", "Girls talk … Spicy … Hush hush … " + DEE[0], "", "格爾斯 拖克 … 滴 搭搭 滴"),
    C("最後一句「I wanna kiss n tell」之前，先歡呼", "（歡呼）KISS N TELL!", "kiss n tell!", "尖叫後喊：Kiss 恩 跌兒！"),
    C("接著，一個音節一喊", "KI! SS! N! TELL!", "", "Ki！S！恩！跌兒！"),
    C("再接著", "aespa!", "aespa!", "誒斯怕！")
  ];

  var girls = [
    E("「일어나라 그대여」之後"),
    E("「달라졌어 우리가」之後"),
    S("「Reunite 우린 다시 함께」之後", "Whoo whoo", "", "呼 呼"),
    S("副歌括號裡", "Bow down … My skill … Say wow … Get loud … My sound … Upgrade", "", "包 黨 … 麥 斯奇兒 … 誰 哇 … 給特 勞德 … 麥 桑德 … 阿普格雷德"),
    C("「혼돈 속에서 피어나」之後", "피어나", "pieona", "匹喔那"),
    C("「언제라도 우린 Together」之後", "Together", "", "兔給德"),
    E("「강해졌어 드디어 난」之後"),
    E("「휘둘리거나 당하지 않아」之後"),
    S("「비켜 Flip yah 난 혼자가 아니야」前", "Whoo whoo", "", "呼 呼"),
    S("副歌（重複）括號裡", "Bow down … My skill … Say wow … Get loud … My sound … Upgrade", "", "包 黨 … 麥 斯奇兒 … 誰 哇"),
    C("副歌（重複）「피어나」之後", "피어나", "pieona", "匹喔那"),
    C("副歌（重複）「Together」之後", "Together", "", "兔給德"),
    E("「With my friends」之後"),
    C("「nævis on the REAL MY WORLD」之後、「Hold up!」之前", "에스파! 카리나! 지-젤! 윈-터! 닝-닝! 마-이! 에스파!", "aespa! karina! ji-jel! win-teo! ning-ning! ma-i! aespa!", "誒斯怕！卡里那！奇～傑爾！溫～特！寧～寧！MY！誒斯怕！"),
    C("「Hold up!」之後", "카리나! 지-젤! 윈-터! 닝-닝!", "karina! ji-jel! win-teo! ning-ning!", "卡里那！奇～傑爾！溫～特！寧～寧！"),
    S("最後副歌括號裡", "Bow down … My skill … Say wow … Get loud … My sound … Upgrade", "", "包 黨 … 麥 斯奇兒 … 誰 哇"),
    C("最後副歌「피어나」之後", "피어나", "pieona", "匹喔那"),
    C("最後副歌「Together」之後", "Together", "", "兔給德"),
    S("最後一句", "Girls!", "", "格爾斯！")
  ];

  var HOT6 = ["(Hot) ×6", "", "（哈特）×6"];
  var hotMess = [
    S("第一段", "Listen up … Fill it up", "", "里森 阿普 … 菲兒 依特 阿普"),
    C("「I'm a troublemaker, troublemaker」之後", "Yuh!", "", "呀！"),
    S("「I got … your attention」中間", "(Ahhh)", "", "（啊～）"),
    C("「Sing loud, … loud,」各接一次", "loud! loud!", "", "勞德！勞德！"),
    C("「Open your blind … mind」各接一次", "blind! mind!", "", "布萊恩德！麥恩德！"),
    S("「どんな形でも Okay」之後", "(Okay)", "", "（歐K）"),
    S("副歌「I'm a」之後", "hot mess, hot mess", "", "哈特 妹斯 ×2"),
    S("「I can take you to MY WORLD」之後", "(Hwi Hwi)", "", "（呼一 呼一）"),
    S("「I am the one／I am the best／And now my turn」每句之後", HOT6[0], HOT6[1], HOT6[2]),
    S("「Yeah, I'm a」之後", "hot mess", "", "哈特 妹斯"),
    C("「I'll blow your … like all the」各接一次", "mind! time!", "", "麥恩德！胎姆！"),
    C("「Now, … oh yeah, that's right …」各接一次", "Now / right", "", "腦 / 瑞特"),
    S("副歌重複", "(Okay) … hot mess, hot mess … (Hwi Hwi)", "", "（歐K）… 哈特 妹斯 …（呼一 呼一）"),
    S("「Make it hot hot」每句", "hot hot ×6", "", "哈特 哈特 ×6"),
    S("最後副歌每句之後", HOT6[0], HOT6[1], HOT6[2]),
    S("最後", "hot mess … Hot mess, hot mess", "", "哈特 妹斯")
  ];

  var spicy = [
    C("開場第一拍", "카리나! 지-젤!", "karina! ji-jel!", "卡里那！奇～傑爾！"),
    C("成員唱「Uh Uh」之後", "윈-터! 닝-닝!", "win-teo! ning-ning!", "溫～特！寧～寧！"),
    C("成員唱「Too Spicy」之後", ESPA.text + "!", ESPA.roma, ESPA.zh + "！"),
    S("第一段", "어림없지 … Sweet … Freak … (I see) … No No … I say", "eorimeopji …", "喔林喔吉 … 思維特 … 夫利克 …（艾 西）"),
    S("預副歌", "(Mine) … (Line Line Line)", "", "（麥恩）…（萊恩 ×3）"),
    C("「널 따분하게 했던 Every day」之後", "DAY", "", "爹"),
    C("「흥미로운 덫을 던져줄게」之後", "PLAY", "", "普雷"),
    S("「뛰어들어 봐」之後", "Just right now", "", "賈斯特 瑞特 腦"),
    E("「'Cause I'm too Spicy for your heart」之後"),
    S("副歌", "I'm too Spicy … 바로 그 순간 … too too", "… baro geu sungan …", "愛姆 兔 斯拜西 … 怕囉 個 孫乾 … 兔 兔"),
    C("「Don't Stop 겁내지 마」之後", "HEY", "", "嘿"),
    S("「Bang Bang 외쳐봐」…", "Bang Bang … Spicy", "", "棒 棒 … 斯拜西"),
    C("「Don't Stop 용기 내 봐」之後", "HEY", "", "嘿"),
    S("「Next step, Myself」…", "Next step, Myself … too too", "", "內克斯 斯得普 麥賽爾夫 … 兔 兔"),
    C("「Tell me what you see」之後", "SEE", "", "西"),
    C("「When you look at me」之後", "ME", "", "密"),
    S("第二段", "Move … Groove … Don't chase me … Erase me … So bad … (Mine) … (Line Line Line)", "", "木夫 … 格魯夫 … 冬特 切斯 密 … 依瑞斯 密 … 搜 貝德"),
    C("「늘 뻔하기만 했던 Every day」之後", "DAY", "", "爹"),
    C("「이제 그만 Rule을 벗어날 때」之後", "PLAY", "", "普雷"),
    S("「어렵지 않아」之後", "Just right now", "", "賈斯特 瑞特 腦"),
    E("副歌重複「for your heart」之後"),
    S("橋段", "다음다음다음 … Wow Wow Wow", "daeumdaeumdaeum …", "他嗯 他嗯 他嗯 … 哇 哇 哇"),
    E("「That's Right 'Cause I'm too Spicy for your heart」之後"),
    S("副歌", "I'm too Spicy … 지금 이 순간 … too too", "… jigeum i sungan …", "愛姆 兔 斯拜西 … 期跟 一 孫乾 … 兔 兔"),
    C("副歌重複「Don't Stop 겁내지 마」之後", "HEY", "", "嘿"),
    C("「Don't Stop 용기 내 봐」之後", "HEY", "", "嘿"),
    S("最後", "too too", "", "兔 兔")
  ];

  var savage = [
    S("第一段", "너 너 … fake on me … Fake on me … æ … Say No!", "neo neo … ae …", "諾 諾 … 飛克 翁 密 ×2 … 誒 … 誰 喏！"),
    S("「두고 봐 난 좀」「너의 Dirty」之後", "Savage … 한 Play", "… han play", "薩維奇 … 憨 普雷"),
    E("「I'm a Savage 널 부셔 깨 줄게 Oh」之後"),
    E("「I'm a Savage 널 짓밟아 줄게 Oh」之後"),
    S("副歌", "Get me get me now ×2 … Savage", "", "給特 密 給特 密 腦 … 薩維奇"),
    S("副歌", "Gimme gimme now ×2 … Algorithm … 김이 김이 나 ×2 … Savage", "… gimi gimi na …", "給米 給米 腦 … 阿爾勾里森 … 給咪 給咪 那 … 薩維奇"),
    S("第二段", "광야로 Game in … Trick … 광야로 Game in … 펀치 … Savage", "gwangyaro game in … peonchi …", "光呀囉 給姆 因 … 崔克 … 朋七 … 薩維奇"),
    S("「Make It break it I'm a」之後", "Savage", "", "薩維奇"),
    E("「I'm a Savage 널 부셔 깨 줄게 Oh」之後"),
    E("「I'm a Savage 널 짓밟아 줄게 Oh」之後"),
    S("副歌重複", "Get me get me now … Savage … Gimme gimme now … 김이 김이 나 … Savage", "", "給特 密 … 薩維奇 … 給米 給米 腦"),
    S("橋段兩次", "My nævis we love U", "", "麥 內維斯 威 拉夫 U"),
    C("橋段後第一個「Savage」之後", NAMES[0], NAMES[1], NAMES[2]),
    C("第二個「Savage」之後", NAMES[0], NAMES[1], NAMES[2]),
    S("最後副歌重複", "Get me get me now … Savage … Gimme gimme now … Savage", "", "給特 密 … 薩維奇")
  ];

  var blackMamba = [
    S("開場", "1 2 3", "", "萬 兔 樹"),
    C("開場「1 2 3, Hey」之後", "에스파! 카리나! 지젤! 윈터! 닝닝! 에스파! 블! 랙! 맘! 바!", "aespa! karina! jijel! winteo! ningning! aespa! beul! raek! mam! ba!", "誒斯怕！卡里那！奇傑爾！溫特！寧寧！誒斯怕！布！雷克！嗎姆！吧！"),
    E("「끊임없이 말을 걸어주는 나의 에스파」之後"),
    C("「You're in the FLAT」之後", "FLAT", "", "弗拉特"),
    S("「널 유혹해 삼킨 건」之後", "Black Mamba", "", "布萊克 曼巴"),
    E("第一個「Ma Ma Ma Mamba」之後"),
    E("第二個「Ma Ma Ma Mamba」之後"),
    S("「떠돌고 있어」「찾고 싶어」之後", "(Aya ya ya ya ya ya) ×2", "", "（啊呀 呀呀呀呀呀）×2"),
    C("「이기지 못해」之後", "못해", "mothae", "莫貼"),
    C("「둘이 될 수 없어」之後", "없어", "eopseo", "喔普搜"),
    S("「모든 걸 삼켜버릴」之後", "Black Mamba", "", "布萊克 曼巴"),
    E("副歌重複：第一個「Ma Ma Ma Mamba」之後"),
    E("第二個「Ma Ma Ma Mamba」之後"),
    S("「떠돌고 있어」「질 수 없어」之後", "(Aya ya ya ya ya ya) ×2", "", "（啊呀 呀呀呀呀呀）×2"),
    S("最後「모든 걸 삼켜버릴」之後", "Black Mamba", "", "布萊克 曼巴")
  ];

  function V(id, kind, label, offsets) { return { id: id, kind: kind, label: label, offsets: offsets || null }; }

  window.AESPA_SONGS = [
    { key: "armageddon", title: "Armageddon", tag: "正規 1 輯《Armageddon》", mode: "manual",
      videos: [V("b1OeeTxeRD8", "guide", "官方應援法影片"), V("nFYwcndNuOY", "mv", "官方 MV")],
      note: "最後一輪副歌＝橋段「Throw it back」之後那一輪。", events: armageddon },
    { key: "supernova", title: "Supernova", tag: "正規 1 輯《Armageddon》", mode: "sync",
      videos: [
        V("t91MGUDoxYg", "guide", "官方應援法影片（同步）", [[0, 202.3], [123.8, 200.3]]),
        V("phuiiNCxRMg", "mv", "官方 MV（同步）", [[0, 0]])
      ],
      syncNote: "時間點以官方 MV（phuiiNCxRMg）為準；官方應援法影片前面約 3 分 20 秒是成員講解，歌曲從約 3:22 開始。",
      note: "尾段舞蹈 break（사건은 다가와 Ah Oh Ay 那一大段）全場一起唱。", events: supernova },
    { key: "whiplash", title: "Whiplash", tag: "迷你 5 輯《Whiplash》", mode: "sync",
      videos: [
        V("j5mggJGm7PY", "guide", "官方應援法影片（同步）", [[0, 89.51]]),
        V("jWQx2f-CErU", "mv", "官方 MV（同步）", [[0, 0]])
      ],
      syncNote: "時間點以官方 MV（jWQx2f-CErU）為準；官方應援法影片的歌曲從約 1:30 開始。",
      note: "每輪副歌回喊位置一樣，只有最後一輪把 Think fast 換成 Move fast。", events: whiplash },
    { key: "nextlevel", title: "Next Level", tag: "數位單曲《Next Level》", mode: "sync",
      videos: [
        V("B9Is5RIpeuI", "guide", "官方應援法影片（同步）", [[0, 28.1]]),
        V("4TWR90KJl84", "mv", "官方 MV（同步）", [[0, 0]])
      ],
      syncNote: "時間點以官方 MV（4TWR90KJl84）為準；官方應援法影片的歌曲從約 0:28 開始。",
      note: "開頭喊名字的順序：카리나 → 지젤 → 윈터 → 닝닝 → 넥스트 → 레벨。", events: nextLevel },
    { key: "dirtywork", title: "Dirty Work", tag: "單曲 1 輯《Dirty Work》", mode: "manual",
      videos: [V("M2WTUoy4y6E", "mv", "官方 MV")],
      note: "YouTube 上沒找到 aespa／SM 官方的應援法影片，先放官方 MV。開頭「1 2 3 4」要用哪種語言念，來源沒有寫。", events: dirtyWork },
    { key: "richman", title: "Rich Man", tag: "迷你 6 輯《Rich Man》", mode: "manual",
      videos: [V("iQTkkjhBth0", "guide", "官方應援法影片"), V("5oQVTnq-UKk", "mv", "官方 MV")],
      note: "官方影片裡成員說「Imma carry myself」可以自由跟唱；「버릇、걸음、이름」那段節奏要很準。", events: richMan },
    { key: "drama", title: "Drama", tag: "迷你 4 輯《Drama》", mode: "manual",
      videos: [V("ZPw641z4PYw", "guide", "官方應援法影片"), V("D8VEhcPeSlc", "mv", "官方 MV")],
      events: drama },
    { key: "lemonade", title: "LEMONADE", tag: "正規 2 輯《LEMONADE》主打", mode: "manual",
      videos: [V("4Te-Gq1gPqA", "guide", "官方應援法影片"), V("83C3TZ4Zm_o", "mv", "官方 MV")],
      events: lemonade },
    { key: "wda", title: "WDA (Whole Different Animal)", tag: "《LEMONADE》先行數位單曲", mode: "manual",
      videos: [V("ubHipuUptEE", "guide", "官方應援法影片"), V("iTJSbJtS8MU", "mv", "官方 MV")],
      events: wda },
    { key: "kissntell", title: "KISS N TELL", tag: "日本迷你 1 輯《KISS N TELL》", mode: "manual",
      videos: [V("wbJtNN2Lcf8", "guide", "官方應援法影片"), V("inxzQt78lOk", "mv", "官方 MV")],
      note: "나무위키把團名寫成 aespa，念法同 에스파。", events: kissNTell },
    { key: "girls", title: "Girls", tag: "迷你 2 輯《Girls》", mode: "manual",
      videos: [V("6Bk5tol4BU4", "guide", "官方應援法影片"), V("dYRITmpFbJ4", "mv", "官方 MV")],
      note: "지-젤、윈-터、닝-닝 的「-」表示拉長。마-이＝MY（粉絲名）。", events: girls },
    { key: "hotmess", title: "Hot Mess", tag: "日本單曲 1 輯《Hot Mess》", mode: "manual",
      videos: [V("cHc5uHoZZkI", "guide", "官方應援法影片"), V("2iK3ccCsI6s", "mv", "官方 MV")],
      note: "括號（ ）裡的是나무위키標粗體、跟著一起唱的部分；[ ] 才是粉絲自己喊。", events: hotMess },
    { key: "spicy", title: "Spicy", tag: "迷你 3 輯《MY WORLD》", mode: "manual",
      videos: [V("oPY3AfGoyYQ", "guide", "官方應援法影片"), V("Os_heh8vPfs", "mv", "官方 MV")],
      events: spicy },
    { key: "savage", title: "Savage", tag: "迷你 1 輯《Savage》", mode: "manual",
      videos: [V("yWSnSq6TyTM", "guide", "官方應援法影片"), V("WPdWvnAAurg", "mv", "官方 MV")],
      events: savage },
    { key: "blackmamba", title: "Black Mamba", tag: "數位單曲《Black Mamba》", mode: "manual",
      videos: [V("ZeerrnuLi5E", "mv", "官方 MV")],
      note: "YouTube 上沒找到 aespa／SM 官方的應援法影片，先放官方 MV。", events: blackMamba }
  ];
  window.AESPA_SOURCE = { namu: NAMU };
})();

/* ============================================================
 * 2026-12-11 更新：歌單改成 SYNK : COMPLæXITY 巡演歌單（2026/8 首爾、台北場，26 首）
 * 歌單來源：setlist.fm（首爾 8/7–8）、KpopLoom（台北 8/11）
 * 新歌的應援內容只取自 나무위키（aespa/응원법 與各專輯頁）。找不到官方應援法的歌：events 留空、noOfficial = true
 * 同步的三首（Supernova、Next Level、Whiplash）資料不改。
 * ============================================================ */
(function () {
  var list = window.AESPA_SONGS;
  function C(cue, text, roma, zh) { return { type: "call", cue: cue, text: text, roma: roma || "", zh: zh || "" }; }
  function S(cue, text, roma, zh) { return { type: "sing", cue: cue, text: text, roma: roma || "", zh: zh || "" }; }
  function byKey(k) { return list.filter(function (s) { return s.key === k; })[0]; }
  function V(id, kind, label) { return { id: id, kind: kind, label: label, offsets: null }; }
  var NONE = "나무위키（aespa/응원법 與專輯頁）沒有這首的應援法整理，所以標為「無官方應援」，不放任何應援字。";

  var thirsty = [
    C("開頭「Yeah Yeah」之後", "카리나 지-젤 윈-터 닝-닝", "karina ji-jel win-teo ning-ning", "卡里那 奇～傑爾 溫～特 寧～寧"),
    S("「맑게 개다 흐려도」之後", "Ah-Ah", "", "啊啊"),
    S("「웃는 너는」之後", "Ah-Ah", "", "啊啊"),
    S("副歌「너는 닿을수록」之後", "Thirsty", "", "色斯踢"),
    S("「분명 가득한데」之後", "Thirsty", "", "色斯踢"),
    S("副歌", "Sip sip sipping all night / 더 Deep deep deep in all night", "", "希普 希普 希品 歐 奈特／德 滴普 滴普 滴普 因 歐 奈特"),
    S("「부푼 맘이 난 가끔」「미울 만큼」之後", "Ah-Ah … Ah-Ah", "", "啊啊 … 啊啊"),
    S("橋段「조급한 생각은 No No …」之後", "Sip sip sip sip … Sip sip sip", "", "希普 希普 希普 希普 … 希普 希普 希普"),
    S("「괜한 투정처럼」「아니 사실인 걸」之後", "Thirsty … Thirsty", "", "色斯踢 … 色斯踢"),
    S("副歌（重複）", "Sip sip sipping all night / 더 Deep deep deep in all night", "", "希普 希普 希品 歐 奈特／德 滴普 滴普 滴普 因 歐 奈特"),
    S("最後「Woah」之後（兩次）", "(I'll make you) … (I'll make you)", "", "（愛歐 妹克 由）×2")
  ];
  var newSongs = [
    { key: "thirsty", title: "Thirsty", tag: "《MY WORLD》收錄曲", mode: "manual",
      videos: [V("K8P_p4j9T38", "audio", "官方音源影片")],
      note: "나무위키（aespa/응원법）Thirsty 段落裡標粗體的部分就是要喊／唱的字；開頭的成員名字順序是 카리나 → 지젤 → 윈터 → 닝닝。", events: thirsty },
    { key: "switchblade", title: "Switchblade", tag: "《LEMONADE》收錄曲（Feat. Ty Dolla $ign）", mode: "manual", noOfficial: true,
      videos: [V("xcFbyuzd9S8", "mv", "官方 MV")], missing: NONE, events: [] },
    { key: "countonme", title: "Count on Me", tag: "《Rich Man》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("VI2Juh18UbM", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "canthelpmyself", title: "Can't Help Myself", tag: "《LEMONADE》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("1ER0gJmSxLQ", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "angel48", title: "Angel #48", tag: "《Rich Man》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("3DKIs5xvoCY", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "camouflage", title: "Camouflage", tag: "《LEMONADE》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("u264LyqnXm4", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "lollipop", title: "Lollipop", tag: "《SYNK : aeXIS LINE》2026 特別數位單曲", unit: "GISELLE & NINGNING", mode: "manual", noOfficial: true,
      videos: [V("ExJ48uxLyu4", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "16bit", title: "16 Bit", tag: "《SYNK : COMPLæXITY》特別數位單曲", unit: "KARINA solo", mode: "manual", noOfficial: true,
      videos: [V("MD36f_hPXHc", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "saddleup", title: "SADDLE UP", tag: "《SYNK : COMPLæXITY》特別數位單曲", unit: "WINTER solo", mode: "manual", noOfficial: true,
      videos: [V("qCOvn2GVn6g", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "byeb4hello", title: "BYEB4HELLO", tag: "《SYNK : COMPLæXITY》特別數位單曲", unit: "GISELLE solo", mode: "manual", noOfficial: true,
      videos: [V("DGKwuLXY3jc", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "gottaletyougo", title: "I Love You But I Gotta Let You Go", tag: "《SYNK : COMPLæXITY》特別數位單曲", unit: "NINGNING solo", mode: "manual", noOfficial: true,
      videos: [V("If1HVSSs4Ts", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "serenade", title: "Serenade", tag: "《SYNK : aeXIS LINE》2026 特別數位單曲", unit: "KARINA & WINTER", mode: "manual", noOfficial: true,
      videos: [V("R30DHQSos8I", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "bite", title: "Bite", tag: "《LEMONADE》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("vN4i0sXT2bE", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "shakin", title: "SHAKIN'", tag: "《LEMONADE》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("z_6467q0lMg", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "yeppiyeppi", title: "YEPPI YEPPI", tag: "《Savage》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("syYqQoE5Rbo", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "myplan", title: "My Plan", tag: "《LEMONADE》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("ZCT3RdJdcIc", "audio", "官方音源影片")], missing: NONE, events: [] },
    { key: "tilwedie", title: "'Til We Die", tag: "《LEMONADE》收錄曲", mode: "manual", noOfficial: true,
      videos: [V("1nyc8m12ubc", "audio", "官方音源影片")], missing: NONE, events: [] }
  ];
  newSongs.forEach(function (s) { list.push(s); });

  // 巡演歌單（依順序）
  var SETLIST = ["lemonade", "switchblade", "whiplash", "blackmamba", "wda", "countonme", "thirsty", "canthelpmyself",
    "angel48", "camouflage", "kissntell", "lollipop", "16bit", "saddleup", "byeb4hello", "gottaletyougo", "serenade",
    "armageddon", "bite", "drama", "nextlevel", "shakin", "supernova", "yeppiyeppi", "myplan", "tilwedie"];
  var ordered = [];
  SETLIST.forEach(function (k, i) {
    var s = byKey(k);
    s.section = i >= 23 ? "encore" : "main";
    s.setNo = i + 1;
    ordered.push(s);
  });
  list.forEach(function (s) {
    if (SETLIST.indexOf(s.key) < 0) { s.section = "other"; ordered.push(s); }
  });
  // 花車曲（花車繞場）：#9、#10 第一次花車（檸檬水罐造型）；#24、#25 第二次花車（安可）
  byKey("angel48").float = "第一次花車（檸檬水罐造型）";
  byKey("camouflage").float = "第一次花車（檸檬水罐造型）";
  byKey("yeppiyeppi").float = "第二次花車（安可）";
  byKey("myplan").float = "第二次花車（安可）";
  var dw = byKey("dirtywork");
  dw.note = "Dirty Work 只以舞者橋段（Dancers interlude，和 Dark Arts 串在一起）出現在現場，不是成員在台上唱。" + (dw.note ? " " + dw.note : "");






  /* ===== 應援譜＋同步（2026-12-11）=====
   * 每首有應援的歌都改成同步：SCORE 的 t＝參考時間軸（秒），各影片用 offsets 換算（影片時間＝t＋offset）。
   * 參考時間軸：官方 MV（Thirsty＝官方音源影片）。內容來源：나무위키「aespa/응원법」；rep＝나무위키標「반복」的段落。
   */
  var SCORE = {"lemonade":[{"text":"1! 2! 3! 4! 5! 에스파! LEMONADE!","roma":"1 2 3 4 5 · aespa! lemonade!","zh":"1、2、3、4、5！誒斯怕！檸檬內德！","cue":"開場，第一句歌詞之前","sec":"開場","type":"call","t":1.1},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「drama straight」之後","sec":"副歌","type":"sing","t":12.87},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「karma straight」之後","type":"sing","t":20.37},{"text":"Way too loud 깨어나","roma":"","zh":"威 兔 勞德 給喔那","cue":"「if I show up and I get」之後","sec":"第一段","type":"sing","t":31.65},{"text":"that's all mine","roma":"","zh":"嘚次 歐 麥因","cue":"「Me myself and I」之後","type":"sing","t":34.44},{"text":"I don't care","roma":"","zh":"艾 冬特 凱爾","cue":"「Like zip」之後","type":"sing","t":40.32},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「I can take whatever put it all over my body 그게 Fashion」之後","type":"call","t":44.16},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「drama straight」之後","sec":"副歌","type":"sing","t":59.7},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「karma straight」之後","type":"sing","t":67.19},{"text":"No way no way","roma":"","zh":"喏 威 喏 威","cue":"副歌後段","type":"sing","t":69.36},{"text":"ETA-TA-TA","roma":"","zh":"依提欸 他他","cue":"「I ain't got no」之後","type":"sing","t":72.05},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"ETA-TA-TA 之後","type":"sing","t":74.67},{"text":"No way no way","roma":"","zh":"喏 威 喏 威","cue":"再一次","type":"sing","t":76.88},{"text":"ETA-TA-TA","roma":"","zh":"依提欸 他他","cue":"「I ain't got no」之後","type":"sing","t":79.5},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"ETA-TA-TA 之後","type":"sing","t":82.24},{"text":"Mixing","roma":"","zh":"密克辛","cue":"「문젤 다 Mixing」之後","sec":"第二段","type":"call","t":87.41},{"text":"Pieces","roma":"","zh":"匹西斯","cue":"「휘저어 Pieces」之後","type":"call","t":88.72},{"text":"freaky","roma":"","zh":"夫利奇","cue":"「if you say I'm freaky」之後","type":"call","t":92.64},{"text":"Muchas gracias mi amor","roma":"","zh":"姆恰斯 格拉西亞斯 米 阿摩","cue":"「무표정으로 난 Savour」之後","type":"sing","t":94.86},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「drama straight」之後","sec":"副歌","type":"sing","t":106.54},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「karma straight」之後","type":"sing","t":114.03},{"text":"No way no way","roma":"","zh":"喏 威 喏 威","cue":"副歌後段","type":"sing","t":116.31},{"text":"ETA-TA-TA","roma":"","zh":"依提欸 他他","cue":"「I ain't got no」之後","type":"sing","t":118.83},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"ETA-TA-TA 之後","type":"sing","t":121.56},{"text":"No way no way","roma":"","zh":"喏 威 喏 威","cue":"再一次","type":"sing","t":123.72},{"text":"ETA-TA-TA","roma":"","zh":"依提欸 他他","cue":"「I ain't got no」之後","type":"sing","t":126.73},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"ETA-TA-TA 之後","type":"sing","t":129.1},{"text":"I need more","roma":"","zh":"艾 尼德 摩爾","cue":"「새롭게 Open the door」之後","sec":"橋段","type":"sing","t":151.55},{"text":"（歡呼）","roma":"","zh":"大聲尖叫歡呼，不用念字","cue":"「(More LEMONADE)」之後","type":"cheer","t":153.74},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「drama straight」之後","sec":"最後副歌","type":"sing","t":159.12},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"「karma straight」之後","type":"sing","t":166.58},{"text":"No way no way","roma":"","zh":"喏 威 喏 威","cue":"副歌後段","type":"sing","t":168.79},{"text":"ETA-TA-TA","roma":"","zh":"依提欸 他他","cue":"「I ain't got no」之後","type":"sing","t":171.39},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"ETA-TA-TA 之後","type":"sing","t":174.13},{"text":"No way no way","roma":"","zh":"喏 威 喏 威","cue":"再一次","type":"sing","t":176.27},{"text":"ETA-TA-TA","roma":"","zh":"依提欸 他他","cue":"「I ain't got no」之後","type":"sing","t":178.96},{"text":"I'll make it LEMONADE","roma":"","zh":"艾歐 妹克依特 檸檬內德","cue":"ETA-TA-TA 之後","type":"sing","t":181.59},{"text":"（歡呼）","roma":"","zh":"大聲尖叫歡呼，不用念字","cue":"最後「Wait, hold up, stop」之後","sec":"結尾","type":"cheer","t":185.34}],"wda":[{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Don't worry about what else is going on」之後","sec":"開頭","type":"call","t":12.14},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"第一個「She's a」之後","sec":"副歌","type":"sing","t":17.81},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"第二個「She's a」之後","type":"sing","t":22.33},{"text":"(Crash, crash, crash, crash)","roma":"","zh":"（可拉許 ×4）","cue":"「Why you tryna glitch」之後","type":"sing","t":28.02},{"text":"(To it, to it, to it, to it)","roma":"","zh":"（兔 依特 ×4）","cue":"「To the P.O.S got me」之後","type":"sing","t":30.36},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"接著","type":"sing","t":31.56},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"副歌後「She a」之後","type":"sing","t":32.75},{"text":"different animal","roma":"","zh":"帝佛倫特 安尼末","cue":"接著","type":"sing","t":34.14},{"text":"Whole Different Animal different animal","roma":"","zh":"厚 帝佛倫特 安尼末 帝佛倫特 安尼末","cue":"接著","type":"sing","t":34.97},{"text":"Kiss kiss","roma":"","zh":"kiss kiss","cue":"第二段「Embrace the danger」之後","sec":"第二段","type":"sing","t":44.15},{"text":"harder harder","roma":"","zh":"哈得 哈得","cue":"「I just get」之後","type":"sing","t":61.77},{"text":"powder powder woah!","roma":"","zh":"趴得 趴得 喔！","cue":"「gun」之後","type":"sing","t":64.18},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"第一個「She's a」之後","sec":"副歌","type":"sing","t":68.9},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"第二個「She's a」之後","type":"sing","t":73.57},{"text":"(Crash, crash, crash, crash)","roma":"","zh":"（可拉許 ×4）","cue":"「더 완벽해진 Glitch」之後","type":"sing","t":79.26},{"text":"(Do it, do it, do it, do it)","roma":"","zh":"（杜 依特 ×4）","cue":"「Ain't nobody that can」之後","type":"sing","t":81.66},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"接著","type":"sing","t":82.81},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"副歌後「She a」之後","type":"sing","t":84.05},{"text":"different animal","roma":"","zh":"帝佛倫特 安尼末","cue":"接著","type":"sing","t":85.38},{"text":"Whole Different Animal different animal","roma":"","zh":"厚 帝佛倫特 安尼末 帝佛倫特 安尼末","cue":"接著","type":"sing","t":86.3},{"text":"crazy crazy","roma":"","zh":"克雷吉 ×2","cue":"「Oh now you wanna hear me go」之後","sec":"橋段","type":"sing","t":94.47},{"text":"test me test me","roma":"","zh":"貼斯特 密 ×2","cue":"「Come」之後","type":"sing","t":96.76},{"text":"Do som'n","roma":"","zh":"杜 桑","cue":"「Do som'n」之後回喊","type":"call","t":98.82},{"text":"Do som'n","roma":"","zh":"杜 桑","cue":"第二個「do som'n」之後回喊","type":"call","t":103.4},{"text":"feel som'n","roma":"","zh":"飛爾 桑","cue":"「It's a new era, feel som'n」之後回喊","type":"call","t":107.35},{"text":"harder harder","roma":"","zh":"哈得 哈得","cue":"「I just get」之後","type":"sing","t":113.09},{"text":"powder powder woah!","roma":"","zh":"趴得 趴得 喔！","cue":"「gun」之後","type":"sing","t":115.41},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"第一個「She's a」之後","sec":"最後副歌","type":"sing","t":120.15},{"text":"Whole Different Animal","roma":"","zh":"厚 帝佛倫特 安尼末","cue":"第二個「She's a」之後","type":"sing","t":124.81},{"text":"(Crash, crash, crash, crash)","roma":"","zh":"（可拉許 ×4）","cue":"「더 완벽해진 Glitch」之後","type":"sing","t":130.5},{"text":"(Do it, do it, do it, do it)","roma":"","zh":"（杜 依特 ×4）","cue":"「Ain't nobody that can」之後","type":"sing","t":132.87},{"text":"powder powder woah!","roma":"","zh":"趴得 趴得 喔！","cue":"「gun」之後","sec":"結尾","type":"sing","t":166.66},{"text":"powder powder woah!","roma":"","zh":"趴得 趴得 喔！","cue":"「gun」之後，最後一次","type":"sing","t":175.96}],"armageddon":[{"text":"Shoot","roma":"","zh":"咻特","cue":"「Armageddon」之後","sec":"開頭","type":"sing","t":11.85},{"text":"Shoot","roma":"","zh":"咻特","cue":"「Imma get 'em」之後","type":"sing","t":17.07},{"text":"Uh","roma":"","zh":"呃（短促）","cue":"第一段「Watch Uh」之後（短促）","sec":"第一段","type":"call","t":18.39},{"text":"Uh","roma":"","zh":"呃","cue":"「Imma bite back」之後","type":"sing","t":19.98},{"text":"Uh","roma":"","zh":"呃","cue":"「막아설 땐」之後","type":"sing","t":22.33},{"text":"It's bad","roma":"","zh":"貝德","cue":"「날아든」之後","type":"sing","t":24.27},{"text":"Feedback","roma":"","zh":"飛的貝克","cue":"「사라진」之後","type":"sing","t":25.38},{"text":"Uh","roma":"","zh":"呃","cue":"「시작된 Code black」之後","type":"sing","t":27.75},{"text":"I got it, I got it","roma":"","zh":"愛 嘎迪特 愛 嘎迪特","cue":"「뭔갈 숨기려고 해」之後","type":"sing","t":34.49},{"text":"Bang chitty bang, Bang chitty bang bang","roma":"","zh":"棒 七滴 棒，棒 七滴 棒 棒","cue":"預副歌第一次","sec":"預副歌","type":"sing","t":38.75},{"text":"Bang chitty bang, Bang chitty bang bang","roma":"","zh":"棒 七滴 棒，棒 七滴 棒 棒","cue":"預副歌第二次","type":"sing","t":44.0},{"text":"(Aw wayo wayo)","roma":"","zh":"（喔 哇喲 哇喲）","cue":"「Done」之後","sec":"副歌","type":"sing","t":50.14},{"text":"(Aw wayo wayo)","roma":"","zh":"（喔 哇喲 哇喲）","cue":"「Get it, gone」之後","type":"sing","t":55.33},{"text":"(Go way up, way up)","roma":"","zh":"（夠 威 阿普 威 阿普）","cue":"「거침없이 Done」之後","type":"sing","t":65.77},{"text":"Armageddon","roma":"","zh":"阿瑪給頓","cue":"「Full shot pull it up」之後","type":"sing","t":69.32},{"text":"Uh","roma":"","zh":"呃","cue":"第二段「Imma get 'em Hey Ya」之後","sec":"第二段","type":"call","t":81.66},{"text":"Uh uh","roma":"","zh":"呃 呃","cue":"「또 다른 나」之後","type":"call","t":83.8},{"text":"Uh~","roma":"","zh":"呃～（拉長）","cue":"「우릴 막지 마」之後（拉長）","type":"call","t":86.48},{"text":"Bang chitty bang, Bang chitty bang bang","roma":"","zh":"棒 七滴 棒，棒 七滴 棒 棒","cue":"預副歌第一次","sec":"預副歌","type":"sing","t":101.31},{"text":"Bang chitty bang, Bang chitty bang bang","roma":"","zh":"棒 七滴 棒，棒 七滴 棒 棒","cue":"預副歌第二次","type":"sing","t":106.6},{"text":"(Aw wayo wayo)","roma":"","zh":"（喔 哇喲 哇喲）","cue":"「Done」之後","sec":"副歌重複","type":"sing","rep":true,"t":112.75},{"text":"(Aw wayo wayo)","roma":"","zh":"（喔 哇喲 哇喲）","cue":"「Get it, gone」之後","type":"sing","rep":true,"t":118.01},{"text":"(Go way up, way up)","roma":"","zh":"（夠 威 阿普 威 阿普）","cue":"「거침없이 Done」之後","type":"sing","rep":true,"t":128.42},{"text":"Armageddon","roma":"","zh":"阿瑪給頓","cue":"「Full shot pull it up」之後","type":"sing","rep":true,"t":132.0},{"text":"Throw it back, throw it back, throw it back","roma":"","zh":"抓 依特 貝克 ×3","cue":"「(Drop)」之後","sec":"橋段","type":"sing","t":159.37},{"text":"Throw it back, throw it back, throw it back","roma":"","zh":"抓 依特 貝克 ×3","cue":"「Born like a king Ya」之後","type":"sing","t":164.56},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"最後一輪副歌「Done」之後","sec":"最後副歌","type":"call","t":169.97},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Get it, gone」之後","type":"call","t":175.04},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"第二個「Done」之後","type":"call","t":185.43},{"text":"Armageddon","roma":"","zh":"阿瑪給頓","cue":"「Full shot pull it up」之後","type":"sing","t":188.99},{"text":"Armageddon","roma":"","zh":"阿瑪給頓","cue":"最後","sec":"結尾","type":"sing","t":194.99}],"drama":[{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Ya Ya I'm the Drama」之後","sec":"開頭","type":"call","t":13.14},{"text":"Toxic","roma":"","zh":"他克西克","cue":"「날카로운 눈 안에 비친」之後","sec":"第一段","type":"sing","t":18.37},{"text":"Zoom","roma":"","zh":"祖姆","cue":"「내 본능을 당겨」之後","type":"sing","t":20.02},{"text":"Oh my god","roma":"","zh":"喔 麥 嘎","cue":"「Hold up, What?」之後","type":"sing","t":21.68},{"text":"다쳐 넌","roma":"dachyeo neon","zh":"他秋 諾恩","cue":"「You say, What?」之後","type":"sing","t":23.88},{"text":"Boom","roma":"","zh":"布姆","cue":"「우린 이미 거센」之後","type":"sing","t":26.03},{"text":"Vroom","roma":"","zh":"夫倫","cue":"「달려가고 있어」之後","type":"sing","t":27.18},{"text":"savage","roma":"","zh":"薩維奇","cue":"「Li-li-like me when I'm」之後","type":"sing","t":31.11},{"text":"baddest","roma":"","zh":"貝帝斯特","cue":"「Li-li-likie when I」之後","type":"sing","t":34.8},{"text":"1, 2","roma":"","zh":"萬，兔","cue":"「Finally Ra ta ta ta 다음 세계를 열어 난」之後","type":"sing","t":42.58},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「I bring I bring all the Drama-ma-ma-ma」之後","sec":"副歌","type":"call","t":60.89},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「I bring Drama-ma-ma-ma」之後","type":"call","t":62.73},{"text":"Girls in the back","roma":"","zh":"格爾斯 因 呢 貝克","cue":"「With my girls in the back」之後","type":"sing","t":64.61},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「Trauma-ma-ma-ma」之後","type":"call","t":68.19},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「I break Trauma-ma-ma-ma」之後","type":"call","t":70.07},{"text":"나로 시작되는 Drama","roma":"naro sijakdoeneun deurama","zh":"那囉 西加對能 德拉嗎","cue":"「With MY WORLD in the back」之後","type":"sing","t":71.86},{"text":"Drama-ma-ma-ma","roma":"","zh":"德拉嗎嗎嗎嗎","cue":"副歌後段","type":"sing","t":76.08},{"text":"Girls in the back","roma":"","zh":"格爾斯 因 呢 貝克","cue":"「With my girls in the back」之後","type":"sing","t":79.2},{"text":"Trauma-ma-ma-ma","roma":"","zh":"抓嗎嗎嗎嗎","cue":"副歌後段","type":"sing","t":83.42},{"text":"나로 시작되는 Drama","roma":"naro sijakdoeneun deurama","zh":"那囉 西加對能 德拉嗎","cue":"「With MY WORLD in the back」之後","type":"sing","t":86.59},{"text":"1, 2, 3","roma":"","zh":"萬 兔 樹","cue":"「깜짝 놀랄 다음 Scene」之前","sec":"第二段","type":"sing","t":96.22},{"text":"4, 3, 2","roma":"","zh":"佛 樹 兔","cue":"「Going down 쉽게 Through」之前","type":"sing","t":103.44},{"text":"Drama","roma":"","zh":"德拉嗎","cue":"「이건 내 Drama」之後","type":"call","t":113.66},{"text":"(넌)","roma":"neon","zh":"（諾恩）","cue":"「시작된 걸」之後","type":"sing","t":129.32},{"text":"(Now)","roma":"now","zh":"（腦）","cue":"「알아」之後","type":"sing","t":130.1},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「bring all the Drama-ma-ma-ma」之後","sec":"副歌","type":"call","rep":true,"t":135.97},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「Drama-ma-ma-ma I bring Drama-ma-ma-ma」之後","type":"call","rep":true,"t":137.8},{"text":"Girls in the back","roma":"","zh":"格爾斯 因 呢 貝克","cue":"「girls in the back」之後","type":"sing","rep":true,"t":139.72},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「the back Drama Trauma-ma-ma-ma」之後","type":"call","rep":true,"t":143.3},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「Trauma-ma-ma-ma I break Trauma-ma-ma-ma」之後","type":"call","rep":true,"t":145.19},{"text":"나로 시작되는 Drama","roma":"naro sijakdoeneun deurama","zh":"那囉 西加對能 德拉嗎","cue":"「WORLD in the back」之後","type":"sing","rep":true,"t":146.98},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「bring all the Drama-ma-ma-ma」之後","type":"call","rep":true,"t":183.67,"sec":"最後副歌"},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「Drama-ma-ma-ma I bring Drama-ma-ma-ma」之後","type":"call","rep":true,"t":185.48},{"text":"Girls in the back","roma":"","zh":"格爾斯 因 呢 貝克","cue":"「girls in the back」之後","type":"sing","rep":true,"t":187.34},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「Trauma-ma-ma-ma」之後","type":"call","t":190.98},{"text":"Hey, Hey!","roma":"","zh":"嘿，嘿！","cue":"「I break Trauma-ma-ma-ma」之後","type":"call","t":192.78},{"text":"나와 함께하는 Drama","roma":"nawa hamkkehaneun deurama","zh":"那哇 哈姆給哈能 德拉嗎","cue":"「With MY WORLD in the back」之後","type":"sing","t":194.65},{"text":"(Drama-ma-ma)","roma":"","zh":"（德拉嗎嗎）","cue":"「거친 여정 속의 Drama」之後","sec":"尾段","type":"sing","t":205.25},{"text":"(Drama-ma-ma)","roma":"","zh":"（德拉嗎嗎）","cue":"「모든 Trauma」之後","type":"sing","t":208.88},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"最後第一個「Ya」之後","sec":"結尾","type":"call","t":213.74},{"text":"Drama","roma":"","zh":"德拉嗎","cue":"最後第二個「Ya」之後","type":"call","t":214.5}],"dirtywork":[{"text":"1! 2! 3! 4! 카리나! 지젤! 윈터! 닝닝! 에스파! Dirty Work!","roma":"1 2 3 4 · karina! jijel! winteo! ningning! aespa! dirty work!","zh":"1、2、3、4！卡里那！奇傑爾！溫特！寧寧！誒斯怕！德提沃克！","cue":"開場，第一句歌詞之前","sec":"開場","type":"call","t":3.68},{"text":"like me","roma":"","zh":"賴克 密","cue":"「if you like me,」之後","sec":"第一段","type":"sing","t":21.45},{"text":"nicely","roma":"","zh":"奈斯利","cue":"「wanna play nicely,」之後","type":"sing","t":23.89},{"text":"Bite me","roma":"","zh":"拜特 密","cue":"「Open your eyes, come and」之後","type":"sing","t":28.47},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","sec":"副歌","type":"sing","t":33.78},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":36.08},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":38.51},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":43.4},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":45.83},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":48.34},{"text":"Work, work, work, work","roma":"","zh":"沃克 ×4","cue":"副歌後","type":"sing","t":49.17},{"text":"work, work, work","roma":"","zh":"沃克 ×3","cue":"接著","type":"sing","t":51.73},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":55.66},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"副歌每句「Real bad business, that's」之後（6 次）","type":"sing","t":58.09},{"text":"knock knock knocking","roma":"","zh":"那 那 那kin","cue":"「Call me the reaper I'm」之後","sec":"第二段","type":"sing","t":67.63},{"text":"like it","roma":"","zh":"賴克 依特","cue":"「I will like it,」之後","type":"sing","t":77.94},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"第二次副歌每句「that's」之後（6 次）","sec":"副歌","type":"sing","t":82.65},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"第二次副歌每句「that's」之後（6 次）","type":"sing","t":85.06},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"第二次副歌每句「that's」之後（6 次）","type":"sing","t":87.53},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"第二次副歌每句「that's」之後（6 次）","type":"sing","t":92.41},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"第二次副歌每句「that's」之後（6 次）","type":"sing","t":94.86},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"第二次副歌每句「that's」之後（6 次）","type":"sing","t":97.34},{"text":"해","roma":"hae","zh":"嘿","cue":"「내 맘대로」之後","sec":"橋段","type":"sing","t":103.4},{"text":"내","roma":"nae","zh":"內","cue":"「깨트려」之後","type":"sing","t":104.51},{"text":"work it out","roma":"","zh":"沃克 依特 奧特","cue":"「Drop it low…」之後，四次","sec":"","type":"sing","t":121.59},{"text":"work it out","roma":"","zh":"沃克 依特 奧特","cue":"「Drop it low…」之後，四次","type":"sing","t":126.52},{"text":"work it out","roma":"","zh":"沃克 依特 奧特","cue":"「Drop it low…」之後，四次","type":"sing","t":131.38},{"text":"work it out","roma":"","zh":"沃克 依特 奧特","cue":"「Drop it low…」之後，四次","type":"sing","t":135.81},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「Real bad business, that's」之後","sec":"最後副歌","type":"sing","t":141.37},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":143.78},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":146.21},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":151.22},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":153.6},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":156.05},{"text":"Work, work, work, work work, work, work","roma":"","zh":"沃克 ×7","cue":"副歌中段","type":"sing","t":156.93},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":163.4},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":165.88},{"text":"Work, work, work, work / work, work, work","roma":"","zh":"沃克 ×7","cue":"接著","type":"sing","t":166.71},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":173.22},{"text":"Dirty Work","roma":"","zh":"德提 沃克","cue":"「that's」之後","type":"sing","t":175.83},{"text":"에! 스! 파!","roma":"e! seu! pa!","zh":"誒！斯！怕！","cue":"歌曲最後一個字之後，一字一字喊","sec":"結尾","type":"call","t":177.4}],"richman":[{"text":"I am a Rich Man I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼 ×2","cue":"開頭旁白之後","sec":"開頭","type":"sing","t":9.49},{"text":"（歡呼）","roma":"","zh":"大聲尖叫歡呼，不用念字","cue":"開頭兩句「I am a Rich Man」之後","type":"cheer","t":11.48},{"text":"I am a Rich Man Imma carry myself","roma":"","zh":"愛 安 額 瑞取 曼，愛媽 凱瑞 麥賽爾夫","cue":"歡呼之後","sec":"副歌","type":"call","t":12.43},{"text":"I am a Rich Man Imma carry myself","roma":"","zh":"愛 安 額 瑞取 曼，愛媽 凱瑞 麥賽爾夫","cue":"接著","type":"call","t":13.53},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"接著","type":"call","t":15.66},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「See, my name is Where my name is」之後","type":"sing","t":19.95},{"text":"they say","roma":"","zh":"嘿 誰","cue":"「Don't care about what」之後","type":"sing","t":22.73},{"text":"굴 때","roma":"gul ttae","zh":"古兒 爹","cue":"「날 밀어 넣고 멋대로」之後","type":"sing","t":24.9},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「See, my name is Where my name is」之後","type":"sing","t":28.88},{"text":"Reckless","roma":"","zh":"瑞克勒斯","cue":"「That's me 나는」之後","type":"sing","t":31.21},{"text":"웃네","roma":"unne","zh":"溫內","cue":"「굳은 멘탈 그것쯤」之後","type":"sing","t":33.85},{"text":"하하하하","roma":"hahahaha","zh":"哈哈哈哈","cue":"「굳은 멘탈 그것쯤 웃네」之後","type":"call","t":34.38},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「Wooah Huh」之後","type":"sing","t":46.31},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":56.16},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":58.33},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":64.86},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":66.98},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「biggest fan and I'm high in demand」之後","type":"sing","t":72.53},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am what I am」之前","sec":"副歌後","type":"sing","t":73.72},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am a Rich Man」之前","type":"sing","t":78.09},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am what I am」之前","type":"sing","t":82.46},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am a Rich Man」之前","type":"sing","t":86.85},{"text":"they say","roma":"","zh":"嘿 誰","cue":"「Don't care about what」之後","sec":"第二段","type":"sing","t":92.42},{"text":"굴 때","roma":"gul ttae","zh":"古兒 爹","cue":"「날 밀어내고 함부로」之後","type":"sing","t":94.61},{"t":98.9,"type":"sing","text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「Where my name is」之後"},{"text":"Yeah, I see it","roma":"","zh":"耶 愛 西 依特","cue":"「In my closet」之前","type":"sing","t":101.3},{"text":"My ideas","roma":"","zh":"麥 艾迪亞斯","cue":"「In my closet」之後","type":"sing","t":103.53},{"text":"버릇","roma":"beoreut","zh":"波勒","cue":"「내 말버릇」之後（節奏要準）","type":"call","t":105.37},{"text":"걸음","roma":"georeum","zh":"口勒","cue":"「내 걸음」之後","type":"call","t":105.91},{"text":"이름","roma":"ireum","zh":"以勒","cue":"「내 이름」之後","type":"call","t":106.52},{"t":115.9,"type":"sing","text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「Wooah Huh」之後"},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","sec":"副歌","type":"sing","t":125.91},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":128.06},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":134.63},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":136.79},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「biggest fan and I'm high in demand」之後","type":"sing","t":142.42},{"text":"Same shade","roma":"","zh":"誰姆 協德","cue":"「24 모두가 Same shade」之後","sec":"橋段","type":"call","t":145.98},{"text":"tag say","roma":"","zh":"貼格 誰","cue":"「What the tag say?」之後","type":"call","t":148.47},{"text":"my tag","roma":"","zh":"麥 貼格","cue":"「Make it better on my own — my tag」之後","type":"call","t":150.69},{"text":"Oh~","roma":"","zh":"喔～","cue":"「If you blame it, cameo」之後","type":"call","t":154.39},{"text":"Sh~","roma":"","zh":"噓～","cue":"「I carry the load, run the show」之後","type":"call","t":156.22},{"text":"Ah↗","roma":"","zh":"啊↗","cue":"「This is the real deal」之後（尾音上揚）","type":"call","t":161.09},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"Ah↗ 之後","type":"sing","t":161.89},{"text":"（歡呼）","roma":"","zh":"大聲尖叫歡呼，不用念字","cue":"最後「I am a Rich Man」之後","type":"cheer","t":162.94},{"text":"Imma carry myself I am a Rich Man","roma":"","zh":"愛媽 凱瑞 麥賽爾夫 愛 安 額 瑞取 曼","cue":"歡呼之後","sec":"最後副歌","type":"call","t":163.28},{"text":"Imma carry myself I am a Rich Man","roma":"","zh":"愛媽 凱瑞 麥賽爾夫 愛 安 額 瑞取 曼","cue":"接著","type":"call","t":165.17},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":171.65},{"text":"Imma carry myself","roma":"","zh":"愛媽 凱瑞 麥賽爾夫","cue":"「I am a Rich Man」之後","type":"sing","t":174.13},{"text":"I am a Rich Man","roma":"","zh":"愛 安 額 瑞取 曼","cue":"「biggest fan and I'm high in demand」之後","type":"sing","t":179.53},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am what I am」之前","sec":"副歌後","type":"sing","t":180.66},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am a Rich Man」之前","type":"sing","t":185.01},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am what I am」之前","type":"sing","t":189.35},{"text":"La la la la la","roma":"","zh":"啦啦啦啦啦","cue":"「I am a Rich Man」之前","type":"sing","t":193.79}],"girls":[{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「일어나라 그대여」之後","sec":"第一段","type":"call","t":21.48},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「달라졌어 우리가」之後","type":"call","t":32.82},{"text":"Whoo whoo","roma":"","zh":"呼 呼","cue":"「Reunite 우린 다시 함께」之後","sec":"預副歌","type":"sing","t":50.2},{"text":"Bow down","roma":"","zh":"包 黨","cue":"「따라와」之後的括號","sec":"副歌","type":"sing","t":65.95},{"text":"My skill","roma":"","zh":"麥 斯奇兒","cue":"「지켜봐」之後的括號","type":"sing","t":67.37},{"text":"Say wow","roma":"","zh":"誰 哇","cue":"「놀랄걸」之後的括號","type":"sing","t":68.78},{"text":"Get loud","roma":"","zh":"給特 勞德","cue":"「소리쳐」之後的括號","type":"sing","t":71.48},{"text":"My sound","roma":"","zh":"麥 桑德","cue":"「들어봐」之後的括號","type":"sing","t":72.94},{"text":"Upgrade","roma":"","zh":"阿普格雷德","cue":"「불러봐」之後的括號","type":"sing","t":74.34},{"text":"피어나","roma":"pieona","zh":"匹喔那","cue":"「혼돈 속에서 피어나」之後","type":"call","t":78.79},{"text":"Together","roma":"","zh":"兔給德","cue":"「언제라도 우린 Together」之後","type":"call","t":85.09},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「강해졌어 드디어 난」之後","sec":"第二段","type":"call","t":105.31},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「휘둘리거나 당하지 않아」之後","type":"call","t":108.23},{"text":"Whoo whoo","roma":"","zh":"呼 呼","cue":"「비켜 Flip yah 난 혼자가 아니야」前","type":"sing","t":122.76},{"text":"Bow down","roma":"","zh":"包 黨","cue":"「따라와」之後的括號","sec":"副歌重複","type":"sing","rep":true,"t":138.51},{"text":"My skill","roma":"","zh":"麥 斯奇兒","cue":"「지켜봐」之後的括號","type":"sing","rep":true,"t":139.93},{"text":"Say wow","roma":"","zh":"誰 哇","cue":"「놀랄걸」之後的括號","type":"sing","rep":true,"t":141.34},{"text":"Get loud","roma":"","zh":"給特 勞德","cue":"「소리쳐」之後的括號","type":"sing","rep":true,"t":144.04},{"text":"My sound","roma":"","zh":"麥 桑德","cue":"「들어봐」之後的括號","type":"sing","rep":true,"t":145.5},{"text":"Upgrade","roma":"","zh":"阿普格雷德","cue":"「불러봐」之後的括號","type":"sing","rep":true,"t":146.9},{"text":"피어나","roma":"pieona","zh":"匹喔那","cue":"副歌（重複）「피어나」之後","type":"call","rep":true,"t":151.35},{"text":"Together","roma":"","zh":"兔給德","cue":"副歌（重複）「Together」之後","type":"call","rep":true,"t":157.64},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「With my friends」之後","sec":"橋段","type":"call","t":170.55},{"text":"에스파! 카리나! 지-젤! 윈-터! 닝-닝! 마-이! 에스파!","roma":"aespa! karina! ji-jel! win-teo! ning-ning! ma-i! aespa!","zh":"誒斯怕！卡里那！奇～傑爾！溫～特！寧～寧！MY！誒斯怕！","cue":"「nævis on the REAL MY WORLD」之後、「Hold up!」之前","type":"call","t":184.78},{"text":"카리나! 지-젤! 윈-터! 닝-닝!","roma":"karina! ji-jel! win-teo! ning-ning!","zh":"卡里那！奇～傑爾！溫～特！寧～寧！","cue":"「Hold up!」之後","type":"call","t":196.36},{"text":"Bow down","roma":"","zh":"包 黨","cue":"「따라와」之後的括號","sec":"最後副歌","type":"sing","rep":true,"t":219.42},{"text":"My skill","roma":"","zh":"麥 斯奇兒","cue":"「지켜봐」之後的括號","type":"sing","rep":true,"t":220.85},{"text":"Say wow","roma":"","zh":"誰 哇","cue":"「놀랄걸」之後的括號","type":"sing","rep":true,"t":222.26},{"text":"Get loud","roma":"","zh":"給特 勞德","cue":"「소리쳐」之後的括號","type":"sing","rep":true,"t":224.96},{"text":"My sound","roma":"","zh":"麥 桑德","cue":"「들어봐」之後的括號","type":"sing","rep":true,"t":226.41},{"text":"Upgrade","roma":"","zh":"阿普格雷德","cue":"「불러봐」之後的括號","type":"sing","rep":true,"t":227.82},{"text":"피어나","roma":"pieona","zh":"匹喔那","cue":"最後副歌「피어나」之後","type":"call","rep":true,"t":232.27},{"text":"Together","roma":"","zh":"兔給德","cue":"最後副歌「Together」之後","type":"call","rep":true,"t":238.56},{"text":"Girls!","roma":"","zh":"格爾斯！","cue":"最後一句","sec":"結尾","type":"sing","t":245.83}],"spicy":[{"text":"카리나! 지-젤!","roma":"karina! ji-jel!","zh":"卡里那！奇～傑爾！","cue":"開場第一拍","sec":"開頭","type":"call","t":3.1},{"text":"윈-터! 닝-닝!","roma":"win-teo! ning-ning!","zh":"溫～特！寧～寧！","cue":"成員唱「Uh Uh」之後","type":"call","t":6.48},{"text":"에스파!","roma":"aespa","zh":"誒斯怕！","cue":"成員唱「Too Spicy」之後","type":"call","t":8.48},{"text":"어림없지","roma":"eorimeopji","zh":"喔林喔吉","cue":"「But you won't」之後","sec":"第一段","type":"sing","t":13.24},{"text":"Sweet","roma":"","zh":"思維特","cue":"「맞혀봐」之後","type":"sing","t":14.3},{"text":"Freak","roma":"","zh":"夫利克","cue":"「또는」之後","type":"sing","t":15.38},{"text":"(I see)","roma":"","zh":"（艾 西）","cue":"「What's hiding underneath」之後","type":"sing","t":18.39},{"text":"No No","roma":"","zh":"喏 喏","cue":"「You won't get it」之前","type":"sing","t":24.73},{"text":"I say","roma":"","zh":"艾 誰","cue":"預副歌開頭","sec":"預副歌","type":"sing","t":26.44},{"text":"(Mine)","roma":"","zh":"（麥恩）","cue":"「You'll be mine」之後","type":"sing","t":30.73},{"text":"(Line Line Line)","roma":"","zh":"（萊恩 ×3）","cue":"「borderline」之後","type":"sing","t":34.16},{"text":"DAY","roma":"","zh":"爹","cue":"「널 따분하게 했던 Every day」之後","type":"call","t":37.61},{"text":"PLAY","roma":"","zh":"普雷","cue":"「흥미로운 덫을 던져줄게」之後","type":"call","t":39.5},{"text":"Just right now","roma":"","zh":"賈斯特 瑞特 腦","cue":"「뛰어들어 봐」之後","type":"sing","t":40.73},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「'Cause I'm too Spicy for your heart」之後","sec":"副歌","type":"call","t":44.7},{"text":"I'm too Spicy","roma":"","zh":"愛姆 兔 斯拜西","cue":"「심장을 파고들어 넌」之後","type":"sing","t":48.84},{"text":"바로 그 순간","roma":"baro geu sungan","zh":"怕囉 個 孫乾","cue":"「번지는 자극 속에 넌」之後","type":"sing","t":52.93},{"text":"too too","roma":"","zh":"兔 兔","cue":"「I'm too Spicy」之後","type":"sing","t":58.28},{"text":"HEY","roma":"","zh":"嘿","cue":"「Don't Stop 겁내지 마」之後","type":"call","t":62.42},{"text":"Bang Bang","roma":"","zh":"棒 棒","cue":"「외쳐봐」之前","type":"sing","t":62.85},{"text":"Spicy","roma":"","zh":"斯拜西","cue":"「I'm too」之後","type":"sing","t":65.05},{"text":"HEY","roma":"","zh":"嘿","cue":"「Don't Stop 용기 내 봐」之後","type":"call","t":70.6},{"text":"Next step, Myself","roma":"","zh":"內克斯 斯得普 麥賽爾夫","cue":"「Don't Stop 용기 내 봐」之後","type":"sing","t":71.19},{"text":"too too","roma":"","zh":"兔 兔","cue":"「Too Spicy」之後","type":"sing","t":75.03},{"text":"SEE","roma":"","zh":"西","cue":"「Tell me what you see」之後","sec":"第二段","type":"call","t":77.54},{"text":"ME","roma":"","zh":"密","cue":"「When you look at me」之後","type":"call","t":78.6},{"text":"Move","roma":"","zh":"木夫","cue":"「기세가 다른」之後","type":"sing","t":81.4},{"text":"Groove","roma":"","zh":"格魯夫","cue":"「널 압도하는」之後","type":"sing","t":82.4},{"text":"Don't chase me","roma":"","zh":"冬特 切斯 密","cue":"第二段","type":"sing","t":85.34},{"text":"Erase me","roma":"","zh":"依瑞斯 密","cue":"「멀리 달아나」之前","type":"sing","t":87.36},{"text":"So bad","roma":"","zh":"搜 貝德","cue":"「원래부터 Bad I'm」之後","type":"sing","t":93.05},{"text":"(Mine)","roma":"","zh":"（麥恩）","cue":"「Call you mine」之後","type":"sing","t":97.48},{"text":"(Line Line Line)","roma":"","zh":"（萊恩 ×3）","cue":"「borderline」之後","type":"sing","t":100.94},{"text":"DAY","roma":"","zh":"爹","cue":"「늘 뻔하기만 했던 Every day」之後","type":"call","t":104.13},{"text":"PLAY","roma":"","zh":"普雷","cue":"「이제 그만 Rule을 벗어날 때」之後","type":"call","t":106.13},{"text":"Just right now","roma":"","zh":"賈斯特 瑞特 腦","cue":"「어렵지 않아」之後","type":"sing","t":107.43},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"副歌重複「for your heart」之後","sec":"副歌重複","type":"call","rep":true,"t":111.45},{"text":"I'm too Spicy","roma":"","zh":"愛姆 兔 斯拜西","cue":"「심장을 파고들어 넌」之後","type":"sing","rep":true,"t":115.48},{"text":"바로 그 순간","roma":"baro geu sungan","zh":"怕囉 個 孫乾","cue":"「번지는 자극 속에 넌」之後","type":"sing","rep":true,"t":119.79},{"text":"too too","roma":"","zh":"兔 兔","cue":"「Too Spicy」之後","type":"sing","rep":true,"t":124.98},{"text":"다음다음다음","roma":"daeumdaeumdaeum","zh":"他嗯 他嗯 他嗯","cue":"「좀 더 강도를 높여」之後","sec":"橋段","type":"sing","t":130.41},{"text":"Wow Wow Wow","roma":"","zh":"哇 哇 哇","cue":"「우린 한계를 앞서」之後","type":"sing","t":138.68},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「That's Right 'Cause I'm too Spicy for your heart」之後","sec":"副歌","type":"call","t":144.8},{"text":"I'm too Spicy","roma":"","zh":"愛姆 兔 斯拜西","cue":"「새로운 도전 끝에 넌」之後","type":"sing","t":148.86},{"text":"지금 이 순간","roma":"jigeum i sungan","zh":"期跟 一 孫乾","cue":"「변화할 시간이야 넌」之後","type":"sing","t":153.11},{"text":"too too","roma":"","zh":"兔 兔","cue":"「I'm too Spicy」之後","type":"sing","t":158.49},{"text":"HEY","roma":"","zh":"嘿","cue":"副歌重複「Don't Stop 겁내지 마」之後","sec":"再一次","type":"call","rep":true,"t":162.64},{"text":"Bang Bang","roma":"","zh":"棒 棒","cue":"「외쳐봐」之前","type":"sing","rep":true,"t":163.04},{"text":"Spicy","roma":"","zh":"斯拜西","cue":"「I'm too」之後","type":"sing","rep":true,"t":165.15},{"text":"HEY","roma":"","zh":"嘿","cue":"「Don't Stop 용기 내 봐」之後","type":"call","rep":true,"t":170.88},{"text":"Next step, Myself","roma":"","zh":"內克斯 斯得普 麥賽爾夫","cue":"「Don't Stop 용기 내 봐」之後","type":"sing","rep":true,"t":171.35},{"text":"too too","roma":"","zh":"兔 兔","cue":"最後","sec":"結尾","type":"sing","t":191.89}],"savage":[{"text":"너 너","roma":"neo neo","zh":"諾 諾","cue":"「두렵지 않아」之後","sec":"第一段","type":"sing","t":19.42},{"text":"fake on me","roma":"","zh":"飛克 翁 密","cue":"「날 밀어 넣어 Deep」之後","type":"sing","t":23.06},{"text":"Fake on me","roma":"","zh":"飛克 翁 密","cue":"「몰아넣어」之後","type":"sing","t":26.56},{"text":"æ","roma":"ae","zh":"誒","cue":"「싸늘한 관중 무너져」之後","type":"sing","t":32.79},{"text":"Say No!","roma":"","zh":"誰 喏！","cue":"「더는 널 못 참아」之後","type":"sing","t":34.08},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「두고 봐 난 좀」之後","type":"sing","t":36.59},{"text":"한 Play","roma":"han play","zh":"憨 普雷","cue":"「너의 Dirty」之後","type":"sing","t":38.78},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「I'm a」之後","type":"sing","t":48.72},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「I'm a Savage 널 부셔 깨 줄게 Oh」之後","type":"call","t":54.25},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「I'm a Savage 널 짓밟아 줄게 Oh」之後","type":"call","t":60.91},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"副歌開頭","sec":"副歌","type":"sing","t":61.68},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"接著","type":"sing","t":62.87},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「아님 난 더」之後","type":"sing","t":66.92},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"再一次","type":"sing","t":68.12},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"接著","type":"sing","t":69.26},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「Now I'm a」之後","type":"sing","t":73.89},{"text":"Gimme gimme now","roma":"","zh":"給米 給米 腦","cue":"副歌後半","type":"sing","t":74.78},{"text":"Gimme gimme now","roma":"","zh":"給米 給米 腦","cue":"接著","type":"sing","t":75.91},{"text":"Algorithm","roma":"","zh":"阿爾勾里森","cue":"「네 약점」之後","type":"sing","t":79.65},{"text":"김이 김이 나","roma":"gimi gimi na","zh":"給咪 給咪 那","cue":"再一次","type":"sing","t":81.2},{"text":"김이 김이 나","roma":"gimi gimi na","zh":"給咪 給咪 那","cue":"接著","type":"sing","t":82.41},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「꺼져」之後","type":"sing","t":86.56},{"text":"광야로 Game in","roma":"gwangyaro game in","zh":"光呀囉 給姆 因","cue":"「I'm going」之後","sec":"第二段","type":"sing","t":104.49},{"text":"Trick","roma":"","zh":"崔克","cue":"「회심찬 네」之後","type":"sing","t":109.5},{"text":"광야로 Game in","roma":"gwangyaro game in","zh":"光呀囉 給姆 因","cue":"「We gone」之後","type":"sing","t":110.85},{"text":"펀치","roma":"peonchi","zh":"朋七","cue":"「인정사정 볼 것 없는」之後","type":"sing","t":116.54},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「그것 봐 난 좀」之後","type":"sing","t":118.29},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「Make It break it I'm a」之後","type":"sing","t":130.31},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「I'm a Savage 널 부셔 깨 줄게 Oh」之後","type":"call","t":135.94},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「I'm a Savage 널 짓밟아 줄게 Oh」之後","type":"call","t":142.98},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"副歌開頭","sec":"副歌重複","type":"sing","rep":true,"t":143.24},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"接著","type":"sing","rep":true,"t":144.48},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「아님 난 더」之後","type":"sing","rep":true,"t":148.54},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"再一次","type":"sing","rep":true,"t":149.74},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"接著","type":"sing","rep":true,"t":151.01},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「Now I'm a」之後","type":"sing","rep":true,"t":155.5},{"text":"Gimme gimme now","roma":"","zh":"給米 給米 腦","cue":"副歌後半","type":"sing","rep":true,"t":156.31},{"text":"Gimme gimme now","roma":"","zh":"給米 給米 腦","cue":"接著","type":"sing","rep":true,"t":157.45},{"text":"Algorithm","roma":"","zh":"阿爾勾里森","cue":"「네 약점」之後","type":"sing","rep":true,"t":161.29},{"text":"김이 김이 나","roma":"gimi gimi na","zh":"給咪 給咪 那","cue":"再一次","type":"sing","rep":true,"t":162.79},{"text":"김이 김이 나","roma":"gimi gimi na","zh":"給咪 給咪 那","cue":"接著","type":"sing","rep":true,"t":164.11},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「꺼져」之後","type":"sing","rep":true,"t":168.13},{"text":"My nævis we love U","roma":"","zh":"麥 內維斯 威 拉夫 U","cue":"「위기에 빠진 날 지켜준 건 너였어」之後","sec":"橋段","type":"sing","t":174.88},{"text":"My nævis we love U","roma":"","zh":"麥 內維斯 威 拉夫 U","cue":"「I know your sacrifices Oh」之後","type":"sing","t":188.07},{"text":"카리나! 지젤! 윈터! 닝닝!","roma":"karina! jijel! winteo! ningning!","zh":"卡里那！奇傑爾！溫特！寧寧！","cue":"橋段後第一個「Savage」之後","type":"call","t":200.54},{"text":"카리나! 지젤! 윈터! 닝닝!","roma":"karina! jijel! winteo! ningning!","zh":"卡里那！奇傑爾！溫特！寧寧！","cue":"第二個「Savage」之後","type":"call","t":207.18},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"副歌開頭","sec":"最後副歌","type":"sing","rep":true,"t":211.9},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"接著","type":"sing","rep":true,"t":213.09},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「아님 난 더」之後","type":"sing","rep":true,"t":217.18},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"再一次","type":"sing","rep":true,"t":218.43},{"text":"Get me get me now","roma":"","zh":"給特 密 給特 密 腦","cue":"接著","type":"sing","rep":true,"t":219.46},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「Now I'm a」之後","type":"sing","rep":true,"t":224.04},{"text":"Gimme gimme now","roma":"","zh":"給米 給米 腦","cue":"副歌後半","type":"sing","rep":true,"t":224.94},{"text":"Gimme gimme now","roma":"","zh":"給米 給米 腦","cue":"接著","type":"sing","rep":true,"t":226.15},{"text":"Algorithm","roma":"","zh":"阿爾勾里森","cue":"「네 약점」之後","type":"sing","rep":true,"t":229.91},{"text":"김이 김이 나","roma":"gimi gimi na","zh":"給咪 給咪 那","cue":"再一次","type":"sing","rep":true,"t":231.41},{"text":"김이 김이 나","roma":"gimi gimi na","zh":"給咪 給咪 那","cue":"接著","type":"sing","rep":true,"t":232.56},{"text":"Savage","roma":"","zh":"薩維奇","cue":"「꺼져」之後","type":"sing","rep":true,"t":236.77}],"blackmamba":[{"text":"1, 2, 3, Hey!","roma":"","zh":"萬、兔、樹，嘿！","cue":"開場","sec":"開場","type":"call","t":0.5},{"text":"에스파! 카리나! 지젤! 윈터! 닝닝! 에스파! 블! 랙! 맘! 바!","roma":"aespa! karina! jijel! winteo! ningning! aespa! beul! raek! mam! ba!","zh":"誒斯怕！卡里那！奇傑爾！溫特！寧寧！誒斯怕！布！雷克！嗎姆！吧！","cue":"開場「1 2 3, Hey」之後","type":"call","t":10.43},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「끊임없이 말을 걸어주는 나의 에스파」之後","type":"call","t":18.63},{"text":"FLAT","roma":"","zh":"弗拉特","cue":"「You're in the FLAT」之後","type":"call","t":29.82},{"text":"Black Mamba","roma":"","zh":"布萊克 曼巴","cue":"「널 유혹해 삼킨 건」之後","sec":"第一段","type":"sing","t":44.99},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"第一個「Ma Ma Ma Mamba」之後","sec":"副歌","type":"call","t":50.03},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"第二個「Ma Ma Ma Mamba」之後","type":"call","t":55.47},{"text":"(Aya ya ya ya ya ya)","roma":"","zh":"（啊呀 呀呀呀呀呀）","cue":"「떠돌고 있어」之後","type":"sing","t":59.39},{"text":"(Aya ya ya ya ya ya)","roma":"","zh":"（啊呀 呀呀呀呀呀）","cue":"「찾고 싶어」之後","type":"sing","t":64.57},{"text":"못해","roma":"mothae","zh":"莫貼","cue":"「이기지 못해」之後","sec":"第二段","type":"call","t":77.5},{"text":"없어","roma":"eopseo","zh":"喔普搜","cue":"「둘이 될 수 없어」之後","type":"call","t":88.21},{"text":"Black Mamba","roma":"","zh":"布萊克 曼巴","cue":"「모든 걸 삼켜버릴」之後","sec":"","type":"sing","t":103.63},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"副歌重複：第一個「Ma Ma Ma Mamba」之後","sec":"副歌重複","type":"call","t":128.55},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"第二個「Ma Ma Ma Mamba」之後","type":"call","t":133.97},{"text":"(Aya ya ya ya ya ya)","roma":"","zh":"（啊呀 呀呀呀呀呀）","cue":"「떠돌고 있어」之後","type":"sing","t":137.6},{"text":"(Aya ya ya ya ya ya)","roma":"","zh":"（啊呀 呀呀呀呀呀）","cue":"「질 수 없어」之後","type":"sing","t":143.06},{"text":"Black Mamba","roma":"","zh":"布萊克 曼巴","cue":"最後「모든 걸 삼켜버릴」之後","sec":"","type":"sing","t":168.59},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Ma Ma Ma Mamba」之後","sec":"再一次","type":"call","rep":true,"t":173.8},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Ma Ma Ma Mamba」之後","type":"call","rep":true,"t":179.1},{"text":"(Aya ya ya ya ya ya)","roma":"","zh":"（啊呀 呀呀呀呀呀）","cue":"「넌 광야를 떠돌고 있어」之後","type":"sing","rep":true,"t":183.05},{"text":"(Aya ya ya ya ya ya)","roma":"","zh":"（啊呀 呀呀呀呀呀）","cue":"「난 질 수 없어」之後","type":"sing","rep":true,"t":188.42}],"thirsty":[{"text":"카리나 지-젤 윈-터 닝-닝","roma":"karina ji-jel win-teo ning-ning","zh":"卡里那 奇～傑爾 溫～特 寧～寧","cue":"開頭「Yeah Yeah」之後","sec":"開頭","type":"call","t":7.04},{"text":"Ah-Ah","roma":"","zh":"啊啊","cue":"「맑게 개다 흐려도」之後","sec":"第一段","type":"sing","t":43.62},{"text":"Ah-Ah","roma":"","zh":"啊啊","cue":"「웃는 너는」之後","type":"sing","t":45.12},{"text":"Thirsty","roma":"","zh":"色斯踢","cue":"副歌「너는 닿을수록」之後","sec":"副歌","type":"sing","t":49.78},{"text":"Thirsty","roma":"","zh":"色斯踢","cue":"「분명 가득한데」之後","type":"sing","t":53.01},{"text":"Sip sip sipping all night","roma":"","zh":"希普 希普 希品 歐 奈特","cue":"副歌","type":"sing","t":55.88},{"text":"더 Deep deep deep in all night","roma":"","zh":"德 滴普 滴普 滴普 因 歐 奈特","cue":"接著","type":"sing","t":58.0},{"text":"Sip sip sipping all night","roma":"","zh":"希普 希普 希品 歐 奈特","cue":"再一次","type":"sing","t":68.39},{"text":"더 Deep deep deep in all night","roma":"","zh":"德 滴普 滴普 滴普 因 歐 奈特","cue":"接著","type":"sing","t":70.3},{"text":"Ah-Ah","roma":"","zh":"啊啊","cue":"「부푼 맘이 난 가끔」之後","sec":"第二段","type":"sing","t":93.12},{"text":"Ah-Ah","roma":"","zh":"啊啊","cue":"「미울 만큼」之後","type":"sing","t":94.75},{"text":"Thirsty","roma":"","zh":"色斯踢","cue":"「do boy? 너는 닿을수록」之後","sec":"再一次","type":"sing","rep":true,"t":99.6},{"text":"Thirsty","roma":"","zh":"色斯踢","cue":"「너는 닿을수록 분명 가득한데」之後","type":"sing","rep":true,"t":102.6},{"text":"Sip sip sipping all night","roma":"","zh":"希普 希普 希品 歐 奈特","cue":"「I got you boy」之後","type":"sing","rep":true,"t":105.33},{"text":"더 Deep deep deep in all night","roma":"","zh":"德 滴普 滴普 滴普 因 歐 奈特","cue":"「I got you boy」之後","type":"sing","rep":true,"t":107.55},{"text":"Sip sip sipping all night","roma":"","zh":"希普 希普 希品 歐 奈特","cue":"「맘 끝까지 알고 싶어져」之後","type":"sing","rep":true,"t":117.75},{"text":"더 Deep deep deep in all night","roma":"","zh":"德 滴普 滴普 滴普 因 歐 奈特","cue":"「맘 끝까지 알고 싶어져」之後","type":"sing","rep":true,"t":119.92},{"text":"Sip sip sip sip","roma":"","zh":"希普 希普 希普 希普","cue":"橋段","sec":"橋段","type":"sing","t":130.25},{"text":"Sip sip sip","roma":"","zh":"希普 希普 希普","cue":"接著","type":"sing","t":133.19},{"text":"Thirsty","roma":"","zh":"色斯踢","cue":"「괜한 투정처럼」之後","sec":"副歌","type":"sing","t":151.79},{"text":"Thirsty","roma":"","zh":"色斯踢","cue":"「아니 사실인 걸」之後","type":"sing","t":154.69},{"text":"Sip sip sipping all night","roma":"","zh":"希普 希普 希品 歐 奈特","cue":"副歌","type":"sing","t":158.01},{"text":"더 Deep deep deep in all night","roma":"","zh":"德 滴普 滴普 滴普 因 歐 奈特","cue":"接著","type":"sing","t":160.28},{"text":"Sip sip sipping all night","roma":"","zh":"希普 希普 希品 歐 奈特","cue":"再一次","type":"sing","t":170.26},{"text":"더 Deep deep deep in all night","roma":"","zh":"德 滴普 滴普 滴普 因 歐 奈特","cue":"接著","type":"sing","t":172.78},{"text":"(I'll make you)","roma":"","zh":"（愛歐 妹克 由）","cue":"最後「Woah」之後","sec":"結尾","type":"sing","t":178.94},{"text":"(I'll make you)","roma":"","zh":"（愛歐 妹克 由）","cue":"再一次","type":"sing","t":181.34}],"kissntell":[{"text":"aespa! KISS N TELL!","roma":"aespa! kiss n tell!","zh":"誒斯怕！Kiss 恩 跌兒！","cue":"開場，第一句歌詞之前","sec":"開場","type":"call","t":8.88},{"text":"Girls talk","roma":"","zh":"格爾斯 拖克","cue":"「秘密の」之後","sec":"副歌","type":"sing","t":19.35},{"text":"Spicy","roma":"","zh":"斯拜西","cue":"「時々」之後","type":"sing","t":22.71},{"text":"Hush hush","roma":"","zh":"哈許 哈許","cue":"「打ち明けてよ」之後","type":"sing","t":26.95},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"「ねえ ほら Kiss n tell」之後","sec":"","type":"sing","t":32.21},{"text":"Dee da da dee ra","roma":"","zh":"滴 搭搭 滴 啦","cue":"接著","type":"sing","t":33.94},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"接著","type":"sing","t":36.02},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"「ねえ ほら Kiss n tell」之後","type":"sing","t":39.8},{"text":"Dee da da dee ra","roma":"","zh":"滴 搭搭 滴 啦","cue":"接著","type":"sing","t":41.48},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"接著","type":"sing","t":43.55},{"text":"味方だから","roma":"mikata dakara","zh":"咪卡塔 搭卡拉","cue":"「Mhm Don't forget」之後","sec":"第二段","type":"sing","t":69.07},{"text":"Girls talk","roma":"","zh":"格爾斯 拖克","cue":"「秘密の」之後","sec":"副歌","type":"sing","t":72.94},{"text":"Spicy","roma":"","zh":"斯拜西","cue":"「時々」之後","type":"sing","t":76.59},{"text":"Hush hush","roma":"","zh":"哈許 哈許","cue":"「打ち明けてよ」之後","type":"sing","t":80.34},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"「ねえ ほら Kiss n tell」之後","sec":"","type":"sing","t":85.44},{"text":"Dee da da dee ra","roma":"","zh":"滴 搭搭 滴 啦","cue":"接著","type":"sing","t":87.17},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"接著","type":"sing","t":89.28},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"「ねえ ほら Kiss n tell」之後","type":"sing","t":93.14},{"text":"Dee da da dee ra","roma":"","zh":"滴 搭搭 滴 啦","cue":"接著","type":"sing","t":94.81},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"接著","type":"sing","t":97.08},{"text":"Oh, I'm gonna shout it!","roma":"","zh":"喔 愛姆 咖那 小特 依特！","cue":"「強くなるもっと」之後","sec":"橋段","type":"sing","t":115.32},{"text":"Girls talk","roma":"","zh":"格爾斯 拖克","cue":"「秘密の」之後","sec":"最後副歌","type":"sing","t":127.88},{"text":"Spicy","roma":"","zh":"斯拜西","cue":"「時々」之後","type":"sing","t":131.12},{"text":"Hush hush","roma":"","zh":"哈許 哈許","cue":"「打ち明けてよ」之後","type":"sing","t":135.27},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"「ねえ ほら Kiss n tell」之後","sec":"","type":"sing","t":140.83},{"text":"Dee da da dee ra","roma":"","zh":"滴 搭搭 滴 啦","cue":"接著","type":"sing","t":142.49},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"接著","type":"sing","t":144.52},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"「ねえ ほら Kiss n tell」之後","type":"sing","t":148.3},{"text":"Dee da da dee ra","roma":"","zh":"滴 搭搭 滴 啦","cue":"接著","type":"sing","t":150.03},{"text":"Dee da da dee","roma":"","zh":"滴 搭搭 滴","cue":"接著","type":"sing","t":152.26},{"text":"（歡呼）KISS N TELL!","roma":"kiss n tell!","zh":"尖叫後喊：Kiss 恩 跌兒！","cue":"最後一句「I wanna kiss n tell」之前，先歡呼","sec":"結尾","type":"call","t":155.3},{"text":"KI! SS! N! TELL!","roma":"","zh":"Ki！S！恩！跌兒！","cue":"接著，一個音節一喊","type":"call","t":160.8},{"text":"aespa!","roma":"aespa!","zh":"誒斯怕！","cue":"再接著","type":"call","t":165.8}],"hotmess":[{"text":"Listen up","roma":"","zh":"里森 阿普","cue":"「息吹きかけて」之後","sec":"第一段","type":"sing","t":21.03},{"text":"Fill it up","roma":"","zh":"菲兒 依特 阿普","cue":"「とびきり“らしさ”で」之後","type":"sing","t":24.3},{"text":"Yuh!","roma":"","zh":"呀！","cue":"「I'm a troublemaker, troublemaker」之後","type":"call","t":29.0},{"text":"(Ahhh)","roma":"","zh":"（啊～）","cue":"「I got … your attention」中間","type":"sing","t":30.95},{"text":"loud!","roma":"","zh":"勞德！","cue":"「Sing loud」之後","type":"call","t":34.11},{"text":"loud!","roma":"","zh":"勞德！","cue":"第二個「loud」之後","type":"call","t":35.23},{"text":"blind!","roma":"","zh":"布萊恩德！","cue":"「Open your blind」之後","type":"call","t":40.53},{"text":"mind!","roma":"","zh":"麥恩德！","cue":"「mind」之後","type":"call","t":41.42},{"text":"(Okay)","roma":"","zh":"（歐K）","cue":"「どんな形でも Okay」之後","sec":"預副歌","type":"sing","t":47.33},{"text":"hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"第一個「I'm a」之後","sec":"副歌","type":"sing","t":56.5},{"text":"hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"第二個「I'm a」之後","type":"sing","t":62.54},{"text":"(Hwi Hwi)","roma":"","zh":"（呼一 呼一）","cue":"「I can take you to MY WORLD」之後","type":"sing","t":68.09},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":69.55},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":71.01},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the best」之後","type":"sing","t":72.83},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":75.36},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":76.98},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「And now my turn」之後","type":"sing","t":78.65},{"text":"hot mess","roma":"","zh":"哈特 妹斯","cue":"「Yeah, I'm a」之後","type":"sing","t":82.2},{"text":"mind!","roma":"","zh":"麥恩德！","cue":"「I'll blow your mind」之後","sec":"第二段","type":"call","t":99.46},{"text":"time!","roma":"","zh":"胎姆！","cue":"「like all the time」之後","type":"call","t":100.98},{"text":"Now","roma":"","zh":"腦","cue":"「Now」之後","type":"call","t":104.75},{"text":"right","roma":"","zh":"瑞特","cue":"「that's right」之後","type":"call","t":106.72},{"text":"(Okay)","roma":"","zh":"（歐K）","cue":"「どんな形でも Okay」之後","sec":"預副歌重複","type":"sing","rep":true,"t":113.23},{"text":"hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"第一個「I'm a」之後","type":"sing","rep":true,"t":122.51},{"text":"hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"第二個「I'm a」之後","type":"sing","rep":true,"t":128.54},{"text":"(Hwi Hwi)","roma":"","zh":"（呼一 呼一）","cue":"「I can take you to MY WORLD」之後","type":"sing","rep":true,"t":135.37},{"text":"hot hot","roma":"","zh":"哈特 哈特","cue":"「Make it」之後","sec":"橋段","type":"sing","t":150.24},{"text":"hot hot","roma":"","zh":"哈特 哈特","cue":"「Make it」之後","type":"sing","t":151.45},{"text":"hot hot","roma":"","zh":"哈特 哈特","cue":"「Make it」之後","type":"sing","t":153.25},{"text":"hot hot","roma":"","zh":"哈特 哈特","cue":"「Make it」之後","type":"sing","t":154.44},{"text":"hot hot","roma":"","zh":"哈特 哈特","cue":"「Make it」之後","type":"sing","t":156.29},{"text":"hot hot","roma":"","zh":"哈特 哈特","cue":"「Make it」之後","type":"sing","t":157.62},{"text":"hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"「Ah Ooh Iʼm a」之後","sec":"再一次","type":"sing","rep":true,"t":161.38},{"text":"hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"「Never hesitate Iʼm a」之後","type":"sing","rep":true,"t":167.63},{"text":"(Hwi Hwi)","roma":"","zh":"（呼一 呼一）","cue":"「you to MY WORLD」之後","type":"sing","rep":true,"t":172.78},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","sec":"最後副歌","type":"sing","t":174.5},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":176.08},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the best」之後","type":"sing","t":177.46},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":180.47},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「I am the one」之後","type":"sing","t":181.99},{"text":"(Hot)","roma":"","zh":"（哈特）","cue":"「And now my turn」之後","type":"sing","t":183.74},{"text":"hot mess","roma":"","zh":"哈特 妹斯","cue":"「Yeah, I'm a」之後","type":"sing","t":184.69},{"text":"Hot mess, hot mess","roma":"","zh":"哈特 妹斯 ×2","cue":"最後","sec":"結尾","type":"sing","t":195.69}],"nextlevel":[{"text":"카리나! 지젤! 윈터! 닝닝! 넥스트! 레벨!","roma":"karina! jijel! winteo! ningning! nekseuteu! rebel!","zh":"卡里那！奇傑爾！溫特！寧寧！內克斯特！勒貝爾！","cue":"前奏，「I'm on the Next Level」之前","sec":"前奏","type":"call","t":10.6},{"text":"제껴라 제껴라 제껴라","roma":"jekkyeora jekkyeora jekkyeora","zh":"賊叫拉 賊叫拉 賊叫拉","cue":"「위협에 맞서서」之後一起唱","sec":"第一段","type":"sing","t":32.9},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Woo-wee-woo-wee」之後","type":"call","t":37.6},{"text":"Black out","roma":"","zh":"布萊克 奧特","cue":"「상상도 못한」之後","type":"sing","t":39.4},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Too hot too hot」後的「Woo-wee-woo-wee」之後","type":"call","t":46.4},{"text":"놓쳐","roma":"nochyeo","zh":"諾秋","cue":"「맞잡은 손을」之後","type":"sing","t":48.3},{"text":"Next Level","roma":"","zh":"內克斯特 勒佛","cue":"副歌「저 너머의 문을 열어」之後","sec":"副歌","type":"sing","t":57},{"text":"Next Level","roma":"","zh":"內克斯特 勒佛","cue":"「널 결국엔 내가 부셔」之後","type":"sing","t":61.4},{"text":"제껴라 제껴라 제껴라","roma":"jekkyeora jekkyeora jekkyeora","zh":"賊叫拉 賊叫拉 賊叫拉","cue":"「Next Level」之後一起唱","type":"sing","t":67.6},{"text":"NU EVO","roma":"","zh":"紐 依沃","cue":"「I see the」之後","sec":"","type":"sing","t":79.2},{"text":"nævis","roma":"","zh":"內維斯","cue":"「That's my」之後","type":"sing","t":87.8},{"text":"nævis","roma":"","zh":"內維斯","cue":"「It's my」之後","type":"sing","t":88.86},{"text":"Work it work it work it out","roma":"","zh":"沃克依特 沃克依特 沃克依特 奧特","cue":"「Watch me while I work it out」之後","type":"sing","t":103.1},{"text":"æ!","roma":"ae","zh":"誒！","cue":"「nævis, Calling」之後，每句開頭","sec":"橋段","type":"sing","t":127.3},{"text":"æ!","roma":"ae","zh":"誒！","cue":"每句開頭","type":"sing","t":130.7},{"text":"æ!","roma":"ae","zh":"誒！","cue":"每句開頭","type":"sing","t":133.3},{"text":"æ, æ들을 불러봐","roma":"ae, aedeureul bulleobwa","zh":"誒，誒的熱 撲囉吧","cue":"「nævis 우리」之後","sec":"","type":"sing","t":160.3},{"text":"“P.O.S”를 열어봐","roma":"pi-o-eseu-reul yeoreobwa","zh":"P.O.S 了 喲囉吧","cue":"「aespa의 Next Level」之後","type":"sing","t":163.3},{"text":"Black Mamba","roma":"","zh":"布萊克 曼巴","cue":"「What's the name?」之後","type":"sing","t":168.8},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「What's the name? Black Mamba」後的「Woo-wee-woo-wee」之後","type":"call","t":174.4},{"text":"열어","roma":"yeoreo","zh":"喲囉","cue":"「결국 난 문을」之後","type":"sing","t":176.5},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「그 빛은 네겐 Fire (Too hot too hot)」後的「Woo-wee-woo-wee」之後","type":"call","t":183.2},{"text":"겠어","roma":"gesseo","zh":"給搜","cue":"「난 궁금해 미치」之後","type":"sing","t":185.4},{"text":"Next Level","roma":"","zh":"內克斯特 勒佛","cue":"副歌「저 너머의 문을 열어」之後","sec":"副歌","type":"sing","t":193.9},{"text":"Next Level","roma":"","zh":"內克斯特 勒佛","cue":"「널 결국엔 내가 부셔」之後","type":"sing","t":198.9},{"text":"제껴라 제껴라 제껴라","roma":"jekkyeora jekkyeora jekkyeora","zh":"賊叫拉 賊叫拉 賊叫拉","cue":"「Next Level」之後一起唱","type":"sing","t":204.9},{"text":"Next Level","roma":"","zh":"內克斯特 勒佛","cue":"「더 강해져 자유롭게」之後","sec":"最後副歌","type":"sing","t":211.5,"rep":true},{"text":"Next Level","roma":"","zh":"內克斯特 勒佛","cue":"「난 광야의 내가 아냐」之後","type":"sing","t":216.5,"rep":true},{"text":"제껴라 제껴라 제껴라","roma":"jekkyeora jekkyeora jekkyeora","zh":"賊叫拉 賊叫拉 賊叫拉","cue":"最後「Next Level」之後一起唱","type":"sing","t":222.4,"rep":true}],"supernova":[{"text":"Look at me go","roma":"","zh":"路克 欸特 咪 夠","cue":"「Look at me go」之後跟著重複","sec":"開頭","type":"call","t":11.6},{"text":"재미 좀 볼","roma":"jaemi jom bol","zh":"切咪 窘 播","cue":"「재미 좀 볼」之後跟著重複","type":"call","t":13.5},{"text":"So hot hot","roma":"","zh":"搜 哈 哈","cue":"「빛의 Core」之後一起唱","type":"sing","t":15.4},{"text":"hot hot hot hot","roma":"","zh":"哈 哈 哈 哈","cue":"「So hot hot」之後連喊","type":"call","t":16.6},{"text":"너 누구야","roma":"neo nuguya","zh":"諾 努咕呀","cue":"「날 닮은 너」之後一起唱","type":"sing","t":24.9},{"text":"Oh Ay","roma":"","zh":"歐 欸","cue":"「사건은 다가와 Ah」之後","sec":"第一段","type":"sing","t":28.3},{"text":"Oh Ay","roma":"","zh":"歐 欸","cue":"「거세게 커져가 Ah」之後","type":"sing","t":30.3},{"text":"bomb","roma":"","zh":"巴姆","cue":"「That tick that tick tick」之後","type":"sing","t":32.5},{"text":"bomb","roma":"","zh":"巴姆","cue":"「That tick that tick tick」之後","type":"sing","t":34.5},{"text":"Su su su Supernova","roma":"","zh":"蘇 蘇 蘇 蘇破諾娃","cue":"「지금 내 안에선」之後一起唱","type":"sing","t":40.8},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"副歌「Nova」之後","sec":"副歌","type":"call","t":43.7},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Can't stop hyperstellar」之後","type":"call","t":47.8},{"text":"Supernova","roma":"","zh":"蘇破諾娃","cue":"「불러낸 내 우주를 봐 봐」之後","type":"sing","t":56.6},{"text":"bang","roma":"","zh":"棒","cue":"「Ah Body」之後","type":"sing","t":61.9},{"text":"bang bang bang bang","roma":"","zh":"棒 棒 棒 棒","cue":"「Ah Body bang」之後連喊","type":"call","t":62.9},{"text":"Oh Ay","roma":"","zh":"歐 欸","cue":"「질문은 계속돼 Ah」之後","sec":"第二段","type":"sing","t":84.3},{"text":"Oh Ay","roma":"","zh":"歐 欸","cue":"「우린 어디서 왔나」之後","type":"sing","t":86.4},{"text":"Su su su Supernova","roma":"","zh":"蘇 蘇 蘇 蘇破諾娃","cue":"「느껴 내 안에선」之後一起唱","type":"sing","t":88.9},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"副歌「Nova」之後","sec":"副歌重複","type":"call","t":91.8,"rep":true},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Can't stop hyperstellar」之後","type":"call","t":95.8,"rep":true},{"text":"Supernova","roma":"","zh":"蘇破諾娃","cue":"「불러낸 내 우주를 봐 봐」之後","type":"sing","t":104.6,"rep":true},{"text":"너를 만나","roma":"neoreul manna","zh":"諾魯 滿那","cue":"「무한 속의」之後一起唱","sec":"橋段","type":"sing","t":117.9},{"text":"bang bang","roma":"","zh":"棒 棒","cue":"「It's about to」之後","type":"sing","t":119.8},{"text":"Su su su Supernova","roma":"","zh":"蘇 蘇 蘇 蘇破諾娃","cue":"「Don't forget my name」之後","type":"sing","t":125},{"text":"사건은 다가와 Ah Oh Ay","roma":"sageoneun dagawa ah oh ay","zh":"撒狗能 他嘎哇 啊 歐 欸","cue":"舞蹈 break：全場一起唱","sec":"舞蹈 break","type":"sing","t":127},{"text":"거세게 커져가 Ah Oh Ay","roma":"geosege keojyeoga ah oh ay","zh":"勾誰給 叩糾嘎 啊 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":129},{"text":"질문은 계속돼 Ah Oh Ay","roma":"jilmuneun gyesokdwae ah oh ay","zh":"雞兒木能 K搜對 啊 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":130.95},{"text":"우린 어디서 왔나 Oh Ay","roma":"urin eodiseo wanna oh ay","zh":"烏林 喔低搜 王那 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":133},{"text":"사건은 다가와 Ah Oh Ay","roma":"sageoneun dagawa ah oh ay","zh":"撒狗能 他嘎哇 啊 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":134.9},{"text":"거세게 커져가 Ah Oh Ay","roma":"geosege keojyeoga ah oh ay","zh":"勾誰給 叩糾嘎 啊 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":137.05},{"text":"Tell me, tell me, tell me Oh Ay","roma":"","zh":"跌密 跌密 跌密 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":138.95},{"text":"우린 어디서 왔나 Oh Ay","roma":"urin eodiseo wanna oh ay","zh":"烏林 喔低搜 王那 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":141.05},{"text":"우린 어디서 왔나 Oh Ay","roma":"urin eodiseo wanna oh ay","zh":"烏林 喔低搜 王那 歐 欸","cue":"舞蹈 break：全場一起唱","type":"sing","t":143.05},{"text":"(Nova)","roma":"","zh":"諾娃","cue":"最後副歌「Nova」之後跟著回","sec":"最後副歌","type":"sing","t":147.6},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Can't stop hyperstellar」之後","type":"call","t":151.9},{"text":"Super (Hey) nova (Ha)","roma":"","zh":"蘇破（嘿）諾娃（哈）","cue":"「불러낸 내 우주를 봐 봐」之後","type":"sing","t":160.7},{"text":"사건은 다가와 Ah Oh Ay","roma":"sageoneun dagawa ah oh ay","zh":"撒狗能 他嘎哇 啊 歐 欸","cue":"尾段：全場一起唱","sec":"尾段","type":"sing","t":163.1},{"text":"거세게 커져가 Ah Oh Ay","roma":"geosege keojyeoga ah oh ay","zh":"勾誰給 叩糾嘎 啊 歐 欸","cue":"尾段：全場一起唱","type":"sing","t":165.05},{"text":"질문은 계속돼 Ah Oh Ay","roma":"jilmuneun gyesokdwae ah oh ay","zh":"雞兒木能 K搜對 啊 歐 欸","cue":"尾段：全場一起唱","type":"sing","t":167},{"text":"우린 어디서 왔나 Oh Ay","roma":"urin eodiseo wanna oh ay","zh":"烏林 喔低搜 王那 歐 欸","cue":"尾段：全場一起唱","type":"sing","t":169.1},{"text":"사건은 다가와 Ah Oh Ay","roma":"sageoneun dagawa ah oh ay","zh":"撒狗能 他嘎哇 啊 歐 欸","cue":"尾段：全場一起唱","type":"sing","t":171.1},{"text":"거세게 커져가 Ah Oh Ay","roma":"geosege keojyeoga ah oh ay","zh":"勾誰給 叩糾嘎 啊 歐 欸","cue":"尾段：全場一起唱","type":"sing","t":173.2},{"text":"질문은 계속돼 Ah Oh Ay","roma":"jilmuneun gyesokdwae ah oh ay","zh":"雞兒木能 K搜對 啊 歐 欸","cue":"尾段：全場一起唱","type":"sing","t":175.1},{"text":"Supernova","roma":"","zh":"蘇破諾娃","cue":"最後一句","sec":"結尾","type":"sing","t":177.3}],"whiplash":[{"text":"Yeah!","roma":"","zh":"耶！","cue":"第一句「One look」之前","sec":"開頭","type":"call","t":7.1},{"text":"Whiplash","roma":"","zh":"威普拉許","cue":"「One look give 'em Whiplash」之後回喊","type":"call","t":9.36},{"text":"big flash","roma":"","zh":"比格 弗拉許","cue":"「Beat drop with a big flash」之後回喊","type":"call","t":11.44},{"text":"Think fast","roma":"","zh":"興克 法斯特","cue":"「집중해 좀 더 Think fast」之後回喊","type":"call","t":13.16},{"text":"did that","roma":"","zh":"迪 嘚特","cue":"「왜 이제야 Know I did that」之後","sec":"","type":"call","t":16.98},{"text":"been bad","roma":"","zh":"賓 貝德","cue":"「Day 1 know I been bad」之後","type":"call","t":18.88},{"text":"Can't touch that","roma":"","zh":"坑特 塔取 嘚特","cue":"「Can't touch that」之後","type":"call","t":22.6},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Under pressure, body sweating, Can you focus」之後","sec":"","type":"call","t":26.38},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「어디서나 거침없어 I'm the coldest」之後","type":"call","t":30.2},{"text":"Whiplash","roma":"","zh":"威普拉許","cue":"「One look give 'em Whiplash」之後回喊","sec":"副歌","type":"call","t":39.86},{"text":"big flash","roma":"","zh":"比格 弗拉許","cue":"「Beat drop with a big flash」之後回喊","type":"call","t":41.76},{"text":"Think fast","roma":"","zh":"興克 法斯特","cue":"「집중해 좀 더 Think fast」之後回喊","type":"call","t":43.64},{"text":"did that","roma":"","zh":"迪 嘚特","cue":"「왜 이제야 Know I did that」之後","type":"call","t":47.46},{"text":"been bad","roma":"","zh":"賓 貝德","cue":"「Day 1 know I been bad」之後","type":"call","t":49.36},{"text":"Can't touch that","roma":"","zh":"坑特 塔取 嘚特","cue":"「Can't touch that」之後","type":"call","t":53},{"text":"Whip-Whiplash Whip-Whiplash","roma":"","zh":"威普 威普拉許 ×2","cue":"副歌後一起唱","sec":"副歌後","type":"sing","t":54.82},{"text":"Whip-Whiplash Whip-Whiplash","roma":"","zh":"威普 威普拉許 ×2","cue":"副歌後一起唱","type":"sing","t":58.6},{"text":"Whip-Whiplash Whip-Whiplash","roma":"","zh":"威普 威普拉許 ×2","cue":"副歌後一起唱","type":"sing","t":62.3},{"text":"Whip-Whiplash","roma":"","zh":"威普 威普拉許","cue":"副歌後一起唱","type":"sing","t":66},{"text":"Fancy","roma":"","zh":"番西","cue":"第二段開頭","sec":"第二段","type":"sing","t":69.4},{"text":"flashy","roma":"","zh":"弗拉希","cue":"「It's glowing and it's」之後","type":"sing","t":74},{"text":"classy","roma":"","zh":"克拉希","cue":"「Keep it」之後","type":"sing","t":77.7},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「아닌척하지 Yeah」之後","sec":"","type":"call","t":84.18},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「Can you focus」之後","type":"call","t":87.36},{"text":"에스파","roma":"aespa","zh":"誒斯怕","cue":"「I'm the coldest」之後","type":"call","t":91.7},{"text":"gettable gettable","roma":"","zh":"給特波 給特波","cue":"「눈에 새긴 One time Unforgettable」之後","sec":"","type":"call","t":115.2},{"text":"Whiplash","roma":"","zh":"威普拉許","cue":"「One look give 'em Whiplash」之後回喊","sec":"副歌","type":"call","t":119.84},{"text":"big flash","roma":"","zh":"比格 弗拉許","cue":"「Beat drop with a big flash」之後回喊","type":"call","t":121.74},{"text":"Think fast","roma":"","zh":"興克 法斯特","cue":"「집중해 좀 더 Think fast」之後回喊","type":"call","t":123.64},{"text":"did that","roma":"","zh":"迪 嘚特","cue":"「왜 이제야 Know I did that」之後","type":"call","t":127.48},{"text":"been bad","roma":"","zh":"賓 貝德","cue":"「Day 1 know I been bad」之後","type":"call","t":129.36},{"text":"Can't touch that","roma":"","zh":"坑特 塔取 嘚特","cue":"「Can't touch that」之後","type":"call","t":133.1},{"t":149.0,"type":"call","text":"워어어어↗↗↗","roma":"wo-eo-eo-eo↗","zh":"喔～～～↗","cue":"「만들어갈 History」之後、最後副歌前"},{"text":"Whiplash","roma":"","zh":"威普拉許","cue":"「One look give 'em Whiplash」之後回喊","sec":"最後副歌","type":"call","t":152.2},{"text":"big flash","roma":"","zh":"比格 弗拉許","cue":"「Beat drop with a big flash」之後回喊","type":"call","t":154.12},{"text":"Move fast","roma":"","zh":"木夫 法斯特","cue":"「따라와 어서 Move fast」之後回喊（最後一輪改成 Move fast）","type":"call","t":156.04},{"text":"did that","roma":"","zh":"迪 嘚特","cue":"「왜 이제야 Know I did that」之後","type":"call","t":159.8},{"text":"been bad","roma":"","zh":"賓 貝德","cue":"「Day 1 know I been bad」之後","type":"call","t":161.74},{"text":"Can't touch that","roma":"","zh":"坑特 塔取 嘚特","cue":"「Can't touch that」之後","type":"call","t":165.48},{"text":"Whip-Whiplash Whip-Whiplash","roma":"","zh":"威普 威普拉許 ×2","cue":"最後一起唱","sec":"結尾","type":"sing","t":167},{"text":"Whip-Whiplash Whip-Whiplash","roma":"","zh":"威普 威普拉許 ×2","cue":"最後一起唱","type":"sing","t":170.9},{"text":"Whip-Whiplash Whip-Whiplash","roma":"","zh":"威普 威普拉許 ×2","cue":"最後一起唱","type":"sing","t":174.5},{"text":"Whip-Whiplash One look give 'em Whiplash","roma":"","zh":"威普 威普拉許　萬 路克 給姆 威普拉許","cue":"最後一句一起唱","type":"sing","t":178.5}]};
  var SYNC_OFF = {"lemonade":{"4Te-Gq1gPqA":[[0,23.1]],"83C3TZ4Zm_o":[[0,0]]},"wda":{"ubHipuUptEE":[[0,21.15],[156,-2.18]],"iTJSbJtS8MU":[[0,0]]},"kissntell":{"wbJtNN2Lcf8":[[0,15.17]],"inxzQt78lOk":[[0,0]]},"armageddon":{"b1OeeTxeRD8":[[0,24.83]],"nFYwcndNuOY":[[0,0]]},"drama":{"ZPw641z4PYw":[[0,18.21]],"D8VEhcPeSlc":[[0,0]]},"richman":{"iQTkkjhBth0":[[0,43.62],[159,53.76]],"5oQVTnq-UKk":[[0,0]]},"girls":{"6Bk5tol4BU4":[[0,11.46]],"dYRITmpFbJ4":[[0,0]]},"hotmess":{"cHc5uHoZZkI":[[0,10.43]],"2iK3ccCsI6s":[[0,0]]},"spicy":{"oPY3AfGoyYQ":[[0,27.42]],"Os_heh8vPfs":[[0,0]]},"savage":{"yWSnSq6TyTM":[[0,28.74]],"WPdWvnAAurg":[[0,0]]},"blackmamba":{"ZeerrnuLi5E":[[0,0]]},"dirtywork":{"M2WTUoy4y6E":[[0,0]]},"thirsty":{"K8P_p4j9T38":[[0,0]]}};
  ordered.forEach(function (s) {
    if (s.noOfficial || !SCORE[s.key]) return;
    s.events = SCORE[s.key];
    s.mode = "sync";
    var off = SYNC_OFF[s.key];
    s.videos.forEach(function (v) {
      if (off && off[v.id]) v.offsets = off[v.id];
      v.label = v.label.replace("（同步）", "");
    });
  });
  window.AESPA_SONGS = ordered;
})();
