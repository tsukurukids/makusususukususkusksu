// --- 1. 栄養レシピのデータ ---
const nutritionRecipes = [
    {
        id: 1,
        title: "カラフルそぼろ丼",
        emoji: "🍱",
        category: "ごはん",
        nutrients: ["タンパク質", "ビタミン", "鉄分"],
        ingredients: ["鶏ひき肉 (150g)", "卵 (2個)", "ほうれん草 (1/2束)", "にんじん (1/4本)", "ごはん (2膳分)"],
        steps: [
            "ほうれん草とにんじんを細かく切り, お湯でやわらかくゆでる",
            "フライパンで鶏ひき肉を炒め, お醤油と砂糖で甘辛く味をつける",
            "別のフライパンで卵を炒めて, ポロポロのいり卵を作る",
            "どんぶりにごはんを盛り, その上に具をきれいに並べる"
        ],
        tips: "お肉を炒める時に, お箸を4本くらいまとめて使うと, きれいにポロポロになるよ！",
        message: "野菜もお肉も一度にとれる, 最強のパワーごはん！",
        videoSearch: "カラフルそぼろ丼 作り方"
    },
    {
        id: 2,
        title: "さけとブロッコリーのまぜごはん",
        emoji: "🐟",
        category: "ごはん",
        nutrients: ["カルシウム", "ビタミンC", "DHA"],
        ingredients: ["焼きざけ (1切れ)", "ブロッコリー (3〜4房)", "白いりごま (少々)", "ごはん (2膳分)"],
        steps: [
            "さけを焼いて, 皮と骨を取りのぞきながら, 身を小さくほぐす",
            "ブロッコリーを小さく分けて, レンジで1分くらい温める",
            "温かいごはんに, さけ, ブロッコリー, ごまを加えてさっくり混ぜる"
        ],
        tips: "さけの塩気（しおけ）だけで足りない時は, 少しだけお塩を足してね。",
        message: "お魚のパワーで頭も体もスッキリ！",
        videoSearch: "さけ ブロッコリー まぜごはん 作り方"
    },
    {
        id: 3,
        title: "とうふ入りチキンナゲット",
        emoji: "🍗",
        category: "おかず",
        nutrients: ["植物性タンパク質", "低カロリー"],
        ingredients: ["鶏ひき肉 (200g)", "木綿豆腐 (100g)", "片栗粉 (大さじ2)", "塩コショウ (少々)"],
        steps: [
            "豆腐をキッチンペーパーで包んで, 重しをのせてしっかり水をしぼる",
            "ボウルに材料を全部入れ, 手でねばりが出るまでよく混ぜる",
            "食べやすい大きさに丸く形を整える",
            "フライパンに少し多めの油をひき, 両面をきつね色になるまで焼く"
        ],
        tips: "豆腐の水をしっかり切るのが, ふわふわにするための大事なポイントだよ！",
        message: "豆腐が入っているから, ふわふわでとってもヘルシー！",
        videoSearch: "豆腐入りチキンナゲット 作り方"
    },
    {
        id: 4,
        title: "かぼちゃとひじきの納豆あえ",
        emoji: "🎃",
        category: "おかず",
        nutrients: ["ビタミンA", "鉄分", "食物せんい"],
        ingredients: ["納豆 (1パック)", "かぼちゃ (50g)", "乾燥ひじき (小さじ1)", "納豆のタレ (1袋)"],
        steps: [
            "ひじきを水でもどして, しっかり水を切っておく",
            "かぼちゃを一口サイズに切り, 耐熱容器に入れてレンジでやわらかくなるまで温める",
            "ボウルに納豆, かぼちゃ, ひじき, タレを入れて, よく混ぜ合わせる"
        ],
        tips: "かぼちゃの皮も栄養たっぷりだから, そのまま使ってね。",
        message: "まぜるだけで, 栄養がぎゅっとつまったおかずの完成！",
        videoSearch: "かぼちゃ ひじき 納豆あえ 作り方"
    },
    {
        id: 5,
        title: "スパニッシュオムレツ",
        emoji: "🍳",
        category: "おかず",
        nutrients: ["ビタミン", "タンパク質"],
        ingredients: ["卵 (3個)", "じゃがいも (中1個)", "ほうれん草 (1/4束)", "たまねぎ (1/4個)"],
        steps: [
            "じゃがいもとたまねぎを1cmくらいの角切りにする",
            "フライパンで野菜を炒め, 火が通ったらボウルに入れた卵と混ぜる",
            "フライパンに流し入れ, 弱火でじっくり両面を焼く"
        ],
        tips: "裏返す時は, 一度お皿に滑らせてから, お皿をひっくり返すと失敗しないよ！",
        message: "たまごの中に野菜がたっぷり！ケーキみたいでおいしいよ。",
        videoSearch: "スパニッシュオムレツ 作り方"
    },
    {
        id: 6,
        title: "お野菜かくれんぼハンバーグ",
        emoji: "🍔",
        category: "おかず",
        nutrients: ["タンパク質", "ビタミン"],
        ingredients: ["合い挽き肉 (200g)", "ピーマン (1個)", "たまねぎ (1/4個)", "パン粉 (大さじ2)"],
        steps: [
            "ピーマンとたまねぎを, とっても細かくみじん切りにする",
            "ボウルにお肉, 野菜, パン粉を入れ, 手でよく混ぜ合わせる",
            "小判型に形を作って, 真ん中を少しへこませてフライパンで焼く"
        ],
        tips: "野菜をレンジで一度加熱してから混ぜると, さらにピーマンの苦味が消えるよ！",
        message: "ピーマンが隠れているけど, お肉の味でおいしく食べられるよ！",
        videoSearch: "野菜ハンバーグ 作り方"
    },
    {
        id: 7,
        title: "ツナとキャベツのパスタ",
        emoji: "🍝",
        category: "ごはん",
        nutrients: ["DHA", "ビタミンC"],
        ingredients: ["パスタ (100g)", "ツナ缶 (1/2缶)", "キャベツ (1枚)"],
        steps: [
            "お鍋にたっぷりのお湯を沸かし, パスタをゆでる",
            "キャベツを一口サイズにちぎり, パスタがゆであがる1分前にお鍋に一緒に入れる",
            "お湯を切ってボウルに移し, ツナ缶と少々のめんつゆで和える"
        ],
        tips: "ツナ缶のオイルを少し入れると, パスタがくっつかなくて美味しくなるよ。",
        message: "頭が良くなるDHAたっぷり！",
        videoSearch: "ツナ キャベツ パスタ 作り方"
    },
    {
        id: 8,
        title: "カリッと！サケのムニエル",
        emoji: "🐟",
        category: "メイン",
        nutrients: ["タンパク質", "DHA", "ビタミンD"],
        ingredients: ["サケの切り身 (2切れ)", "小麦粉 (適量)", "バター (10g)", "レモン (お好みで)", "塩コショウ (少々)"],
        steps: [
            "サケの両面に塩コショウをふって, 5分くらい置く。出てきた水分をキッチンペーパーでしっかり拭き取る（これが臭みを取るコツ！）",
            "サケに小麦粉を薄くまんべんなくまぶす。余分な粉はパタパタとはたき落としてね",
            "フライパンにサラダ油を熱し, 皮の面から中火で焼く。皮がカリッとしたら裏返す",
            "弱火にして, バターを加えてサケに絡める。スプーンで溶けたバターをサケにかけると美味しくなるよ",
            "お皿に盛り付けて, お好みでレモンを絞って完成！"
        ],
        tips: "サケの水分をしっかり拭き取ることで, 生臭さが消えてカリッと仕上がるよ！バターは焦げやすいから, 最後に火を弱めてから入れてね。",
        message: "お外のレストランみたいな本格的な味だよ！",
        videoSearch: "鮭のムニエル 作り方 詳しく"
    },
    {
        id: 9,
        title: "お野菜たっぷり！ラタトゥイユ",
        emoji: "🥘",
        category: "おかず",
        nutrients: ["ビタミンA", "ビタミンC", "リコピン"],
        ingredients: ["ナス (1本)", "ズッキーニ (1/2本)", "パプリカ (1/2個)", "たまねぎ (1/2個)", "トマト缶 (1/2缶)", "コンソメ (1個)"],
        steps: [
            "全ての野菜を2cmくらいの角切りにする。大きさを揃えるときれいに見えるよ",
            "鍋にオリーブオイルを熱し, たまねぎ, ナス, ズッキーニ, パプリカの順に入れて炒める",
            "野菜が少ししんなりしたら, トマト缶とコンソメ, お水を少し（50mlくらい）入れる",
            "蓋をして弱火で15分〜20分, 時々混ぜながらコトコト煮込む",
            "野菜が柔らかくなって, 水分が少なくなったら完成！"
        ],
        tips: "冷めても美味しいから, たくさん作っておくのがおすすめ！パンに乗せても美味しいよ。",
        message: "太陽をいっぱい浴びた野菜のパワーをもらおう！",
        videoSearch: "ラタトゥイユ 作り方 簡単 詳しく"
    },
    {
        id: 10,
        title: "ほっこり！肉じゃが",
        emoji: "🥔",
        category: "和食",
        nutrients: ["ビタミンC", "タンパク質"],
        ingredients: ["じゃがいも (2個)", "たまねぎ (1/2個)", "にんじん (1/4本)", "豚肉または牛肉 (100g)", "醤油・砂糖・みりん (各大さじ1)"],
        steps: [
            "野菜とお肉を一口大に切る",
            "鍋でお肉を炒め, 色が変わったら野菜を加えてさっと炒める",
            "お水150mlと調味料を入れ, 蓋をして弱火で15分煮込む",
            "じゃがいもが柔らかくなったら, 蓋を取って少し煮詰めて完成！"
        ],
        tips: "一度冷ますと味が染み込んでさらに美味しくなるよ！",
        message: "おうちごはんの定番だね。",
        videoSearch: "肉じゃが 作り方 簡単"
    },
    {
        id: 11,
        title: "豚の生姜焼き",
        emoji: "🥩",
        category: "和食",
        nutrients: ["ビタミンB1", "スタミナ"],
        ingredients: ["豚薄切り肉 (150g)", "生姜 (1片)", "醤油・みりん (各大さじ1)", "キャベツ (付け合わせ)"],
        steps: [
            "生姜をすりおろし, 醤油, みりんと混ぜてタレを作る",
            "フライパンでお肉を焼き, 色が変わったらタレを回し入れる",
            "タレがとろっとしてお肉に絡んだら完成！"
        ],
        tips: "お肉を焼く前に小麦粉を薄くまぶすと, タレがよく絡むよ。",
        message: "ご飯がどんどん進んじゃう！",
        videoSearch: "豚の生姜焼き 作り方"
    },
    {
        id: 12,
        title: "具だくさん味噌汁",
        emoji: "🥣",
        category: "スープ",
        nutrients: ["ミネラル", "食物繊維"],
        ingredients: ["大根 (2cm)", "にんじん (1/4本)", "油揚げ (1/2枚)", "味噌 (大さじ1)", "だし汁 (400ml)"],
        steps: [
            "大根とにんじんは銀杏切り, 油揚げは細切りにする",
            "だし汁で野菜を煮て, 柔らかくなったら火を止める",
            "味噌を溶き入れて, ひと煮立ちする直前で火を止める"
        ],
        tips: "冷蔵庫に残っている野菜を何でも入れちゃおう！",
        message: "これ一杯で栄養満点だよ。",
        videoSearch: "具だくさん 味噌汁 作り方"
    },
    {
        id: 13,
        title: "クリームシチュー",
        emoji: "🍲",
        category: "洋食",
        nutrients: ["カルシウム", "ビタミン"],
        ingredients: ["鶏肉 (100g)", "じゃがいも (1個)", "にんじん (1/4本)", "牛乳 (200ml)", "シチュールー (2個)"],
        steps: [
            "一口大に切った具材を鍋で炒め, 水200mlを入れて煮込む",
            "具材が柔らかくなったらルーを溶かす",
            "牛乳を加えて, 弱火でとろみがつくまで煮る"
        ],
        tips: "ブロッコリーを最後に入れると彩りがきれいだよ。",
        message: "体がポカポカ温まるよ。",
        videoSearch: "クリームシチュー 作り方"
    },
    {
        id: 14,
        title: "照り焼きチキン",
        emoji: "🍗",
        category: "メイン",
        nutrients: ["タンパク質", "エネルギー"],
        ingredients: ["鶏もも肉 (1枚)", "醤油・みりん・酒・砂糖 (各大さじ1)"],
        steps: [
            "鶏肉にフォークで穴を開け, フライパンで皮目から焼く",
            "両面をこんがり焼いたら, 混ぜ合わせた調味料を入れる",
            "タレが煮詰まって照りが出たら完成！"
        ],
        tips: "皮をパリパリに焼くのがポイントだよ。",
        message: "みんな大好き照り焼き味！",
        videoSearch: "照り焼きチキン 作り方"
    },
    {
        id: 301,
        title: "レンジで簡単チャーハン",
        emoji: "🍚",
        category: "ごはん",
        nutrients: ["ビタミン", "タンパク質"],
        ingredients: ["ごはん (1膳)", "卵 (1個)", "ハム (2枚)", "レタス (1枚)", "鶏ガラスープの素 (小さじ1)"],
        steps: [
            "耐熱皿にごはんを広げ, 溶き卵と切ったハム, 鶏ガラスープを混ぜる",
            "ふんわりラップをしてレンジで2分温める",
            "ちぎったレタスを混ぜて, さらに30秒温める"
        ],
        tips: "レタスは最後に入れると, シャキシャキしておいしいよ！",
        message: "火を使わないのに, 本格的な味になるよ。",
        videoSearch: "レンジ チャーハン 作り方"
    },
    {
        id: 302,
        title: "お絵かきピザトースト",
        emoji: "🍕",
        category: "軽食",
        nutrients: ["エネルギー", "カルシウム"],
        ingredients: ["食パン (1枚)", "ケチャップ (大さじ1)", "チーズ (適量)", "ピーマン・コーン (少々)"],
        steps: [
            "パンにケチャップをまんべんなく塗る",
            "チーズや野菜を使って, 好きな顔や模様を描くように乗せる",
            "トースターでチーズがとろけるまで焼く"
        ],
        tips: "野菜を細かく切っておくと, 食べやすいし絵も描きやすいよ！",
        message: "自分だけのオリジナルピザを作ってみよう！",
        videoSearch: "ピザトースト 作り方 簡単"
    },
    {
        id: 303,
        title: "カレーコーンおにぎり",
        emoji: "🍙",
        category: "ごはん",
        nutrients: ["ビタミン", "ミネラル"],
        ingredients: ["ごはん (1膳分)", "コーン缶 (大さじ1)", "カレー粉 (少々)", "お塩 (少々)"],
        steps: [
            "ボウルにごはんとコーン, カレー粉, 塩を入れてさっくり混ぜる",
            "好きな形（さんかくや丸）にぎゅっとにぎる"
        ],
        tips: "ラップを使ってにぎると, 手が汚れなくてきれいにできるよ。",
        message: "食欲がそそられる, カレーのいい香り！",
        videoSearch: "カレーおにぎり 作り方"
    },
    {
        id: 304,
        title: "たたたききゅうり",
        emoji: "🥒",
        category: "おかず",
        nutrients: ["ビタミンC", "カリウム"],
        ingredients: ["きゅうり (1本)", "ごま油 (少々)", "塩 (少々)", "白いりごま (少々)"],
        steps: [
            "きゅうりをポリ袋に入れ, 麺棒などでトントン叩いて割る",
            "一口サイズに手でちぎって, そのまま袋に調味料を入れて揉む"
        ],
        tips: "叩くことで味が染み込みやすくなって, とってもおいしくなるよ！",
        message: "ストレス解消にもなる！？楽しいおかず作り！",
        videoSearch: "たたききゅうり 作り方"
    },
    {
        id: 305,
        title: "豚肉の野菜くるくる巻き",
        emoji: "🥓",
        category: "おかず",
        nutrients: ["タンパク質", "ビタミンB1"],
        ingredients: ["豚薄切り肉 (100g)", "にんじん (1/4本)", "アスパラまたは豆苗 (少し)"],
        steps: [
            "にんじんを細切りにして, お肉でくるくると巻く",
            "耐熱容器に並べて, 酒を少しふってレンジで3分加熱する",
            "ポン酢やタレをかけて完成！"
        ],
        tips: "お肉をきつめに巻くと, 崩れにくくなるよ。",
        message: "お野菜をお肉で巻いて, パワーアップ！",
        videoSearch: "レンジ 肉巻き 作り方"
    },
    {
        id: 306,
        title: "フレンチトースト",
        emoji: "🥪",
        category: "おやつ",
        nutrients: ["タンパク質", "エネルギー"],
        ingredients: ["食パン (1枚)", "牛乳 (100ml)", "卵 (1個)", "砂糖 (小さじ1)", "バター (少々)"],
        steps: [
            "ボウルで卵, 牛乳, 砂糖をしっかり混ぜる",
            "パンを浸して, 5分くらい置いておく（裏返してね）",
            "バターを入れたフライパンで, 弱火で両面を焼く"
        ],
        tips: "パンを4つに切っておくと, 早く味が染み込むよ！",
        message: "ふわふわで甘い, 魔法のパンだよ。",
        videoSearch: "フレンチトースト 作り方"
    },
    {
        id: 307,
        title: "ツナマヨ手巻き寿司",
        emoji: "🍣",
        category: "ごはん",
        nutrients: ["DHA", "タンパク質"],
        ingredients: ["酢飯またはごはん (適量)", "ツナ缶 (1/2缶)", "マヨネーズ (少々)", "海苔 (適量)"],
        steps: [
            "ツナとマヨネーズを混ぜて, ツナマヨを作る",
            "海苔にごはんを広げ, 真ん中にツナマヨを乗せる",
            "端からくるくると巻いて食べる"
        ],
        tips: "きゅうりの細切りやカニカマを足しても豪華になるよ！",
        message: "みんなでワイワイ！楽しい手巻きパーティー！",
        videoSearch: "手巻き寿司 作り方 子供"
    },
    {
        id: 308,
        title: "キラキラゼリー",
        emoji: "🍮",
        category: "デザート",
        nutrients: ["ビタミン"],
        ingredients: ["好きなジュース (300ml)", "粉ゼラチン (5g)", "フルーツ缶 (少々)"],
        steps: [
            "ジュースを1/3くらいボウルに入れ, ゼラチンを入れてレンジで1分温める",
            "残りのジュースと混ぜ合わせ, フルーツを入れたカップに注ぐ",
            "冷蔵庫で2時間以上冷やし固める"
        ],
        tips: "サイダーで作ると, シュワシュワして美味しいよ！",
        message: "キラキラ光る宝石みたいなデザート！",
        videoSearch: "簡単 ゼリー 作り方"
    }
];

