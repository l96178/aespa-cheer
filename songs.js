/* aespa 應援練習：歌曲與應援資料
 * 內容來源：나무위키「aespa/응원법」（CC BY-NC-SA 2.0 KR，2026-11-29 版）：括號 [ ] 內＝粉絲自己喊（應援），粗體歌詞＝跟著一起唱（跟唱）。
 * 並與「aespa 東京巨蛋 應援法練習」整理頁交叉比對。
 * 同步歌曲的 t（秒）以「官方 MV」的時間軸為準；其他影片用 videos[].offsets 換算（影片時間 = MV 時間 + offset）。
 * type: call = 應援（自己喊）, sing = 跟唱（和成員一起唱）, cheer = 歡呼（不用念字）
 */
(function () {
  var ESPA = { text: "에스파", roma: "eseupa", zh: "誒斯怕" };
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
    S("「난 궁금해 미치」之後", "겠어", "getseo", "給搜", 185.4),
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
    C("開場，第一句歌詞之前", "1! 2! 3! 4! 카리나! 지젤! 윈터! 닝닝! 에스파! Dirty Work!", "1 2 3 4 · karina! jijel! winteo! ningning! eseupa! dirty work!", "1、2、3、4！卡里那！奇傑爾！溫特！寧寧！誒斯怕！德提沃克！"),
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

  var LEMON = ["I'll make it LEMONADE", "", "艾欧 妹克依特 檸檬內德"];
  var lemonade = [
    C("開場，第一句歌詞之前", "1! 2! 3! 4! 5! 에스파! LEMONADE!", "1 2 3 4 5 · eseupa! lemonade!", "1、2、3、4、5！誒斯怕！檸檬內德！"),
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
    C("開場，第一句歌詞之前", "aespa! KISS N TELL!", "eseupa! kiss n tell!", "誒斯怕！Kiss 恩 跌兒！"),
    S("副歌", "Girls talk … Spicy … Hush hush", "", "格爾斯 拖克 … 斯拜西 … 哈許 哈許"),
    S("「ねえ ほら Kiss n tell」之後（兩次）", DEE[0], DEE[1], DEE[2]),
    S("「Mhm Don't forget」之後", "味方だから", "mikata dakara", "咪卡塔 搭卡拉"),
    S("副歌", "Girls talk … Spicy … Hush hush", "", "格爾斯 拖克 … 斯拜西 … 哈許 哈許"),
    S("「ねえ ほら Kiss n tell」之後（兩次）", DEE[0], DEE[1], DEE[2]),
    S("「強くなるもっと」之後", "Oh, I'm gonna shout it!", "", "喔 愛姆 咖那 小特 依特！"),
    S("最後副歌", "Girls talk … Spicy … Hush hush … " + DEE[0], "", "格爾斯 拖克 … 滴 搭搭 滴"),
    C("最後一句「I wanna kiss n tell」之前，先歡呼", "（歡呼）KISS N TELL!", "kiss n tell!", "尖叫後喊：Kiss 恩 跌兒！"),
    C("接著，一個音節一喊", "KI! SS! N! TELL!", "", "Ki！S！恩！跌兒！"),
    C("再接著", "aespa!", "eseupa!", "誒斯怕！")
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
    C("「nævis on the REAL MY WORLD」之後、「Hold up!」之前", "에스파! 카리나! 지-젤! 윈-터! 닝-닝! 마-이! 에스파!", "eseupa! karina! ji-jel! win-teo! ning-ning! ma-i! eseupa!", "誒斯怕！卡里那！奇～傑爾！溫～特！寧～寧！MY！誒斯怕！"),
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
    C("開場「1 2 3, Hey」之後", "에스파! 카리나! 지젤! 윈터! 닝닝! 에스파! 블! 랙! 맘! 바!", "eseupa! karina! jijel! winteo! ningning! eseupa! beul! raek! mam! ba!", "誒斯怕！卡里那！奇傑爾！溫特！寧寧！誒斯怕！布！雷克！嗎姆！吧！"),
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
    { key: "armageddon", title: "Armageddon", tag: "2026 東京巨蛋開場曲", mode: "manual",
      videos: [V("b1OeeTxeRD8", "guide", "官方應援法影片"), V("nFYwcndNuOY", "mv", "官方 MV")],
      note: "最後一輪副歌＝橋段「Throw it back」之後那一輪。", events: armageddon },
    { key: "supernova", title: "Supernova", tag: "2026 東京巨蛋有唱", mode: "sync",
      videos: [
        V("t91MGUDoxYg", "guide", "官方應援法影片（同步）", [[0, 202.3], [123.8, 200.3]]),
        V("phuiiNCxRMg", "mv", "官方 MV（同步）", [[0, 0]])
      ],
      syncNote: "時間點以官方 MV（phuiiNCxRMg）為準；官方應援法影片前面約 3 分 20 秒是成員講解，歌曲從約 3:22 開始。",
      note: "尾段舞蹈 break（사건은 다가와 Ah Oh Ay 那一大段）全場一起唱。", events: supernova },
    { key: "whiplash", title: "Whiplash", tag: "2026 東京巨蛋有唱", mode: "sync",
      videos: [
        V("j5mggJGm7PY", "guide", "官方應援法影片（同步）", [[0, 89.51]]),
        V("jWQx2f-CErU", "mv", "官方 MV（同步）", [[0, 0]])
      ],
      syncNote: "時間點以官方 MV（jWQx2f-CErU）為準；官方應援法影片的歌曲從約 1:30 開始。",
      note: "每輪副歌回喊位置一樣，只有最後一輪把 Think fast 換成 Move fast。", events: whiplash },
    { key: "nextlevel", title: "Next Level", tag: "2026 東京巨蛋有唱", mode: "sync",
      videos: [
        V("B9Is5RIpeuI", "guide", "官方應援法影片（同步）", [[0, 28.1]]),
        V("4TWR90KJl84", "mv", "官方 MV（同步）", [[0, 0]])
      ],
      syncNote: "時間點以官方 MV（4TWR90KJl84）為準；官方應援法影片的歌曲從約 0:28 開始。",
      note: "開頭喊名字的順序：카리나 → 지젤 → 윈터 → 닝닝 → 넥스트 → 레벨。", events: nextLevel },
    { key: "dirtywork", title: "Dirty Work", tag: "2026 東京巨蛋有唱", mode: "manual",
      videos: [V("M2WTUoy4y6E", "mv", "官方 MV")],
      note: "YouTube 上沒找到 aespa／SM 官方的應援法影片，先放官方 MV。開頭「1 2 3 4」要用哪種語言念，來源沒有寫。", events: dirtyWork },
    { key: "richman", title: "Rich Man", tag: "2026 東京巨蛋有唱，節奏最難", mode: "manual",
      videos: [V("iQTkkjhBth0", "guide", "官方應援法影片"), V("5oQVTnq-UKk", "mv", "官方 MV")],
      note: "官方影片裡成員說「Imma carry myself」可以自由跟唱；「버릇、걸음、이름」那段節奏要很準。", events: richMan },
    { key: "drama", title: "Drama", tag: "2026 東京巨蛋有唱（接在 Girls 後的合體版）", mode: "manual",
      videos: [V("ZPw641z4PYw", "guide", "官方應援法影片"), V("D8VEhcPeSlc", "mv", "官方 MV")],
      events: drama },
    { key: "lemonade", title: "LEMONADE", tag: "2026 新專輯主打，很可能出現", mode: "manual",
      videos: [V("4Te-Gq1gPqA", "guide", "官方應援法影片"), V("83C3TZ4Zm_o", "mv", "官方 MV")],
      events: lemonade },
    { key: "wda", title: "WDA (Whole Different Animal)", tag: "2026 新專輯，很可能出現", mode: "manual",
      videos: [V("ubHipuUptEE", "guide", "官方應援法影片"), V("iTJSbJtS8MU", "mv", "官方 MV")],
      events: wda },
    { key: "kissntell", title: "KISS N TELL", tag: "日本最新單曲，在日本很可能唱", mode: "manual",
      videos: [V("wbJtNN2Lcf8", "guide", "官方應援法影片"), V("inxzQt78lOk", "mv", "官方 MV")],
      note: "나무위키把團名寫成 aespa，念法同 에스파。", events: kissNTell },
    { key: "girls", title: "Girls", tag: "去年和 Drama 合體版唱過，只會唱一部分", mode: "manual",
      videos: [V("6Bk5tol4BU4", "guide", "官方應援法影片"), V("dYRITmpFbJ4", "mv", "官方 MV")],
      note: "지-젤、윈-터、닝-닝 的「-」表示拉長。마-이＝MY（粉絲名）。", events: girls },
    { key: "hotmess", title: "Hot Mess", tag: "日本出道單曲，日本場可能唱", mode: "manual",
      videos: [V("cHc5uHoZZkI", "guide", "官方應援法影片"), V("2iK3ccCsI6s", "mv", "官方 MV")],
      note: "括號（ ）裡的是나무위키標粗體、跟著一起唱的部分；[ ] 才是粉絲自己喊。", events: hotMess },
    { key: "spicy", title: "Spicy", tag: "去年巨蛋沒唱，備用", mode: "manual",
      videos: [V("oPY3AfGoyYQ", "guide", "官方應援法影片"), V("Os_heh8vPfs", "mv", "官方 MV")],
      events: spicy },
    { key: "savage", title: "Savage", tag: "去年巨蛋沒唱，備用", mode: "manual",
      videos: [V("yWSnSq6TyTM", "guide", "官方應援法影片"), V("WPdWvnAAurg", "mv", "官方 MV")],
      events: savage },
    { key: "blackmamba", title: "Black Mamba", tag: "去年巨蛋沒唱，備用", mode: "manual",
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
  // 舊的「2026 東京巨蛋有唱／可能唱」預測標籤不再適用，改成專輯名稱（同步的三首不改）
  byKey("lemonade").tag = "正規 2 輯《LEMONADE》主打";
  byKey("blackmamba").tag = "數位單曲《Black Mamba》";
  byKey("wda").tag = "《LEMONADE》先行數位單曲";
  byKey("kissntell").tag = "日本迷你 1 輯《KISS N TELL》";
  byKey("armageddon").tag = "正規 1 輯《Armageddon》";
  byKey("drama").tag = "迷你 4 輯《Drama》";
  var dw = byKey("dirtywork");
  dw.note = "Dirty Work 只以舞者橋段（Dancers interlude，和 Dark Arts 串在一起）出現在現場，不是成員在台上唱。" + (dw.note ? " " + dw.note : "");
  window.AESPA_SONGS = ordered;
})();