// --- 2. ダイエットレシピのデータ ---
const dietRecipes = [
    {
        id: 101,
        title: "豆腐ハンバーグ",
        emoji: "🍔",
        category: "メイン",
        nutrients: ["低カロリー", "高タンパク"],
        ingredients: ["鶏ひき肉 (100g)", "木綿豆腐 (150g)", "たまねぎ (1/4個)", "片栗粉 (大さじ1)"],
        steps: [
            "豆腐をキッチンペーパーで包み, レンジで2分加熱して水を切る",
            "ボウルに材料をすべて入れ, よくこねる",
            "形を整えて, フライパンで中までじっくり焼く"
        ],
        tips: "お肉よりも豆腐を多めにすると, とってもふわふわでヘルシーになるよ！",
        message: "満足感はそのまま！",
        videoSearch: "豆腐ハンバーグ 作り方"
    },
    {
        id: 102,
        title: "鶏むね肉のバンバンジー",
        emoji: "🥗",
        category: "サラダ",
        nutrients: ["低脂質", "ビタミン"],
        ingredients: ["鶏むね肉 (1枚)", "きゅうり (1本)", "ごまダレ (適量)"],
        steps: [
            "鶏むね肉をお皿に乗せ, お酒を少しふってレンジで4分加熱する",
            "冷めたら手で細かく割く",
            "細切りにしたきゅうりと一緒に盛り付け, ごまダレをかける"
        ],
        tips: "お肉が熱いうちに割くと味が染み込みやすいけど, 火傷に気をつけてね！",
        message: "しっとりおいしい！",
        videoSearch: "鶏むね肉 バンバンジー 作り方"
    },
    {
        id: 103,
        title: "オートミールリゾット",
        emoji: "🥣",
        category: "ごはん",
        nutrients: ["食物せんい", "糖質オフ"],
        ingredients: ["オートミール (30g)", "豆乳または牛乳 (150ml)", "コンソメ (小さじ1/2)", "お好きな野菜 (少々)"],
        steps: [
            "耐熱容器にオートミールと豆乳, コンソメを入れる",
            "レンジで2分加熱して, よく混ぜる"
        ],
        tips: "チーズを少しのせると, コクが出てさらに美味しくなるよ。",
        message: "お米の代わりにオートミールでヘルシー！",
        videoSearch: "オートミールリゾット 作り方"
    },
    {
        id: 104,
        title: "しらたきチャプチェ",
        emoji: "🍜",
        category: "メイン",
        nutrients: ["超低カロリー", "かさ増し"],
        ingredients: ["しらたき (1袋)", "豚ひき肉 (50g)", "ピーマン (2個)", "にんじん (1/4本)"],
        steps: [
            "しらたきをザルに上げ, 食べやすい長さに切ってからフライパンで水分が飛ぶまで炒める",
            "お肉と野菜を加えてさらに炒め, 焼肉のタレで味を整える"
        ],
        tips: "しらたきを先にしっかり炒めることで, 味がしみやすくなるよ！",
        message: "しらたきだから, たっぷり食べても大丈夫！",
        videoSearch: "しらたき チャプチェ 作り方"
    },
    {
        id: 105,
        title: "おから蒸しパン",
        emoji: "🍞",
        category: "おやつ",
        nutrients: ["糖質ゼロ", "高タンパク"],
        ingredients: ["おからパウダー (20g)", "卵 (1個)", "豆乳 (50ml)", "砂糖またはラカント (大さじ1)"],
        steps: [
            "容器に材料をすべて入れ, ダマがなくなるまでよく混ぜる",
            "ふたをせず, レンジで3分加熱する"
        ],
        tips: "ココアパウダーを少し混ぜると, チョコ蒸しパン風になっておすすめ！",
        message: "小麦粉不使用！ふわふわでおいしいよ。",
        videoSearch: "おから蒸しパン 作り方"
    },
    {
        id: 106,
        title: "こんにゃくステーキ",
        emoji: "🥩",
        category: "おかず",
        nutrients: ["デトックス", "低カロリー"],
        ingredients: ["こんにゃく (1枚)", "にんにく (1片)", "しょうゆ・みりん (各大さじ1)"],
        steps: [
            "こんにゃくの両面に, さいの目状の切り込みを細かく入れる",
            "フライパンでこんがり焼き色がつくまで焼き, タレを絡める"
        ],
        tips: "切り込みを細かく入れるほど, タレがよく絡んでお肉みたいになるよ！",
        message: "お肉みたいな食感で食べごたえ満点！",
        videoSearch: "こんにゃくステーキ 作り方"
    },
    {
        id: 107,
        title: "おからブラウニー",
        emoji: "🍫",
        category: "おやつ",
        nutrients: ["罪悪感なし", "低脂質"],
        ingredients: ["おから (100g)", "ココアパウダー (20g)", "卵 (1個)", "豆乳 (30ml)"],
        steps: [
            "材料をボウルでしっかり混ぜ合わせる",
            "耐熱容器に入れ, レンジで4分加熱して冷ます"
        ],
        tips: "冷めてから冷蔵庫で冷やすと, しっとり濃厚になって美味しいよ。",
        message: "ダイエット中にチョコが食べたくなったらこれ！",
        videoSearch: "おからブラウニー 作り方"
    },
    {
        id: 108,
        title: "きのことキャベツの温サラダ",
        emoji: "🥗",
        category: "サラダ",
        nutrients: ["食物繊維", "低カロリー"],
        ingredients: ["キャベツ (2枚)", "しめじ (1/2パック)", "エノキ (1/2パック)", "ポン酢 (大さじ1)", "ごま油 (少々)"],
        steps: [
            "キャベツを一口大にちぎり, きのこは石づきを取ってバラバラにほぐす",
            "耐熱ボウルに野菜を全部入れ, ふんわりラップをしてレンジで3分温める",
            "熱いうちにポン酢 and ごま油を加えて, 全体をよく混ぜ合わせる"
        ],
        tips: "きのこは数種類混ぜると, 旨味がアップしてさらに美味しくなるよ！",
        message: "レンジだけであっという間に一品完成！",
        videoSearch: "きのことキャベツ 温サラダ 作り方"
    },
    {
        id: 109,
        title: "ノンフライ豆腐コロッケ",
        emoji: "🥔",
        category: "メイン",
        nutrients: ["植物性タンパク質", "脂質オフ"],
        ingredients: ["じゃがいも (2個)", "木綿豆腐 (1/2丁)", "パン粉 (大さじ3)", "塩コショウ (少々)"],
        steps: [
            "じゃがいもを茹でてつぶし, 水を切った豆腐を混ぜる",
            "塩コショウで味を整えて, 食べやすい大きさに丸める",
            "フライパンでパン粉だけをきつね色になるまで空炒りする",
            "丸めた種にパン粉をまぶして, トースターで5分焼く"
        ],
        tips: "パン粉を先に炒めておくことで, 油で揚げなくてもサクサクのコロッケになるよ！",
        message: "揚げていないからとってもヘルシー！",
        videoSearch: "揚げない 豆腐コロッケ 作り方"
    },
    {
        id: 110,
        title: "ロールキャベツ",
        emoji: "🥬",
        category: "メイン",
        nutrients: ["ビタミンC", "低脂質"],
        ingredients: ["キャベツの葉 (4枚)", "鶏ひき肉 (150g)", "たまねぎ (1/4個)", "コンソメ (1個)"],
        steps: [
            "キャベツの葉を茹でて柔らかくする",
            "ひき肉とたまねぎを混ぜて種を作り, キャベツで包む",
            "コンソメスープで20分じっくり煮込む"
        ],
        tips: "巻き終わりをパスタで留めると崩れないよ！",
        message: "お野菜とお肉の旨味がたっぷり。",
        videoSearch: "ロールキャベツ 作り方"
    },
    {
        id: 111,
        title: "蒸し鶏とわかめのサラダ",
        emoji: "🥗",
        category: "サラダ",
        nutrients: ["タンパク質", "ミネラル"],
        ingredients: ["鶏むね肉 (100g)", "乾燥わかめ (小さじ1)", "ポン酢 (適量)"],
        steps: [
            "鶏肉を酒蒸しにして, 細かく裂く",
            "水でもどしたわかめと鶏肉を和える",
            "ポン酢をかけてさっぱりいただく"
        ],
        tips: "きゅうりを足しても美味しいよ。",
        message: "とってもヘルシーな一品！",
        videoSearch: "蒸し鶏 わかめ サラダ 作り方"
    },
    {
        id: 112,
        title: "白身魚のホイル焼き",
        emoji: "🐟",
        category: "メイン",
        nutrients: ["良質なタンパク質"],
        ingredients: ["白身魚 (1切れ)", "きのこ (少々)", "バター (少々)", "ポン酢 (適量)"],
        steps: [
            "アルミホイルに魚ときのこ, バターを乗せて包む",
            "トースターまたはフライパンで10分蒸し焼きにする",
            "仕上げにポン酢をかけて完成！"
        ],
        tips: "お魚の旨味が逃げないよ。",
        message: "ふっくら美味しいお魚料理！",
        videoSearch: "白身魚 ホイル焼き 作り方"
    },
    {
        id: 113,
        title: "豆腐のステーキ",
        emoji: "🍱",
        category: "メイン",
        nutrients: ["植物性タンパク質"],
        ingredients: ["木綿豆腐 (1丁)", "片栗粉 (適量)", "醤油・みりん (各大さじ1)"],
        steps: [
            "豆腐の水を切り, 厚めに切って片栗粉をまぶす",
            "フライパンで両面をカリッと焼く",
            "調味料を絡めて完成！"
        ],
        tips: "きのこあんかけにしても美味しいよ。",
        message: "お豆腐がご馳走に変身！",
        videoSearch: "豆腐ステーキ 作り方"
    },
    {
        id: 114,
        title: "野菜たっぷりスープ",
        emoji: "🥕",
        category: "スープ",
        nutrients: ["ビタミン", "食物繊維"],
        ingredients: ["にんじん, たまねぎ, キャベツ (各少々)", "コンソメ (1個)"],
        steps: [
            "野菜を小さめの角切りにする",
            "お水とコンソメで野菜が柔らかくなるまで煮る"
        ],
        tips: "生姜を少し入れると体が温まるよ。",
        message: "お腹の中からスッキリ！",
        videoSearch: "野菜スープ 作り方"
    }
];

// --- 2.5 デザートのデータ ---
const dessertRecipes = [
    {
        id: 201,
        title: "もちもち豆腐白玉",
        emoji: "🍡",
        category: "和菓子",
        nutrients: ["タンパク質", "低カロリー"],
        ingredients: ["白玉粉 (100g)", "絹ごし豆腐 (120g)", "きな粉 (お好みで)"],
        steps: [
            "ボウルに白玉粉と豆腐を入れ, 耳たぶくらいの柔らかさになるまで手でこねる",
            "小さく丸めて, 沸騰したお湯に入れてゆでる",
            "白玉が浮いてきたら, さらに1分ゆでてから冷水にとる"
        ],
        tips: "お水の代わりに豆腐を使うことで, 時間が経っても固くならずにもちもちだよ！",
        message: "お豆腐でヘルシー＆もちもち！",
        videoSearch: "豆腐白玉 作り方"
    },
    {
        id: 202,
        title: "ぷるぷるミルクプリン",
        emoji: "🍮",
        category: "洋菓子",
        nutrients: ["カルシウム", "ビタミン"],
        ingredients: ["牛乳 (300ml)", "砂糖 (大さじ2)", "ゼラチン (5g)"],
        steps: [
            "お鍋に牛乳と砂糖を入れ, 混ぜながら中火で温める（沸騰させないのがコツ！）",
            "火を止めて, ふやかしたゼラチンを加えてよく溶かす",
            "容器に流し入れ, あら熱が取れたら冷蔵庫で3時間以上冷やす"
        ],
        tips: "牛乳を沸騰させてしまうと, ゼラチンが固まりにくくなるから気をつけてね。",
        message: "お口の中でとろける美味しさ！",
        videoSearch: "ミルクプリン 作り方"
    },
    {
        id: 203,
        title: "オートミールバナナパンケーキ",
        emoji: "🥞",
        category: "パンケーキ",
        nutrients: ["鉄分", "食物繊維"],
        ingredients: ["オートミール (30g)", "豆乳 (50ml)", "卵 (1個)", "バナナ (1本)"],
        steps: [
            "オートミールと豆乳をボウルに入れ, レンジで1分加熱してふやかす",
            "バナナをフォークでつぶし, 卵と一緒にボウルに加えて混ぜる",
            "フライパンで小さめに両面を焼く"
        ],
        tips: "バナナは黒い点々（シュガースポット）が出ているくらい熟したものを使うと甘くなるよ！",
        message: "バナナの甘みで砂糖いらず！",
        videoSearch: "オートミールバナナパンケーキ 作り方"
    },
    {
        id: 204,
        title: "豆乳ココア寒天",
        emoji: "🍫",
        category: "和菓子",
        nutrients: ["鉄分", "食物繊維"],
        ingredients: ["豆乳 (400ml)", "ココアパウダー (大さじ1)", "粉寒天 (4g)", "砂糖 (大さじ2)"],
        steps: [
            "お鍋に水100mlと粉寒天を入れ, 沸騰してから2分間煮溶かす",
            "豆乳, ココア, 砂糖を加えて, 弱火で混ぜながら温める",
            "型に入れて, 冷蔵庫で冷やし固める"
        ],
        tips: "ココアが混ざりにくい時は, 少量の温かい豆乳で先に練っておくと綺麗に混ざるよ。",
        message: "生チョコみたいな食感だよ！",
        videoSearch: "豆乳ココア寒天 作り方"
    },
    {
        id: 205,
        title: "大学いも風スティック",
        emoji: "🍠",
        category: "和菓子",
        nutrients: ["ビタミンC", "カリウム"],
        ingredients: ["さつまいも (中1本)", "砂糖 (大さじ2)", "しょうゆ (小さじ1/2)", "黒ごま (少々)"],
        steps: [
            "さつまいもを細長く切り, 水にさらしてからレンジで3分加熱する",
            "フライパンに少し多めの油をひき, さつまいもをカリッとするまで焼く",
            "砂糖としょうゆを絡めて, 仕上げに黒ごまをふる"
        ],
        tips: "レンジで先に火を通しておくことで, 短い時間でカリッと仕上がるよ！",
        message: "カリカリ甘くて止まらない！",
        videoSearch: "大学いも 作り方"
    },
    {
        id: 206,
        title: "フルーツヨーグルトゼリー",
        emoji: "🥣",
        category: "洋菓子",
        nutrients: ["カルシウム", "ビタミンC"],
        ingredients: ["プレーンヨーグルト (200g)", "牛乳 (100ml)", "ゼラチン (5g)", "フルーツ缶 (お好みで)"],
        steps: [
            "温めた牛乳にゼラチンを振り入れて, よく溶かす",
            "ヨーグルトとフルーツを混ぜ合わせ, そこにゼラチンを溶かした牛乳を加えて混ぜる",
            "容器に入れて冷蔵庫で冷やし固める"
        ],
        tips: "ヨーグルトは常温に戻しておくと, ゼラチンが固まらずに綺麗に混ざるよ。",
        message: "火を使わずに作れるよ！",
        videoSearch: "ヨーグルトゼリー 作り方"
    },
    {
        id: 207,
        title: "レンジで簡単！HMケーキ",
        emoji: "🍰",
        category: "ケーキ",
        nutrients: ["エネルギー", "タンパク質"],
        ingredients: ["ホットケーキミックス (150g)", "プレーンヨーグルト (100g)", "卵 (1個)", "砂糖 (大さじ1)"],
        steps: [
            "ボウルに材料をすべて入れ, 粉っぽさがなくなるまで混ぜる",
            "耐熱容器に流し入れ, 軽くトントンと落として空気を抜く",
            "レンジで3〜4分, 竹串を刺して生地がついてこなくなるまで加熱する"
        ],
        tips: "ヨーグルトを入れることで, レンジでもパサつかずにしっとり仕上がるよ！",
        message: "あっという間にフカフカケーキ！",
        videoSearch: "レンジ ホットケーキミックス ケーキ 作り方"
    },
    {
        id: 208,
        title: "袋でまぜまぜクッキー",
        emoji: "🍪",
        category: "焼き菓子",
        nutrients: ["エネルギー"],
        ingredients: ["薄力粉 (100g)", "バター (50g)", "砂糖 (30g)"],
        steps: [
            "ビニール袋に材料をすべて入れ, バターを潰すようにして手でよく揉む",
            "ひとまとめになったら, 袋のまま伸ばして好きな形に整える",
            "トースターで10分〜15分, 色がつくまで焼く"
        ],
        tips: "焼き上がった直後は柔らかいけど, 冷めるとサクサクになるから大丈夫だよ！",
        message: "手が汚れなくて楽しいよ！",
        videoSearch: "簡単 袋 クッキー 作り方"
    },
    {
        id: 209,
        title: "しっとり！スイートポテト",
        emoji: "🍠",
        category: "焼き菓子",
        nutrients: ["ビタミンC", "食物繊維"],
        ingredients: ["さつまいも (中1本)", "バター (20g)", "砂糖 (大さじ2)", "牛乳 (大さじ2)", "卵黄 (1個分)"],
        steps: [
            "さつまいもの皮をむいて一口大に切り, 水にさらしてからレンジで5〜6分, 柔らかくなるまで温める",
            "熱いうちにフォークで細かくつぶし, バター, 砂糖, 牛乳を加えて滑らかになるまでよく混ぜる（裏ごしするともっと本格的！）",
            "好きな形（ボート型など）に整えて, アルミホイルに乗せる",
            "表面に卵黄をハケ（または指）で塗り, トースターで焦げ目がつくまで5〜8分焼く"
        ],
        tips: "さつまいもの水分量によって牛乳の量を調節してね。耳たぶくらいの柔らかさが目安だよ。",
        message: "お口の中でとろける甘さ！おやつにぴったりだね。",
        videoSearch: "スイートポテト 作り方 詳しく"
    },
    {
        id: 210,
        title: "いちごのふわふわムース",
        emoji: "🍓",
        category: "洋菓子",
        nutrients: ["ビタミンC", "カルシウム"],
        ingredients: ["いちご (100g)", "生クリーム (100ml)", "砂糖 (大さじ2)", "ゼラチン (3g)"],
        steps: [
            "いちごをフォークの背でつぶしてペースト状にする",
            "ゼラチンを少量の水でふやかし, レンジで20秒温めて溶かす",
            "生クリームに砂糖を加え, 泡立て器でトロリとするまで（6分立て）泡立てる",
            "いちご, 溶かしたゼラチンを加えて混ぜ, 容器に入れて冷蔵庫で2時間冷やす"
        ],
        tips: "いちごの粒々を残すと食感が楽しくなるよ。上にお砂糖を控えた生クリームを飾っても可愛い！",
        message: "春の香りがする, ふわふわのデザートだよ！",
        videoSearch: "いちごムース 作り方 簡単 詳しく"
    },
    {
        id: 211,
        title: "とろけるプリン",
        emoji: "🍮",
        category: "洋菓子",
        nutrients: ["カルシウム", "タンパク質"],
        ingredients: ["卵 (2個)", "牛乳 (300ml)", "砂糖 (大さじ3)"],
        steps: [
            "卵と砂糖を混ぜ, 温めた牛乳を少しずつ加えて混ぜる",
            "一度こして, 耐熱容器に入れる",
            "蒸し器またはお鍋でお湯を張り, 弱火で10分蒸す"
        ],
        tips: "弱火でじっくり蒸すと「す」が入らずきれいにできるよ。",
        message: "お口の中でとろける甘さ！",
        videoSearch: "プリン 作り方 簡単"
    },
    {
        id: 212,
        title: "豆腐ドーナツ",
        emoji: "🍩",
        category: "揚げ菓子",
        nutrients: ["イソフラボン"],
        ingredients: ["ホットケーキミックス (150g)", "絹ごし豆腐 (150g)"],
        steps: [
            "材料をボウルでよく混ぜ合わせる",
            "スプーンで形を整えながら, 170度の油で揚げる"
        ],
        tips: "お砂糖をまぶすとさらに美味しくなるよ。",
        message: "外はサクサク, 中はもちもち！",
        videoSearch: "豆腐ドーナツ 作り方"
    },
    {
        id: 213,
        title: "手作りバニラアイス",
        emoji: "🍨",
        category: "冷菓",
        nutrients: ["カルシウム"],
        ingredients: ["生クリーム (200ml)", "卵 (2個)", "砂糖 (大さじ4)"],
        steps: [
            "卵白を泡立ててメレンゲを作る",
            "生クリームと卵黄, 砂糖を混ぜたものにメレンゲを合わせる",
            "冷凍庫で3時間冷やし固める"
        ],
        tips: "途中で一度混ぜると滑らかになるよ。",
        message: "ひんやり冷たい幸せ！",
        videoSearch: "手作りアイス 作り方"
    },
    {
        id: 214,
        title: "フルーツサンド",
        emoji: "🥪",
        category: "軽食",
        nutrients: ["ビタミン"],
        ingredients: ["食パン (2枚)", "生クリーム (100ml)", "お好きなフルーツ (適量)"],
        steps: [
            "パンに泡立てた生クリームを塗る",
            "フルーツを並べて, もう一枚のパンで挟む",
            "ラップで包んで冷蔵庫で少し休ませてから切る"
        ],
        tips: "断面がきれいに見えるように並べてね。",
        message: "見た目も可愛いデザートサンド！",
        videoSearch: "フルーツサンド 作り方"
    },
    {
        id: 215,
        title: "りんごのコンポート",
        emoji: "🍎",
        category: "果子",
        nutrients: ["カリウム", "食物繊維"],
        ingredients: ["りんご (1個)", "砂糖 (大さじ2)", "レモン汁 (少々)"],
        steps: [
            "りんごをくし形に切り, 耐熱容器に入れる",
            "砂糖とレモン汁をふり, レンジで5分加熱する"
        ],
        tips: "ヨーグルトに乗せても美味しいよ。",
        message: "キラキラ宝石みたいなデザート！",
        videoSearch: "りんごコンポート 作り方"
    }
];

// --- 2.7 ぼうけんレシピのデータ（時短・かんたん系・ネットで見つけた！） ---
const extraRecipes = [
    {
        id: 401,
        title: "パリパリ麺サラダ",
        emoji: "🥗",
        category: "おかず",
        nutrients: ["ビタミン", "食物繊維"],
        ingredients: ["揚げ麺 (1/2袋)", "キャベツ (1枚)", "パプリカ (少々)", "ごま油 (小さじ1)", "鶏ガラスープの素 (少々)"],
        steps: [
            "キャベツとパプリカを細切りにする",
            "ボウルに野菜と揚げ麺を入れて, 手で麺を砕きながら混ぜる",
            "ごま油とスープの素を入れて, さっと和える"
        ],
        tips: "麺を細かく砕くと, ドレッシングとよく絡んで美味しいよ！",
        message: "スナック菓子みたいで, 野菜がどんどん食べられちゃう！",
        videoSearch: "パリパリ麺サラダ 作り方"
    },
    {
        id: 402,
        title: "アボカドのとろ〜り餃子",
        emoji: "🥟",
        category: "おやつ",
        nutrients: ["ビタミンE", "良質な脂質"],
        ingredients: ["アボカド (1/2個)", "餃子の皮 (5枚)", "チーズ (適量)"],
        steps: [
            "アボカドを一口サイズに切る",
            "餃子の皮にアボカドとチーズを乗せて, 半分に折って包む",
            "フライパンで両面をきつね色になるまで焼く"
        ],
        tips: "皮の端に水を少しつけると, ぴたっとくっつくよ！",
        message: "中からアボカドがとろりと出てくる, 新食感！",
        videoSearch: "アボカド餃子 作り方"
    },
    {
        id: 403,
        title: "餃子の皮のミニピザ",
        emoji: "🍕",
        category: "軽食",
        nutrients: ["エネルギー", "タンパク質"],
        ingredients: ["餃子の皮 (3〜4枚)", "ケチャップ (少々)", "コーン・ハム (少し)", "チーズ (適量)"],
        steps: [
            "餃子の皮にケチャップを塗り, 具を好きなように乗せる",
            "トースターで皮がパリッとするまで3分くらい焼く"
        ],
        tips: "皮が薄いから, すぐに焼けるよ。焦げないように見ててね！",
        message: "一口サイズの可愛いピザだよ。",
        videoSearch: "餃子の皮ピザ 作り方"
    },
    {
        id: 404,
        title: "マグカップオムライス",
        emoji: "☕️",
        category: "ごはん",
        nutrients: ["ビタミン", "タンパク質"],
        ingredients: ["ごはん (半分)", "卵 (1個)", "ケチャップ (大さじ1)", "ミックスベジタブル (少々)"],
        steps: [
            "マグカップにごはんとケチャップ, 野菜を入れて混ぜる",
            "その上から溶き卵を流し入れる",
            "レンジで1分半〜2分温めて完成！"
        ],
        tips: "卵が半熟くらいが美味しいよ！",
        message: "洗い物も少なくて、忙しい時にぴったり！",
        videoSearch: "マグカップオムライス 作り方"
    },
    {
        id: 405,
        title: "冷凍うどんナポリタン",
        emoji: "🍝",
        category: "ごはん",
        nutrients: ["エネルギー", "ビタミンC"],
        ingredients: ["冷凍うどん (1玉)", "ケチャップ (大さじ2)", "ソーセージ (1本)", "ピーマン (少し)"],
        steps: [
            "うどんをレンジで解凍しておく",
            "フライパンでソーセージとピーマンを炒める",
            "うどんとケチャップを入れて, 全体を混ぜながら炒める"
        ],
        tips: "パスタよりモチモチして、食べごたえがあるよ！",
        message: "うどんが洋風に大変身！",
        videoSearch: "うどんナポリタン 作り方"
    },
    {
        id: 406,
        title: "レンジでとろたまカレー",
        emoji: "🍛",
        category: "ごはん",
        nutrients: ["スタミナ", "ビタミン"],
        ingredients: ["ごはん (1膳)", "ひき肉 (30g)", "カレールー (1個)", "卵 (1個)"],
        steps: [
            "耐熱容器にひき肉, 刻んだルー, 水50mlを入れて混ぜる",
            "レンジで2分温めたら, ごはんの上に乗せる",
            "真ん中に卵を落として完成！"
        ],
        tips: "ルーをあらかじめ細かくしておくと、早く溶けるよ。",
        message: "包丁を使わずに、すぐ本格カレー！",
        videoSearch: "レンジ カレー 簡単"
    },
    {
        id: 407,
        title: "じゃがコーン蒸しパン",
        emoji: "🍞",
        category: "おやつ",
        nutrients: ["ビタミンC", "エネルギー"],
        ingredients: ["HM (150g)", "じゃがいも (少し)", "コーン (大さじ1)", "牛乳 (100ml)"],
        steps: [
            "じゃがいもをレンジで柔らかくして潰す",
            "HM, 牛乳, じゃがいも, コーンを混ぜる",
            "カップに入れて、レンジで3分温める"
        ],
        tips: "お砂糖を入れなくても、コーンとじゃがい目の甘みで美味しいよ！",
        message: "朝ごはんにもぴったりの、甘くない蒸しパンだよ。",
        videoSearch: "レンジ 蒸しパン おかず"
    },
    {
        id: 408,
        title: "爆速！ツナマヨ丼",
        emoji: "🐟",
        category: "ごはん",
        nutrients: ["DHA", "タンパク質"],
        ingredients: ["ごはん (1膳)", "ツナ缶 (1/2缶)", "マヨネーズ (大さじ1)", "醤油・海苔 (少々)"],
        steps: [
            "ツナとマヨネーズ, 醤油を混ぜる",
            "あつあつのごはんの上に乗せて, 海苔を散らす"
        ],
        tips: "ごま油を数滴垂らすと、香りがよくなって最高だよ！",
        message: "火もレンジも使わない、地球で一番早いレシピかも！？",
        videoSearch: "ツナマヨ丼 レシピ"
    },
    {
        id: 409,
        title: "ひき肉のとろたまあんかけ",
        emoji: "🍚",
        category: "おかず",
        nutrients: ["鉄分", "タンパク質"],
        ingredients: ["豚ひき肉 (50g)", "卵 (1個)", "めんつゆ (大さじ1)", "片栗粉 (少々)"],
        steps: [
            "フライパンでひき肉を炒め、めんつゆと水50mlを入れる",
            "水で溶いた片栗粉を入れてとろみをつける",
            "溶き卵を回し入れて、ひと混ぜしたら完成！"
        ],
        tips: "ごはんにかけて丼にしても最高に美味しいよ。",
        message: "ふわとろ食感で、お箸が止まらない！",
        videoSearch: "ひき肉 あんかけ 卵"
    },
    {
        id: 410,
        title: "豚バラ餅の梅つゆ炒め",
        emoji: "🥓",
        category: "和食",
        nutrients: ["エネルギー", "ビタミンB1"],
        ingredients: ["豚肉 (50g)", "お餅 (1個)", "めんつゆ (大さじ1)", "梅干し (1個)"],
        steps: [
            "お餅を小さく切って、フライパンで豚肉と一緒に焼く",
            "お餅が柔らかくなったら、叩いた梅干しとめんつゆを入れる",
            "全体を絡めたら完成！"
        ],
        tips: "お餅がくっつきやすいから、こまめに動かしてね。",
        message: "もちもち派にはたまらない、すっきり味のおかず！",
        videoSearch: "豚肉 お餅 炒め物"
    },
    {
        id: 411,
        title: "タラの和風スープ",
        emoji: "🥣",
        category: "スープ",
        nutrients: ["タンパク質", "ミネラル"],
        ingredients: ["白身魚 (1切れ)", "冷凍ブロッコリー (2房)", "白だし (小さじ1)"],
        steps: [
            "鍋にお水300mlと白だしを入れて沸騰させる",
            "一口サイズに切った魚とブロッコリーを入れる",
            "火が通るまでコトコト煮る"
        ],
        tips: "魚の骨に気をつけて、食べる前に確認しようね！",
        message: "お魚の旨味がスープに溶け出して、優しい味だよ。",
        videoSearch: "白身魚 スープ 簡単"
    },
    {
        id: 412,
        title: "マヨたまトースト",
        emoji: "🍞",
        category: "軽食",
        nutrients: ["タンパク質", "エネルギー"],
        ingredients: ["食パン (1枚)", "卵 (1個)", "マヨネーズ (適量)"],
        steps: [
            "パンのふちにマヨネーズで土手を作る",
            "真ん中に卵を落として、トースターで5分焼く"
        ],
        tips: "卵がこぼれないように、パンの中を少しスプーンで凹ませるといいよ！",
        message: "朝から元気いっぱいになれる、最強トースト！",
        videoSearch: "マヨたまトースト 作り方"
    },
    {
        id: 413,
        title: "バナナチョコパン",
        emoji: "🍌",
        category: "おやつ",
        nutrients: ["糖質", "カリウム"],
        ingredients: ["食パン (1枚)", "バナナ (1/2本)", "チョコシロップ (少々)"],
        steps: [
            "バナナを輪切りにして、パンに並べる",
            "トースターで焼いてから、仕上げにチョコをかける"
        ],
        tips: "ピーナッツバターを塗ると、さらにアメリカンな味になるよ！",
        message: "カフェみたいなデザートパン！",
        videoSearch: "バナナチョコトースト 作り方"
    },
    {
        id: 414,
        title: "ワンパンビーフライス",
        emoji: "🍳",
        category: "メイン",
        nutrients: ["スタミナ", "鉄分"],
        ingredients: ["牛肉切り落とし (50g)", "ごはん (1膳)", "コーン (大さじ1)", "バター (5g)"],
        steps: [
            "フライパンの真ん中にごはんを置き、周りにお肉を並べる",
            "バターとコーンを乗せて、お肉に焼き色がつくまで焼く",
            "焼肉のタレを回し入れて、全部を混ぜながら焼く"
        ],
        tips: "お肉をあまり動かさずに焼くと, 香ばしくなるよ！",
        message: "おうちで本格鉄板焼き気分！",
        videoSearch: "ペッパーランチ風 レシピ"
    },
    {
        id: 415,
        title: "帆立のバンバンジー和え",
        emoji: "🐚",
        category: "おかず",
        nutrients: ["タウリン", "低脂質"],
        ingredients: ["お刺身用ホタテ (3個)", "水菜またはきゅうり (少し)", "ごまドレ (大さじ1)"],
        steps: [
            "ホタテを半分にスライスする",
            "水菜を切って, ホタテと一緒にボウルに入れる",
            "ごまドレッシングをかけて和える"
        ],
        tips: "お刺身用を使うから, 火を使わなくていいんだよ！",
        message: "料亭（りょうてい）のメニューみたいな、上品な一品！",
        videoSearch: "ホタテ 和え物 簡単"
    }
];

let currentMode = 'nutrition'; // いまのモード（栄養かダイエットか）
let seenRecipeIds = []; // 一度出たレシピを全部覚えておくリスト（アプリをリセットするまで忘れないよ！）
let userStock = []; // --- 3. 食材ストックのリスト ---

// 全レシピのデータをまとめたもの（ぼうけんレシピも追加したよ！）
const allRecipeData = [...nutritionRecipes, ...dietRecipes, ...dessertRecipes, ...extraRecipes];

// --- 4. おすすめレシピを表示する関数 ---
function displayRecipes(filterText = "") {
    const recipeList = document.getElementById('recipe-list');
    if (!recipeList) return;

    const targetData = currentMode === 'nutrition' ? nutritionRecipes : dietRecipes;

    // 今ある食材が含まれるレシピを優先するよ！
    const stockMatched = targetData.filter(recipe =>
        recipe.ingredients.some(ing => userStock.some(stock => ing.includes(stock)))
    );

    // まだ見ていないレシピを探すよ
    let availableData = targetData.filter(r => !seenRecommendedRecipeIds.includes(r.id));
    
    // もし全部見てしまったら、リストをリセットしてまた最初から出せるようにするよ！
    if (availableData.length < 3) {
        seenRecommendedRecipeIds = [];
        availableData = targetData;
    }

    // シャッフルして3つ選ぶよ
    const shuffled = [...availableData].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);
    
    // 選ばれたレシピを「見たよリスト」に追加するよ
    selected.forEach(r => {
        if (!seenRecommendedRecipeIds.includes(r.id)) {
            seenRecommendedRecipeIds.push(r.id);
        }
    });

    recipeList.style.opacity = "0";
    setTimeout(() => {
        recipeList.innerHTML = "";
        const filtered = selected.filter(r => {
            const text = filterText.toLowerCase();
            return r.title.includes(text) || r.nutrients.some(n => n.includes(text));
        });

        filtered.forEach((recipe, i) => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.style.animation = `simpleFadeIn 0.5s ease forwards ${i * 0.1}s`;

            // ストック食材が入っている場合は目立たせる
            const isMatch = recipe.ingredients.some(ing => userStock.some(stock => ing.includes(stock)));
            const matchTag = isMatch ? `<span style="background:#55efc4; color:white; padding:2px 8px; border-radius:10px; font-size:10px; margin-bottom:5px; display:inline-block;">✨ ストック食材で作れる！</span>` : "";

            card.innerHTML = `
                <div class="recipe-info">
                    ${matchTag}
                    <div style="font-size: 3rem; margin-bottom: 10px;">${recipe.emoji}</div>
                    <div style="color: #888; font-size: 0.7rem; font-weight: bold;">[${recipe.category}]</div>
                    <h3>${recipe.title}</h3>
                    <div>${recipe.nutrients.map(n => `<span class="nutrient-tag">${n}</span>`).join('')}</div>
                </div>
            `;
            card.onclick = () => showDetail(recipe);
            recipeList.appendChild(card);
        });
        recipeList.style.opacity = "1";
    }, 300);
}

// --- 4.5 時短レシピを表示する関数 ---
function displayQuickRecipes() {
    const quickList = document.getElementById('quick-recipe-list');
    if (!quickList) return;

    // 「ネットで探しています」という雰囲気を出すよ
    quickList.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 20px;">
            <div class="spinner" style="margin: 0 auto 10px;"></div>
            <p style="color: #6c5ce7; font-weight: bold;">ネットでレシピをさがしているよ...🔍</p>
        </div>
    `;

    // 0.8秒待ってから表示する（ネット検索っぽくするため！）
    setTimeout(() => {
        // 時短（じたん）レシピの候補（こうほ）の中で、いま冷蔵庫にある食材が使われているものだけを選び出すよ
        const candidates = allRecipeData.filter(r => 
            (r.id >= 300 || r.category === "軽食" || r.steps.length <= 3) &&
            r.ingredients.some(ing => userStock.some(stock => ing.includes(stock)))
        );

        // もし冷蔵庫にある食材で作れる時短レシピが1つもないとき
        if (candidates.length === 0) {
            quickList.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 20px; color: #888;">
                    <p style="font-size: 1.2rem; margin-bottom: 10px;">⚡️ 合う時短レシピが見つからなかったよ</p>
                    <p style="font-size: 0.9rem;">冷蔵庫に別の食材を入れてみてね！</p>
                </div>
            `;
            return;
        }

        // まだ見ていないものを探すよ
        let available = candidates.filter(r => !seenRecipeIds.includes(r.id));
        
        // 何個表示するか決めるよ（最大で2個表示するよ）
        const requiredCount = Math.min(2, candidates.length);

        // 全部見終わっちゃったら、見た履歴（りれき）をリセットしてまた最初から出せるようにするよ
        if (available.length < requiredCount) {
            // ここで特別な「再検索」メッセージを出すよ！
            quickList.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 20px; animation: simpleFadeIn 0.5s;">
                    <p style="font-size: 2rem;">🌍✈️🔍</p>
                    <p style="color: #6c5ce7; font-weight: bold;">世界のウェブからもっともっと<br>最新レシピを探しに行っているよ！</p>
                    <div class="spinner" style="margin: 10px auto;"></div>
                </div>
            `;
            
            // 少しだけ待ってからリセットして表示するよ
            setTimeout(() => {
                seenRecipeIds = seenRecipeIds.filter(id => !candidates.some(c => c.id === id));
                displayQuickRecipes(); 
            }, 1500);
            return;
        }

        const shuffled = [...available].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, requiredCount);

        // 出したレシピを「見たよリスト」に追加！
        selected.forEach(r => {
            if (!seenRecipeIds.includes(r.id)) seenRecipeIds.push(r.id);
        });

        quickList.innerHTML = "";
        selected.forEach((recipe, i) => {
            const isMatch = recipe.ingredients.some(ing => userStock.some(stock => ing.includes(stock)));
            const matchTag = isMatch ? `<span style="background:#55efc4; color:white; padding:1px 6px; border-radius:8px; font-size:9px; display:inline-block; margin-bottom:2px;">✨ あるよ！</span>` : "";

            const card = document.createElement('div');
            card.className = 'recipe-card quick';
            card.style.animation = `simpleFadeIn 0.5s ease forwards ${i * 0.1}s`;
            card.innerHTML = `
                <div class="recipe-info">
                    ${matchTag}
                    <div style="font-size: 2.5rem; margin-bottom: 5px;">${recipe.emoji}</div>
                    <h3>${recipe.title}</h3>
                    <span class="time-tag">⏱ ネットで見つけた！</span>
                </div>
            `;
            card.onclick = () => showDetail(recipe);
            quickList.appendChild(card);
        });
    }, 800);
}

// --- 4.6 デザートを表示する関数 ---
function displayDesserts() {
    const dessertList = document.getElementById('dessert-recipe-list');
    if (!dessertList) return;

    dessertList.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 20px;">
            <div class="spinner" style="margin: 0 auto 10px;"></div>
            <p style="color: #ff7675; font-weight: bold;">おいしいデザートをネットで検索中...🍓</p>
        </div>
    `;

    setTimeout(() => {
        // デザートの候補（こうほ）の中で、いま冷蔵庫にある食材が使われているものだけを選び出すよ
        const candidates = dessertRecipes.filter(r =>
            r.ingredients.some(ing => userStock.some(stock => ing.includes(stock)))
        );

        // もし冷蔵庫にある食材で作れるデザートが1つもないとき
        if (candidates.length === 0) {
            dessertList.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 20px; color: #ff7675;">
                    <p style="font-size: 1.2rem; margin-bottom: 10px;">🍰 合うデザートが見つからなかったよ</p>
                    <p style="font-size: 0.9rem;">冷蔵庫にたまごや牛乳（ぎゅうにゅう）、くだものなどを入れてみてね！</p>
                </div>
            `;
            return;
        }

        let available = candidates.filter(r => !seenRecipeIds.includes(r.id));
        
        // 何個表示するか決めるよ（最大で3個表示するよ）
        const requiredCount = Math.min(3, candidates.length);

        // 全部見終わっちゃったら、見た履歴（りれき）をリセットしてまた最初から出せるようにするよ
        if (available.length < requiredCount) {
            dessertList.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 20px; animation: simpleFadeIn 0.5s;">
                    <p style="font-size: 2rem;">🍰✨🌎</p>
                    <p style="color: #ff7675; font-weight: bold;">世界中のおいしいデザートを<br>あつめているよ！ちょっとまってね！</p>
                    <div class="spinner" style="margin: 10px auto;"></div>
                </div>
            `;
            setTimeout(() => {
                seenRecipeIds = seenRecipeIds.filter(id => !candidates.some(c => c.id === id));
                displayDesserts();
            }, 1500);
            return;
        }

        const shuffled = [...available].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, requiredCount);

        selected.forEach(r => {
            if (!seenRecipeIds.includes(r.id)) seenRecipeIds.push(r.id);
        });

        dessertList.innerHTML = "";
        selected.forEach((recipe, i) => {
            const isMatch = recipe.ingredients.some(ing => userStock.some(stock => ing.includes(stock)));
            const matchTag = isMatch ? `<span style="background:#55efc4; color:white; padding:2px 8px; border-radius:10px; font-size:10px; margin-bottom:5px; display:inline-block;">✨ あるよ！</span>` : "";

            const card = document.createElement('div');
            card.className = 'recipe-card dessert';
            card.style.animation = `simpleFadeIn 0.5s ease forwards ${i * 0.1}s`;
            card.innerHTML = `
                <div class="recipe-info">
                    ${matchTag}
                    <div style="font-size: 3rem; margin-bottom: 10px;">${recipe.emoji}</div>
                    <div style="color: #888; font-size: 0.7rem; font-weight: bold;">[${recipe.category}]</div>
                    <h3>${recipe.title}</h3>
                    <div>${recipe.nutrients.map(n => `<span class="nutrient-tag">${n}</span>`).join('')}</div>
                </div>
            `;
            card.onclick = () => showDetail(recipe);
            dessertList.appendChild(card);
        });
    }, 800);
}

// --- 5.7 全レシピ一覧を表示する関数 ---
function displayAllRecipes() {
    const allList = document.getElementById('all-recipes-list');
    if (!allList) return;

    const targetData = currentMode === 'nutrition' ? nutritionRecipes : dietRecipes;

    // ストックにある食材が1つでも入っているレシピだけを絞り込むよ
    const availableRecipes = targetData.filter(recipe =>
        recipe.ingredients.some(ing => userStock.some(stock => ing.includes(stock)))
    );

    allList.innerHTML = "";

    if (availableRecipes.length === 0) {
        // 合うレシピがないときのメッセージ
        allList.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: #888; background: rgba(255,255,255,0.5); border-radius: 20px; border: 2px dashed #ccc;">
                <p style="font-size: 1.2rem; margin-bottom: 10px;">🍳 合うレシピが見つからなかったよ</p>
                <p style="font-size: 0.9rem;">冷蔵庫にある食材を上のリストに入れてみてね！<br>ピッタリなレシピをここに表示するよ✨</p>
            </div>
        `;
        return;
    }

    availableRecipes.forEach((recipe, i) => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.style.animation = `simpleFadeIn 0.5s ease forwards ${i * 0.05}s`;

        card.innerHTML = `
            <div class="recipe-info">
                <span style="background:#55efc4; color:white; padding:2px 8px; border-radius:10px; font-size:10px; margin-bottom:5px; display:inline-block;">✨ ストック食材でOK！</span>
                <div style="font-size: 2.5rem; margin-bottom: 5px;">${recipe.emoji}</div>
                <div style="color: #888; font-size: 0.7rem; font-weight: bold;">[${recipe.category}]</div>
                <h3>${recipe.title}</h3>
                <div>${recipe.nutrients.map(n => `<span class="nutrient-tag">${n}</span>`).join('')}</div>
            </div>
        `;
        card.onclick = () => showDetail(recipe);
        allList.appendChild(card);
    });
}

// --- 5. 食材ストックを管理する関数 ---
function displayStock() {
    const foodList = document.getElementById('food-list');
    if (!foodList) return;
    foodList.innerHTML = "";
    userStock.forEach((food, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${food}</span>
            <button class="delete-btn" onclick="removeFood(${index})">けす</button>
        `;
        foodList.appendChild(li);
    });
    // 食材が変わったらレシピを更新するよ！
    refreshAllRecipes();
}

function addFood() {
    const input = document.getElementById('food-input');
    const food = input.value.trim();
    if (food) {
        userStock.push(food);
        input.value = "";
        displayStock();
    }
}

function removeFood(index) {
    userStock.splice(index, 1);
    displayStock();
}

function refreshAllRecipes() {
    // 開いているメニューがあれば更新する
    const qList = document.getElementById('quick-recipe-list');
    if (qList && qList.style.display !== 'none') displayQuickRecipes();

    const dList = document.getElementById('dessert-recipe-list');
    if (dList && dList.style.display !== 'none') displayDesserts();
}

// --- 6. モードを切り替える関数 ---
function switchMode(mode) {
    currentMode = mode;
    document.getElementById('tab-nutrition').classList.toggle('active', mode === 'nutrition');
    document.getElementById('tab-diet').classList.toggle('active', mode === 'diet');
    document.body.classList.toggle('diet-mode', mode === 'diet');
    displayRecipes();
    displayAllRecipes(); // ずかんも更新するよ
}

// --- 7. 詳しく表示する関数 ---
function showDetail(recipe) {
    const modal = document.getElementById('modal');
    const detail = document.getElementById('recipe-detail');
    detail.innerHTML = `
        <div class="detail-header">
            <div style="font-size: 4rem;">${recipe.emoji}</div>
            <h2>${recipe.title}</h2>
            <p><strong>✨ ${recipe.message}</strong></p>
        </div>
        <div class="detail-section">
            <h4>🍎 このレシピの効果</h4>
            <p>${recipe.nutrients.join('、')}</p>
        </div>
        <div class="detail-section">
            <h4>🛒 使う材料</h4>
            <ul>${recipe.ingredients.map(i => {
        const isHave = userStock.some(s => i.includes(s));
        const style = isHave ? "color: #00b894; font-weight: bold;" : "";
        const check = isHave ? " ✅" : "";
        return `<li style="${style}">${i}${check}</li>`;
    }).join('')}</ul>
        </div>
        <div class="detail-section">
            <h4>🍳 作り方ステップ</h4>
            <ol>${recipe.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
        <div class="detail-section" style="background: #fff9e6; border: 2px dashed #ffcc00; border-radius: 15px; padding: 15px;">
            <h4 style="color: #e6b800; margin-top: 0;">💡 美味しく作るコツ</h4>
            <p style="margin-bottom: 0;">${recipe.tips}</p>
        </div>
        <div style="margin-top: 20px; text-align: center;">
            <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(recipe.videoSearch)}" target="_blank" class="video-button">
                🎥 作り方を動画でチェック！
            </a>
        </div>
    `;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

// --- 9. カメラとAIスキャンの動き（シミュレーション） ---

// AIが見つけそうな食材のリストだよ
const possibleFoods = ["たまご", "牛乳", "にんじん", "たまねぎ", "じゃがいも", "キャベツ", "鶏肉", "豚肉"];
let currentDetectedItems = []; // いま見つけた食材を覚えておくリスト

// 写真を選んだあとに動くプログラム
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // 選んだ写真を画面に見せる準備をするよ
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = document.getElementById('preview-image');
        if (preview) preview.src = e.target.result;
        
        // 「分析中...」の画面を表示するよ
        const modal = document.getElementById('analysis-modal');
        if (modal) modal.style.display = 'flex';
        
        // スキャンの動きを開始するよ
        startScanning();
    };
    reader.readAsDataURL(file);
}

// AIがスキャンしているように見せる動き
function startScanning() {
    const statusText = document.getElementById('status-text');
    const detectedContainer = document.getElementById('detected-items-container');
    const statusArea = document.querySelector('.analysis-status');
    const scannerLine = document.querySelector('.scanner-line');
    
    // 最初の状態にリセットするよ
    if (statusText) statusText.innerText = "AIが食材を探しています...";
    if (detectedContainer) detectedContainer.style.display = "none";
    if (statusArea) statusArea.style.display = "block";
    if (scannerLine) scannerLine.style.display = "block";
    
    // 3秒（3000ミリ秒）待ってから「見つけた！」と表示するよ
    setTimeout(() => {
        if (statusArea) statusArea.style.display = "none";
        if (scannerLine) scannerLine.style.display = "none";
        showDetectedResults();
    }, 3000);
}

// 見つけた食材を画面に並べるプログラム
function showDetectedResults() {
    const detectedList = document.getElementById('detected-list');
    const detectedContainer = document.getElementById('detected-items-container');
    
    if (!detectedList || !detectedContainer) return;
    
    detectedList.innerHTML = "";
    
    // ランダムに2〜4個の食材を「見つけたこと」にするよ
    const count = 2 + Math.floor(Math.random() * 3);
    const shuffled = [...possibleFoods].sort(() => 0.5 - Math.random());
    currentDetectedItems = shuffled.slice(0, count);
    
    // 見つかった食材をひとつずつ画面に作るよ
    currentDetectedItems.forEach(food => {
        const span = document.createElement('span');
        span.className = 'detected-tag active'; 
        span.style.margin = "5px";
        span.style.display = "inline-block";
        span.innerText = `✨ ${food}`;
        detectedList.appendChild(span);
    });
    
    detectedContainer.style.display = "block";
}

// 「これらを冷蔵庫に入れる」ボタンを押したとき
function confirmDetection() {
    currentDetectedItems.forEach(food => {
        // すでに持っているか確認して、なければ冷蔵庫に追加するよ
        if (!userStock.includes(food)) {
            userStock.push(food);
        }
    });
    
    // 冷蔵庫のリストを更新して、画面を閉じるよ
    displayStock();
    closeAnalysisModal();
}

// 分析画面を閉じるプログラム
function closeAnalysisModal() {
    const modal = document.getElementById('analysis-modal');
    if (modal) modal.style.display = 'none';
    // 写真選びの入力をリセットしておくよ
    const imageInput = document.getElementById('image-input');
    if (imageInput) imageInput.value = "";
}

// --- 8. 初期設定 ---
window.onload = () => {
    displayDesserts();
    displayQuickRecipes();
    displayAllRecipes(); 
    displayStock();

    // ※ 自動更新タイマーは, ゆっくり読めるように止めたよ！

    // --- カメラ機能（スキャン）の設定 ---
    const cameraBtn = document.getElementById('camera-button');
    const imageInput = document.getElementById('image-input');
    
    if (cameraBtn && imageInput) {
        // カメラボタンを押したら、写真を選ぶ画面を開くよ
        cameraBtn.onclick = () => imageInput.click();
        
        // 写真を選び終わったら、handleImageUpload プログラムを動かすよ
        imageInput.onchange = handleImageUpload;
    }

    // 「冷蔵庫に入れる」ボタンの設定
    const confirmBtn = document.getElementById('confirm-detection');
    if (confirmBtn) confirmBtn.onclick = confirmDetection;

    // 「やりなおす」ボタンの設定
    const cancelBtn = document.getElementById('cancel-detection');
    if (cancelBtn) cancelBtn.onclick = closeAnalysisModal;

    // 食材追加ボタン
    const addBtn = document.getElementById('add-button');
    if (addBtn) addBtn.onclick = addFood;

    // エンターキーでも追加できるようにするよ
    const foodInput = document.getElementById('food-input');
    if (foodInput) {
        foodInput.onkeypress = (e) => {
            if (e.key === 'Enter') addFood();
        };
    }

    // 時短レシピのトグル
    const quickToggle = document.getElementById('quick-recipe-toggle');
    const quickListContainer = document.getElementById('quick-recipe-list');
    const quickIcon = document.getElementById('quick-toggle-icon');
    if (quickToggle && quickListContainer) {
        quickToggle.addEventListener('click', () => {
            // 開くときでも閉じるときでも、常に新しいレシピに入れ替えるよ！
            displayQuickRecipes(); 
            if (quickListContainer.style.display === 'none') {
                quickListContainer.style.display = 'grid';
                if (quickIcon) quickIcon.style.transform = 'rotate(180deg)';
            } else {
                quickListContainer.style.display = 'none';
                if (quickIcon) quickIcon.style.transform = 'rotate(0deg)';
            }
        });
    }

    const quickShuffle = document.getElementById('quick-shuffle');
    if (quickShuffle) {
        quickShuffle.onclick = (e) => { e.stopPropagation(); displayQuickRecipes(); };
    }


    // デザートのトグル
    const dessertToggle = document.getElementById('dessert-recipe-toggle');
    const dessertListContainer = document.getElementById('dessert-recipe-list-container') || document.getElementById('dessert-recipe-list');
    const dessertIcon = document.getElementById('dessert-toggle-icon');
    if (dessertToggle && dessertListContainer) {
        dessertToggle.addEventListener('click', () => {
            // ここも開くたびに新しくするよ！
            displayDesserts();
            if (dessertListContainer.style.display === 'none') {
                dessertListContainer.style.display = 'block';
                if (dessertIcon) dessertIcon.style.transform = 'rotate(180deg)';
            } else {
                dessertListContainer.style.display = 'none';
                if (dessertIcon) dessertIcon.style.transform = 'rotate(0deg)';
            }
        });
    }

    const dessertShuffle = document.getElementById('dessert-shuffle');
    if (dessertShuffle) {
        dessertShuffle.onclick = (e) => { e.stopPropagation(); displayDesserts(); };
    }

    const closeModal = document.getElementById('close-modal');
    if (closeModal) {
        closeModal.onclick = () => {
            const m = document.getElementById('modal');
            if (m) {
                m.classList.remove('show');
                setTimeout(() => m.style.display = 'none', 300);
            }
        };
    }

    window.onclick = (event) => {
        const modal = document.getElementById('modal');
        if (modal && event.target == modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        }
    };
};

// --- 10. サービスワーカー（お留守番プログラム）を登録するよ ---
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./sw.js")
            .then((registration) => {
                console.log("アプリをオフラインでも動くように登録できたよ！", registration.scope);
            })
            .catch((err) => {
                console.log("アプリの登録に失敗したよ：", err);
            });
    });
}

