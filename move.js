const MOVES = {
    fast: {
        /* ノーマル (Normal) */
        "あくび": {
            nameEn: "Yawn",
            aliases: [],
            type: "ノーマル", pwr: 0, eng: 12, turns: 4 },
        "いあいぎり": {
            nameEn: "Cut",
            aliases: [],
            type: "ノーマル", pwr: 3, eng: 2, turns: 1 },
        "たいあたり": {
            nameEn: "Tackle",
            aliases: [],
            type: "ノーマル", pwr: 3, eng: 3, turns: 1 },
        "でんこうせっか": {
            nameEn: "Quick Attack",
            aliases: [],
            type: "ノーマル", pwr: 5, eng: 8, turns: 2 },
        "とっしん": {
            nameEn: "Take Down",
            aliases: [],
            type: "ノーマル", pwr: 14, eng: 9, turns: 3 },
        "はたく": {
            nameEn: "Pound",
            aliases: [],
            type: "ノーマル", pwr: 4, eng: 4, turns: 2 },
        "ひっかく": {
            nameEn: "Scratch",
            aliases: [],
            type: "ノーマル", pwr: 3, eng: 4, turns: 1 },
        "プレゼント": {
            nameEn: "Present",
            aliases: [],
            type: "ノーマル", pwr: 3, eng: 12, turns: 3 },
        "へんしん": {
            nameEn: "Transform",
            aliases: [],
            type: "ノーマル", pwr: 0, eng: 0, turns: 3 },
        "ロックオン": {
            nameEn: "Lock-On",
            aliases: [],
            type: "ノーマル", pwr: 1, eng: 5, turns: 1 },

        /* ひこう (Flying) */
        "エアスラッシュ": {
            nameEn: "Air Slash",
            aliases: [],
            type: "ひこう", pwr: 9, eng: 9, turns: 3 },
        "かぜおこし": {
            nameEn: "Gust",
            aliases: [],
            type: "ひこう", pwr: 16, eng: 14, turns: 4 },
        "つつく": {
            nameEn: "Peck",
            aliases: [],
            type: "ひこう", pwr: 6, eng: 8, turns: 2 },
        "つばさでうつ": {
            nameEn: "Wing Attack",
            aliases: ["つばう"],
            type: "ひこう", pwr: 5, eng: 8, turns: 2 },
        "めざめるパワー(飛)": {
            nameEn: "Hidden Power (Flying)",
            aliases: ["めざぱ"],
            type: "ひこう", pwr: 9, eng: 8, turns: 3 },

        /* ほのお (Fire) */
        "ひのこ": {
            nameEn: "Ember",
            aliases: [],
            type: "ほのお", pwr: 4, eng: 9, turns: 2 },
        "ほのおのうず": {
            nameEn: "Fire Spin",
            aliases: [],
            type: "ほのお", pwr: 11, eng: 10, turns: 3 },
        "ほのおのキバ": {
            nameEn: "Fire Fang",
            aliases: ["ほのきば"],
            type: "ほのお", pwr: 8, eng: 6, turns: 2 },
        "めざめるパワー(炎)": {
            nameEn: "Hidden Power (Fire)",
            aliases: ["めざぱ"],
            type: "ほのお", pwr: 9, eng: 8, turns: 3 },
        "やきつくす": {
            nameEn: "Incinerate",
            aliases: [],
            type: "ほのお", pwr: 20, eng: 20, turns: 5 },

        /* みず (Water) */
        "あわ": {
            nameEn: "Bubble",
            aliases: [],
            type: "みず", pwr: 8, eng: 11, turns: 3 },
        "たきのぼり": {
            nameEn: "Waterfall",
            aliases: [],
            type: "みず", pwr: 11, eng: 10, turns: 3 },
        "はねる": {
            nameEn: "Splash",
            aliases: [],
            type: "みず", pwr: 0, eng: 12, turns: 4 },
        "みずしゅりけん": {
            nameEn: "Water Shuriken",
            aliases: [],
            type: "みず", pwr: 6, eng: 14, turns: 3 },
        "みずでっぽう": {
            nameEn: "Water Gun",
            aliases: [],
            type: "みず", pwr: 3, eng: 3, turns: 1 },
        "みずびたし": {
            nameEn: "Soak",
            aliases: [],
            type: "みず", pwr: 6, eng: 8, turns: 2 },
        "めざめるパワー(水)": {
            nameEn: "Hidden Power (Water)",
            aliases: ["めざぱ"],
            type: "みず", pwr: 9, eng: 8, turns: 3 },

        /* くさ (Grass) */
        "このは": {
            nameEn: "Leafage",
            aliases: [],
            type: "くさ", pwr: 6, eng: 8, turns: 2 },
        "タネマシンガン": {
            nameEn: "Bullet Seed",
            aliases: ["たねがん"],
            type: "くさ", pwr: 5, eng: 13, turns: 3 },
        "つるのムチ": {
            nameEn: "Vine Whip",
            aliases: ["つるむち"],
            type: "くさ", pwr: 5, eng: 8, turns: 2 },
        "はっぱカッター": {
            nameEn: "Razor Leaf",
            aliases: [],
            type: "くさ", pwr: 9, eng: 4, turns: 2 },
        "マジカルリーフ": {
            nameEn: "Magical Leaf",
            aliases: ["まじり"],
            type: "くさ", pwr: 10, eng: 10, turns: 3 },
        "めざめるパワー(草)": {
            nameEn: "Hidden Power (Grass)",
            aliases: ["めざぱ"],
            type: "くさ", pwr: 9, eng: 8, turns: 3 },

        /* でんき (Electoric) */
        "かみなりのキバ": {
            nameEn: "Thunder Fang",
            aliases: ["かみきば"],
            type: "でんき", pwr: 8, eng: 6, turns: 2 },
        "スパーク": {
            nameEn: "Spark",
            aliases: [],
            type: "でんき", pwr: 5, eng: 7, turns: 2 },
        "チャージビーム": {
            nameEn: "Charge Beam",
            aliases: ["ちゃーび"],
            type: "でんき", pwr: 6, eng: 11, turns: 3 },
        "でんきショック": {
            nameEn: "Thunder Shock",
            aliases: [],
            type: "でんき", pwr: 4, eng: 9, turns: 2 },
        "ボルトチェンジ": {
            nameEn: "Volt Switch",
            aliases: ["ぼるちぇん"],
            type: "でんき", pwr: 14, eng: 16, turns: 4 },
        "めざめるパワー(電)": {
            nameEn: "Hidden Power (Electric)",
            aliases: ["めざぱ"],
            type: "でんき", pwr: 9, eng: 8, turns: 3 },

        /* こおり (Ice) */
        "こおりのいぶき": {
            nameEn: "Frost Breath",
            aliases: [],
            type: "こおり", pwr: 7, eng: 5, turns: 2 },
        "こおりのキバ": {
            nameEn: "Ice Fang",
            aliases: [],
            type: "こおり", pwr: 8, eng: 6, turns: 2 },
        "こおりのつぶて": {
            nameEn: "Iche Shard",
            aliases: [],
            type: "こおり", pwr: 9, eng: 10, turns: 3 },
        "こなゆき": {
            nameEn: "Powder Snow",
            aliases: [],
            type: "こおり", pwr: 6, eng: 8, turns: 2 },
        "めざめるパワー(氷)": {
            nameEn: "Hidden Power (Ice)",
            aliases: ["めざぱ"],
            type: "こおり", pwr: 9, eng: 8, turns: 3 },

        /* かくとう (Fighthing) */
        "いわくだき": {
            nameEn: "Rock Smash",
            aliases: [],
            type: "かくとう", pwr: 9, eng: 7, turns: 3 },
        "カウンター": {
            nameEn: "Counter",
            aliases: [],
            type: "かくとう", pwr: 8, eng: 6, turns: 2 },
        "からてチョップ": {
            nameEn: "Karate Chop",
            aliases: ["からちょ"],
            type: "かくとう", pwr: 5, eng: 9, turns: 2 },
        "けたぐり": {
            nameEn: "Low Kick",
            aliases: [],
            type: "かくとう", pwr: 6, eng: 8, turns: 2 },
        "にどげり": {
            nameEn: "Double Kick",
            aliases: [],
            type: "かくとう", pwr: 8, eng: 12, turns: 3 },
        "はっけい": {
            nameEn: "Force Palm",
            aliases: [],
            type: "かくとう", pwr: 13, eng: 10, turns: 3 },
        "めざめるパワー(格)": {
            nameEn: "Hidden Power (Fighting)",
            aliases: ["めざぱ"],
            type: "かくとう", pwr: 9, eng: 8, turns: 3 },

        /* どく (Poison) */
        "どくづき": {
            nameEn: "Poison Jab",
            aliases: [],
            type: "どく", pwr: 7, eng: 7, turns: 2 },
        "どくばり": {
            nameEn: "Poison Sting",
            aliases: [],
            type: "どく", pwr: 4, eng: 9, turns: 2 },
        "めざめるパワー(毒)": {
            nameEn: "Hidden Power (Poison)",
            aliases: ["めざぱ"],
            type: "どく", pwr: 9, eng: 8, turns: 3 },
        "ようかいえき": {
            nameEn: "Acid",
            aliases: [],
            type: "どく", pwr: 6, eng: 8, turns: 2 },

        /* じめん (Ground) */
        "すなかけ": {
            nameEn: "Sand Attack",
            aliases: [],
            type: "じめん", pwr: 2, eng: 4, turns: 1 },
        "どろかけ": {
            nameEn: "Mud-Slap",
            aliases: [],
            type: "じめん", pwr: 11, eng: 10, turns: 3 },
        "マッドショット": {
            nameEn: "Mud Shot",
            aliases: [],
            type: "じめん", pwr: 3, eng: 9, turns: 2 },
        "めざめるパワー(地)": {
            nameEn: "Hidden Power (Ground)",
            aliases: ["めざぱ"],
            type: "じめん", pwr: 9, eng: 8, turns: 3 },

        /* エスパー (Psychic) */
        "サイコウェーブ": {
            nameEn: "Psywave",
            aliases: [],
            type: "エスパー", pwr: 3, eng: 4, turns: 1 },
        "サイコカッター": {
            nameEn: "Psycho Cut",
            aliases: [],
            type: "エスパー", pwr: 4, eng: 9, turns: 2 },
        "しねんのずつき": {
            nameEn: "Zen Headbutt",
            aliases: [],
            type: "エスパー", pwr: 8, eng: 6, turns: 3 },
        "じんつうりき": {
            nameEn: "Extrasensory",
            aliases: [],
            type: "エスパー", pwr: 8, eng: 10, turns: 3 },
        "ねんりき": {
            nameEn: "Confusion",
            aliases: [],
            type: "エスパー", pwr: 16, eng: 14, turns: 4 },
        "めざめるパワー(超)": {
            nameEn: "Hidden Power (Psychic)",
            aliases: ["めざぱ"],
            type: "エスパー", pwr: 9, eng: 8, turns: 3 },

        /* むし (Bug) */
        "まとわりつく": {
            nameEn: "Infestation",
            aliases: [],
            type: "むし", pwr: 10, eng: 12, turns: 3 },
        "むしくい": {
            nameEn: "Bug Bite",
            aliases: [],
            type: "むし", pwr: 4, eng: 3, turns: 1 },
        "むしのていこう": {
            nameEn: "Struggle Bug",
            aliases: [],
            type: "むし", pwr: 9, eng: 8, turns: 3 },
        "めざめるパワー(虫)": {
            nameEn: "Hidden Power (Bug)",
            aliases: ["めざぱ"],
            type: "むし", pwr: 9, eng: 8, turns: 3 },
        "れんぞくぎり": {
            nameEn: "Fury Cutter",
            aliases: ["れんぎり"],
            type: "むし", pwr: 3, eng: 4, turns: 1 },

        /* いわ (Rock) */
        "いわおとし": {
            nameEn: "Rock Throw",
            aliases: [],
            type: "いわ", pwr: 8, eng: 4, turns: 2 },
        "うちおとす": {
            nameEn: "Smack Down",
            aliases: [],
            type: "いわ", pwr: 11, eng: 8, turns: 3 },
        "ころがる": {
            nameEn: "Rollout",
            aliases: [],
            type: "いわ", pwr: 7, eng: 13, turns: 3 },
        "めざめるパワー(岩)": {
            nameEn: "Hidden Power (Rock)",
            aliases: ["めざぱ"],
            type: "いわ", pwr: 9, eng: 8, turns: 3 },

        /* ゴースト (Ghost) */
        "おどろかす": {
            nameEn: "Astonish",
            aliases: [],
            type: "ゴースト", pwr: 12, eng: 10, turns: 3 },
        "したでなめる": {
            nameEn: "Lick",
            aliases: ["したなめ"],
            type: "ゴースト", pwr: 3, eng: 3, turns: 1 },
        "シャドークロー": {
            nameEn: "Shadow Claw",
            aliases: [],
            type: "ゴースト", pwr: 6, eng: 8, turns: 2 },
        "たたりめ": {
            nameEn: "Hex",
            aliases: [],
            type: "ゴースト", pwr: 7, eng: 13, turns: 3 },
        "めざめるパワー(霊)": {
            nameEn: "Hidden Power (Ghost)",
            aliases: ["めざぱ"],
            type: "ゴースト", pwr: 9, eng: 8, turns: 3 },

        /* ドラゴン (Dragon) */
        "ドラゴンテール": {
            nameEn: "Dragon Tail",
            aliases: ["どらて"],
            type: "ドラゴン", pwr: 9, eng: 12, turns: 3 },
        "めざめるパワー(竜)": {
            nameEn: "Hidden Power (Dragon)",
            aliases: ["めざぱ"],
            type: "ドラゴン", pwr: 9, eng: 8, turns: 3 },
        "りゅうのいぶき": {
            nameEn: "Dragon Breath",
            aliases: [],
            type: "ドラゴン", pwr: 3, eng: 4, turns: 1 },

        /* あく (Dark) */
        "かみつく": {
            nameEn: "Bite",
            aliases: [],
            type: "あく", pwr: 2, eng: 4, turns: 1 },
        "だましうち": {
            nameEn: "Feint Attack",
            aliases: [],
            type: "あく", pwr: 6, eng: 6, turns: 2 },
        "バークアウト": {
            nameEn: "Snarl",
            aliases: ["ばくあ"],
            type: "あく", pwr: 5, eng: 13, turns: 3 },
        "ふいうち": {
            nameEn: "Sucker Punch",
            aliases: [],
            type: "あく", pwr: 8, eng: 7, turns: 2 },
        "めざめるパワー(悪)": {
            nameEn: "Hidden Power (Dark)",
            aliases: ["めざぱ"],
            type: "あく", pwr: 9, eng: 8, turns: 3 },

        /* はがね (Steel) */
        "アイアンテール": {
            nameEn: "Iron Tail",
            aliases: [],
            type: "はがね", pwr: 10, eng: 7, turns: 3 },
        "きんぞくおん": {
            nameEn: "Metal Sound",
            aliases: [],
            type: "はがね", pwr: 5, eng: 8, turns: 2 },
        "はがねのつばさ": {
            nameEn: "Steel Wing",
            aliases: ["はがつば"],
            type: "はがね", pwr: 7, eng: 5, turns: 2 },
        "バレットパンチ": {
            nameEn: "Bullet Punch",
            aliases: ["ばれぱん"],
            type: "はがね", pwr: 7, eng: 7, turns: 2 },
        "めざめるパワー(鋼)": {
            nameEn: "Hidden Power (Steel)",
            aliases: ["めざぱ"],
            type: "はがね", pwr: 9, eng: 8, turns: 3 },
        "メタルクロー": {
            nameEn: "Metal Claw",
            aliases: ["めたくろ"],
            type: "はがね", pwr: 5, eng: 7, turns: 2 },

        /* フェアリー (Fairy) */
        "あまえる": {
            nameEn: "Charm",
            aliases: [],
            type: "フェアリー", pwr: 12, eng: 8, turns: 3 },
        "ジオコントロール": {
            nameEn: "Geomancy",
            aliases: [],
            type: "フェアリー", pwr: 8, eng: 13, turns: 3 },
        "ようせいのかぜ": {
            nameEn: "Fairy Wind",
            aliases: [],
            type: "フェアリー", pwr: 4, eng: 9, turns: 2 }
    },

    special: {
        /* ノーマル (Normal) */
        "ウェザーボール(ノーマル)": {
            nameEn: "Weather Ball (Normal)",
            aliases: ["うぇざぼ"],
            type: "ノーマル", pwr: 60, eng: 35 },
        "おんがえし": {
            nameEn: "Return",
            aliases: [],
            type: "ノーマル", pwr: 130, eng: 70 },
        "ギガインパクト": {
            nameEn: "Giga Impact",
            aliases: [],
            type: "ノーマル", pwr: 150, eng: 80 },
        "スピードスター": {
            nameEn: "Swift",
            aliases: ["すぴすた"],
            type: "ノーマル", pwr: 55, eng: 35 },
        "つのでつく": {
            nameEn: "Horn Attack",
            aliases: [],
            type: "ノーマル", pwr: 40, eng: 35 },
        "テクノバスター(普)": {
            nameEn: "Techno Blast (Normal)",
            aliases: ["てくば"],
            type: "ノーマル", pwr: 120, eng: 55 },
        "とっておき": {
            nameEn: "Last Resort",
            aliases: [],
            type: "ノーマル", pwr: 90, eng: 55 },
        "トライアタック": {
            nameEn: "Tri Attack",
            aliases: ["とらあた"],
            type: "ノーマル", pwr: 65, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1},
                      { target: "opponent", stat: "def", stage: -1}],
            chance: 0.5 },
        "にぎりつぶす": {
            nameEn: "Crush Grip",
            aliases: [],
            type: "ノーマル", pwr: 110, eng: 50 },
        "のしかかり": {
            nameEn: "Body Slam",
            aliases: [],
            type: "ノーマル", pwr: 65, eng: 40 },
        "はかいこうせん": {
            nameEn: "Hyper Beam",
            aliases: [],
            type: "ノーマル", pwr: 150, eng: 80 },
        "ばくおんぱ": {
            nameEn: "Boomburst",
            aliases: [],
            type: "ノーマル", pwr: 150, eng: 70 },
        "はさむ": {
            nameEn: "VIse Grip",
            aliases: [],
            type: "ノーマル", pwr: 70, eng: 40 },
        "ひっさつまえば": {
            nameEn: "Hyper Fang",
            aliases: [],
            type: "ノーマル", pwr: 80, eng: 50 },
        "ふみつけ": {
            nameEn: "Stomp",
            aliases: [],
            type: "ノーマル", pwr: 55, eng: 40 },
        "まきつく": {
            nameEn: "Wrap",
            aliases: [],
            type: "ノーマル", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "マルチアタック(普)": {
            nameEn: "Multi-Attack (Normal)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "やつあたり": {
            nameEn: "Frustration",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 70 },
        "ロケットずつき": {
            nameEn: "Skull Bash",
            aliases: [],
            type: "ノーマル", pwr: 130, eng: 75,
            effects: [{ target: "self",     stat: "def", stage:  1}],
            chance: 1.0 },
        "わるあがき": {
            nameEn: "Struggle",
            aliases: [],
            type: "ノーマル", pwr: 35, eng: 100 },

        /* ひこう (Flying) */
        "アクロバット": {
            nameEn: "Acrobatics",
            aliases: [],
            type: "ひこう", pwr: 110, eng: 55 },
        "エアカッター": {
            nameEn: "Air Cutter",
            aliases: [],
            type: "ひこう", pwr: 60, eng: 40,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 0.125 },
        "エアロブラスト": {
            nameEn: "Aeroblast",
            aliases: [],
            type: "ひこう", pwr: 170, eng: 75,
            effects: [{ target: "self",     stat: "atk", stage: 2}],
            chance: 0.125 },
        "ガリョウテンセイ": {
            nameEn: "Dragon Ascent",
            aliases: ["がりょてん"],
            type: "ひこう", pwr: 110, eng: 45,
            effects: [{ target: "self",     stat: "def", stage: -1}],
            chance: 1.0 },
        "くちばしキャノン": {
            nameEn: "Beak Blast",
            aliases: [],
            type: "ひこう", pwr: 110, eng: 55,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "こがらしあらし": {
            nameEn: "Bleakwind Storm",
            aliases: [],
            type: "ひこう", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "ゴッドバード": {
            nameEn: "Sky Attack",
            aliases: ["ごどば"],
            type: "ひこう", pwr: 75, eng: 50 },
        "そらをとぶ": {
            nameEn: "Fly",
            aliases: ["そらとび"],
            type: "ひこう", pwr: 80, eng: 45 },
        "つばめがえし": {
            nameEn: "Aerial Ace",
            aliases: [],
            type: "ひこう", pwr: 60, eng: 45 },
        "デスウイング": {
            nameEn: "Oblivion Wing",
            aliases: [],
            type: "ひこう", pwr: 85, eng: 50,
            effects: [{ target: "self",     stat: "def", stage:  1}],
            chance: 1.0 },
        "ドリルくちばし": {
            nameEn: "Drill Peck",
            aliases: ["どりくち"],
            type: "ひこう", pwr: 70, eng: 40 },
        "ドリルくちばし+": {
            nameEn: "Drill Peck+",
            aliases: ["どりくち"],
            type: "ひこう", pwr: 60, eng: 35 },
        "フェザーダンス": {
            nameEn: "Feather Dance",
            aliases: ["ふぇざだん"],
            type: "ひこう", pwr: 35, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -2}],
            chance: 1.0 },
        "ブレイブバード": {
            nameEn: "Brave Bird",
            aliases: ["ぶれば"],
            type: "ひこう", pwr: 130, eng: 55,
            effects: [{ target: "self",     stat: "def", stage: -3}],
            chance: 1.0 },
        "ブレイブバード+": {
            nameEn: "Brave Bird+",
            aliases: ["ぶれば"],
            type: "ひこう", pwr: 70, eng: 40,
            effects: [{ target: "self",     stat: "def", stage: -3}],
            chance: 1.0 },
        "ぼうふう": {
            nameEn: "Hurricane",
            aliases: [],
            type: "ひこう", pwr: 110, eng: 60 },
        "マルチアタック(飛)": {
            nameEn: "Multi-Attack (Flying)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },

        /* ほのお (Fire) */
        "Vジェネレート": {
            nameEn: "V-create",
            aliases: ["ぶいじぇね"],
            type: "ほのお", pwr: 90, eng: 40,
            effects: [{ target: "self",     stat: "def", stage: -3}],
            chance: 1.0 },
        "アーマーキャノン": {
            nameEn: "Armor Cannon",
            aliases: [],
            type: "ほのお", pwr: 90, eng: 40,
            effects: [{ target: "self",     stat: "def", stage: -2}],
            chance: 1.0 },
        "ウェザーボール(炎)": {
            nameEn: "Weather Ball (Fire)",
            aliases: ["うぇざぼ"],
            type: "ほのお", pwr: 60, eng: 35 },
        "オーバーヒート": {
            nameEn: "Overheat",
            aliases: ["おばひ"],
            type: "ほのお", pwr: 130, eng: 55,
            effects: [{ target: "self",     stat: "atk", stage: -2}],
            chance: 1.0 },
        "かえんぐるま": {
            nameEn: "Flame Wheel",
            aliases: [],
            type: "ほのお", pwr: 80, eng: 45 },
        "かえんほうしゃ": {
            nameEn: "Flamethrower",
            aliases: [],
            type: "ほのお", pwr: 90, eng: 55 },
        "かえんボール": {
            nameEn: "Psyro Ball",
            aliases: [],
            type: "ほのお", pwr: 75, eng: 40 },
        "クロスフレイム": {
            nameEn: "Fusion Flare",
            aliases: ["くろふれ"],
            type: "ほのお", pwr: 90, eng: 45 },
        "せいなるほのお": {
            nameEn: "Sacred Fire",
            aliases: ["せいえん"],
            type: "ほのお", pwr: 130, eng: 65,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.5 },
        "だいもんじ": {
            nameEn: "Fire Blast",
            aliases: [],
            type: "ほのお", pwr: 140, eng: 80 },
        "テクノバスター(炎)": {
            nameEn: "Techno Blast (Fire)",
            aliases: ["てくば"],
            type: "ほのお", pwr: 120, eng: 55 },
        "ニトロチャージ": {
            nameEn: "Flame Charge",
            aliases: ["にとちゃ", "にちゃ"],
            type: "ほのお", pwr: 65, eng: 50,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "ねっぷう": {
            nameEn: "Heat Wave",
            aliases: [],
            type: "ほのお", pwr: 85, eng: 45 },
        "はじけるほのお": {
            nameEn: "Flame Burst",
            aliases: [],
            type: "ほのお", pwr: 70, eng: 55 },
        "ビックリヘッド": {
            nameEn: "Mind Blown",
            aliases: [],
            type: "ほのお", pwr: 90, eng: 35,
            effects: [{ target: "self",     stat: "def", stage: -4}],
            chance: 1.0 },
        "ブラストバーン": {
            nameEn: "Blast Burn",
            aliases: ["ぶらばん"],
            type: "ほのお", pwr: 110, eng: 50 },
        "フレアソング": {
            nameEn: "Torch Song",
            aliases: ["ふれそん"],
            type: "ほのお", pwr: 70, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "ブレイズキック": {
            nameEn: "Blaze Kick",
            aliases: ["ぶれき"],
            type: "ほのお", pwr: 60, eng: 35 },
        "ほのおのパンチ": {
            nameEn: "Fire Punch",
            aliases: ["ほんち", "ほのぱん"],
            type: "ほのお", pwr: 60, eng: 40 },
        "マグマストーム": {
            nameEn: "Magma Storm",
            aliases: ["まぐすと"],
            type: "ほのお", pwr: 65, eng: 40 },
        "マジカルフレイム": {
            nameEn: "Mystical Fire",
            aliases: ["まじふれ"],
            type: "ほのお", pwr: 60, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "マジカルフレイム+": {
            nameEn: "Mystical Fire+",
            aliases: ["まじふれ"],
            type: "ほのお", pwr: 50, eng: 40,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "マルチアタック(炎)": {
            nameEn: "Multi-Attack (Fire)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "むねんのつるぎ": {
            nameEn: "Bitter Blade",
            aliases: [],
            type: "ほのお", pwr: 60, eng: 40,
            effects: [{ target: "self",     stat: "def", stage: 1}],
            chance: 1.0 },

        /* みず (Water) */
        "アクアジェット": {
            nameEn: "Aqua Jet",
            aliases: ["あくじぇ"],
            type: "みず", pwr: 70, eng: 40 },
        "アクアステップ": {
            nameEn: "Aqua Step",
            aliases: ["あくすて"],
            type: "みず", pwr: 55, eng: 40,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "アクアテール": {
            nameEn: "Aqua Tail",
            aliases: ["あくて"],
            type: "みず", pwr: 55, eng: 35 },
        "アクアブレイク": {
            nameEn: "Liquidation",
            aliases: ["あくぶれ"],
            type: "みず", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.3 },
        "アクアブレイク+": {
            nameEn: "Liquidation+",
            aliases: ["あくぶれ"],
            type: "みず", pwr: 55, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.3 },
        "ウェザーボール(水)": {
            nameEn: "Weather Ball (Water)",
            aliases: ["うぇざぼ"],
            type: "みず", pwr: 60, eng: 35 },
        "うたかたのアリア": {
            nameEn: "Sparkling Aria",
            aliases: [],
            type: "みず", pwr: 80, eng: 45 },
        "オクタンほう": {
            nameEn: "Octazooka",
            aliases: [],
            type: "みず", pwr: 50, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -2}],
            chance: 0.5 },
        "クラブハンマー": {
            nameEn: "Crabhammer",
            aliases: ["くらはん"],
            type: "みず", pwr: 85, eng: 50,
            effects: [{ target: "self",     stat: "atk", stage: 2}],
            chance: 0.125 },
        "こんげんのはどう": {
            nameEn: "Origin Pulse",
            aliases: [],
            type: "みず", pwr: 130, eng: 60 },
        "シェルブレード": {
            nameEn: "Razor Shell",
            aliases: [],
            type: "みず", pwr: 35, eng: 35,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.5 },
        "しおみず": {
            nameEn: "Brine",
            aliases: [],
            type: "みず", pwr: 100, eng: 60 },
        "ダイビング": {
            nameEn: "Dive",
            aliases: [],
            type: "みず", pwr: 50, eng: 40 },
        "だくりゅう": {
            nameEn: "Muddy Water",
            aliases: [],
            type: "みず", pwr: 35, eng: 35,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.3 },
        "テクノバスター(水)": {
            nameEn: "Techno Blast (Water)",
            aliases: ["てくば"],
            type: "みず", pwr: 120, eng: 55 },
        "なみのり": {
            nameEn: "Surf",
            aliases: [],
            type: "みず", pwr: 75, eng: 45 },
        "なみのり+": {
            nameEn: "Surf+",
            aliases: [],
            type: "みず", pwr: 55, eng: 35 },
        "ねっとう": {
            nameEn: "Scald",
            aliases: [],
            type: "みず", pwr: 85, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.3 },
        "ハイドロカノン": {
            nameEn: "Hydro Cannon",
            aliases: [],
            type: "みず", pwr: 80, eng: 40 },
        "ハイドロポンプ": {
            nameEn: "Hydro Pump",
            aliases: ["はいんぷ", "はいぽん", "ぷんぽろどいは"],
            type: "みず", pwr: 130, eng: 75 },
        "バブルこうせん": {
            nameEn: "Bubble Beam",
            aliases: ["ばぶこ"],
            type: "みず", pwr: 50, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "ひやみず": {
            nameEn: "Chilling Water",
            aliases: [],
            type: "みず", pwr: 60, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "ひやみず+": {
            nameEn: "Chilling Water+",
            aliases: [],
            type: "みず", pwr: 45, eng: 40,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "マルチアタック(水)": {
            nameEn: "Multi-Attack (Water)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "みずのはどう": {
            nameEn: "Water Pulse",
            aliases: ["みずは"],
            type: "みず", pwr: 80, eng: 50 },

        /* くさ (Grass) */
        "エナジーボール": {
            nameEn: "Energy Ball",
            aliases: ["えなぼ"],
            type: "くさ", pwr: 80, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.1 },
        "くさむすび": {
            nameEn: "Grass Knot",
            aliases: [],
            type: "くさ", pwr: 90, eng: 50 },
        "くさわけ": {
            nameEn: "Trailblaze",
            aliases: [],
            type: "くさ", pwr: 65, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "グラスミキサー": {
            nameEn: "Leaf Tornado",
            aliases: ["ぐらみき"],
            type: "くさ", pwr: 45, eng: 40,
            effects: [{ target: "opponent", stat: "atk", stage: -2}],
            chance: 0.5 },
        "シードフレア": {
            nameEn: "Seed Flare",
            aliases: [],
            type: "くさ", pwr: 130, eng: 75,
            effects: [{ target: "opponent", stat: "def", stage: -2}],
            chance: 0.4 },
        "ソーラービーム": {
            nameEn: "Solar Beam",
            aliases: ["そらび"],
            type: "くさ", pwr: 150, eng: 80 },
        "タネばくだん": {
            nameEn: "Seed Bomb",
            aliases: [],
            type: "くさ", pwr: 55, eng: 40 },
        "タネばくだん+": {
            nameEn: "Seed Bomb+",
            aliases: [],
            type: "くさ", pwr: 60, eng: 40 },
        "ドラムアタック": {
            nameEn: "Drum Beating",
            aliases: ["どらあた"],
            type: "くさ", pwr: 60, eng: 35,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "トリックフラワー": {
            nameEn: "Flower Trick",
            aliases: ["とりふら"],
            type: "くさ", pwr: 30, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "はなふぶき": {
            nameEn: "Petal Blizzard",
            aliases: [],
            type: "くさ", pwr: 110, eng: 65 },
        "ハードプラント": {
            nameEn: "Frenzy Plant",
            aliases: ["はどぷら"],
            type: "くさ", pwr: 100, eng: 45 },
        "パワーウィップ": {
            nameEn: "Power Whip",
            aliases: [],
            type: "くさ", pwr: 90, eng: 50 },
        "マルチアタック(草)": {
            nameEn: "Multi-Attack (Grass)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "リーフストーム": {
            nameEn: "Leaf Storm",
            aliases: ["りふすと"],
            type: "くさ", pwr: 130, eng: 55,
            effects: [{ target: "self",     stat: "atk", stage: -2}],
            chance: 1.0 },
        "リーフブレード": {
            nameEn: "Leaf Blade",
            aliases: ["りふぶれ"],
            type: "くさ", pwr: 70, eng: 35 },

        /* でんき (Electric) */
        "10まんボルト": {
            nameEn: "Thunderbolt",
            aliases: ["まんぼる", "じゅうまん"],
            type: "でんき", pwr: 90, eng: 55 },
        "オーラぐるま(電)": {
            nameEn: "Aura Wheel (Electric)",
            aliases: [],
            type: "でんき", pwr: 100, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "かみなり": {
            nameEn: "Thunder",
            aliases: [],
            type: "でんき", pwr: 100, eng: 60 },
        "かみなりあらし": {
            nameEn: "Wildbolt Storm",
            aliases: [],
            type: "でんき", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "かみなりパンチ": {
            nameEn: "Thunder Punch",
            aliases: ["かんち", "かみぱん"],
            type: "でんき", pwr: 60, eng: 40 },
        "クロスサンダー": {
            nameEn: "Fusion Bolt",
            aliases: ["くろさん"],
            type: "でんき", pwr: 90, eng: 45 },
        "サンダープリズン": {
            nameEn: "Thunder Cage",
            aliases: ["さんぷり"],
            type: "でんき", pwr: 60, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.2 },
        "テクノバスター(電)": {
            nameEn: "Techno Blast (Grass)",
            aliases: ["てくば"],
            type: "でんき", pwr: 120, eng: 55 },
        "でんじほう": {
            nameEn: "Zap Cannon",
            aliases: [],
            type: "でんき", pwr: 150, eng: 80,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.333 },
        "でんじほう+": {
            nameEn: "Zap Cannon+",
            aliases: [],
            type: "でんき", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "パラボラチャージ": {
            nameEn: "Parabolic Charge",
            aliases: ["ぱらちゃ"],
            type: "でんき", pwr: 70, eng: 50,
            effects: [{ target: "self",     stat: "def", stage:  1}],
            chance: 1.0 },
        "ほうでん": {
            nameEn: "Discharge",
            aliases: [],
            type: "でんき", pwr: 55, eng: 40 },
        "ほうでん+": {
            nameEn: "Discharge+",
            aliases: [],
            type: "でんき", pwr: 50, eng: 35 },
        "ボルテッカー": {
            nameEn: "Volt Tackle",
            aliases: [],
            type: "でんき", pwr: 90, eng: 40,
            effects: [{ target: "self",     stat: "def", stage: -1}],
            chance: 1.0 },
        "ボルテッカー+": {
            nameEn: "Volt Tackle+",
            aliases: [],
            type: "でんき", pwr: 65, eng: 35,
            effects: [{ target: "self",     stat: "def", stage: -1}],
            chance: 1.0 },
        "マルチアタック(電)": {
            nameEn: "Multi-Attack (Electric)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "ワイルドボルト": {
            nameEn: "Wild Charge",
            aliases: ["わいぼ"],
            type: "でんき", pwr: 100, eng: 45,
            effects: [{ target: "self",     stat: "def", stage: -2}],
            chance: 1.0 },

        /* こおり (Ice) */
        "ウェザーボール(氷)": {
            nameEn: "Weather Ball (Ice)",
            aliases: ["うぇざぼ"],
            type: "こおり", pwr: 60, eng: 35 },
        "ウェザーボール+(氷)": {
            nameEn: "Weather Ball+ (Ice)",
            aliases: ["うぇざぼ"],
            type: "こおり", pwr: 50, eng: 35 },
        "オーロラビーム": {
            nameEn: "Aurora Beam",
            aliases: ["おろび"],
            type: "こおり", pwr: 80, eng: 60 },
        "コールドフレア": {
            nameEn: "Ice Burn",
            aliases: ["こるふれ"],
            type: "こおり", pwr: 120, eng: 60,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.3 },
        "こごえるかぜ": {
            nameEn: "Icy Wind",
            aliases: ["こごかぜ"],
            type: "こおり", pwr: 60, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "こごえるせかい": {
            nameEn: "Glaciate",
            aliases: ["こごせか"],
            type: "こおり", pwr: 60, eng: 40,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "つららばり": {
            nameEn: "Icicle Spear",
            aliases: [],
            type: "こおり", pwr: 70, eng: 40 },
        "テクノバスター(氷)": {
            nameEn: "Techno Blast (Ice)",
            aliases: ["てくば"],
            type: "こおり", pwr: 120, eng: 55 },
        "トリプルアクセル": {
            nameEn: "Triple Axel",
            aliases: ["とりあく"],
            type: "こおり", pwr: 60, eng: 40,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "ふぶき": {
            nameEn: "Blizzard",
            aliases: [],
            type: "こおり", pwr: 140, eng: 75 },
        "フリーズボルト": {
            nameEn: "Freeze Shock",
            aliases: ["ふりぼる"],
            type: "こおり", pwr: 120, eng: 60,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.3 },
        "マルチアタック(氷)": {
            nameEn: "Multi-Attack (Ice)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "ゆきなだれ": {
            nameEn: "Avalanche",
            aliases: [],
            type: "こおり", pwr: 90, eng: 45 },
        "れいとうパンチ": {
            nameEn: "Ice Punch",
            aliases: ["れんち", "れいぱん"],
            type: "こおり", pwr: 60, eng: 40 },
        "れいとうビーム": {
            nameEn: "Ice Beam",
            aliases: ["れいび"],
            type: "こおり", pwr: 90, eng: 55 },
        "れいとうビーム+": {
            nameEn: "Ice Beam+",
            aliases: ["れいび"],
            type: "こおり", pwr: 80, eng: 50 },

        /* かくとう (Fighting) */
        "インファイト": {
            nameEn: "Close Combat",
            aliases: [],
            type: "かくとう", pwr: 100, eng: 45,
            effects: [{ target: "self",     stat: "def", stage: -2}],
            chance: 1.0 },
        "かわらわり": {
            nameEn: "Brick Break",
            aliases: [],
            type: "かくとう", pwr: 50, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "かわらわり+": {
            nameEn: "Brick Break+",
            aliases: [],
            type: "かくとう", pwr: 40, eng: 35,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "きあいだま": {
            nameEn: "Focus Blast",
            aliases: [],
            type: "かくとう", pwr: 150, eng: 75 },
        "グロウパンチ": {
            nameEn: "Power-Up Punch",
            aliases: ["ぐろぱん", "ぐんち"],
            type: "かくとう", pwr: 20, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "クロスチョップ": {
            nameEn: "Cross Chop",
            aliases: ["くろちょ"],
            type: "かくとう", pwr: 60, eng: 35 },
        "じごくぐるま": {
            nameEn: "Submission",
            aliases: [],
            type: "かくとう", pwr: 60, eng: 50 },
        "しんぴのつるぎ": {
            nameEn: "Secret Sword",
            aliases: [],
            type: "かくとう", pwr: 70, eng: 35 },
        "せいなるつるぎ": {
            nameEn: "Sacred Sword",
            aliases: ["せいけん"],
            type: "かくとう", pwr: 60, eng: 35 },
        "とびひざげり": {
            nameEn: "High Jump Kick",
            aliases: [],
            type: "かくとう", pwr: 110, eng: 55,
            effects: [{ target: "self",     stat: "def", stage: -4}],
            chance: 0.1 },
        "ドレインパンチ": {
            nameEn: "Drain Punch",
            aliases: ["どんち", "どれぱん"],
            type: "かくとう", pwr: 40, eng: 40,
            effects: [{ target: "self",     stat: "def", stage:  1}],
            chance: 1.0 },
        "ばかぢから": {
            nameEn: "Superpower",
            aliases: ["ばかりき"],
            type: "かくとう", pwr: 85, eng: 40,
            effects: [{ target: "self",     stat: "atk", stage: -1},
                      { target: "self",     stat: "def", stage: -1}],
            chance: 1.0 },
        "ばくれつパンチ": {
            nameEn: "Dynamic Punch",
            aliases: ["ばくぱん"],
            type: "かくとう", pwr: 90, eng: 45 },
        "ばくれつパンチ+": {
            nameEn: "Dynamic Punch+",
            aliases: ["ばくぱん"],
            type: "かくとう", pwr: 130, eng: 80 },
        "はどうだん": {
            nameEn: "Aura Sphere",
            aliases: [],
            type: "かくとう", pwr: 80, eng: 40 },
        "はやてがえし": {
            nameEn: "Upper Hand",
            aliases: [],
            type: "かくとう", pwr: 70, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.3 },
        "フライングプレス": {
            nameEn: "Flying Press",
            aliases: ["ふらぷれ"],
            type: "かくとう", pwr: 90, eng: 40 },
        "マルチアタック(格)": {
            nameEn: "Multi-Attack (Fighting)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "ローキック": {
            nameEn: "Low Sweep",
            aliases: [],
            type: "かくとう", pwr: 40, eng: 40 },

        /* どく (Poison) */
        "アシッドボム": {
            nameEn: "Acid Spray",
            aliases: ["あしぼ"],
            type: "どく", pwr: 20, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -2}],
            chance: 1.0 },
        "アシッドボム+": {
            nameEn: "Acid Spray+",
            aliases: ["あしぼ"],
            type: "どく", pwr: 20, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -2}],
            chance: 1.0 },
        "クロスポイズン": {
            nameEn: "Cross Poison",
            aliases: ["くろぽ"],
            type: "どく", pwr: 50, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage: 2}],
            chance: 0.125 },
        "ダストシュート": {
            nameEn: "Gunk Shot",
            aliases: [],
            type: "どく", pwr: 130, eng: 75 },
        "どくどくのキバ": {
            nameEn: "Poison Fang",
            aliases: ["どくきば"],
            type: "どく", pwr: 50, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "ヘドロウェーブ": {
            nameEn: "Sludge Wave",
            aliases: ["へどうぇ"],
            type: "どく", pwr: 110, eng: 65 },
        "ヘドロこうげき": {
            nameEn: "Sludge",
            aliases: ["へどこ"],
            type: "どく", pwr: 70, eng: 40 },
        "ヘドロばくだん": {
            nameEn: "Sludge Bomb",
            aliases: ["へどばく"],
            type: "どく", pwr: 80, eng: 50 },
        "マルチアタック(毒)": {
            nameEn: "Multi-Attack (Poison)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },

        /* じめん (Ground) */
        "10まんばりき": {
            nameEn: "High Horsepower",
            aliases: [],
            type: "じめん", pwr: 100, eng: 55 },
        "あなをほる": {
            nameEn: "Dig",
            aliases: ["あなほり"],
            type: "じめん", pwr: 70, eng: 45 },
        "じしん": {
            nameEn: "Earhtquake",
            aliases: [],
            type: "じめん", pwr: 120, eng: 65 },
        "じならし": {
            nameEn: "Bulldoze",
            aliases: [],
            type: "じめん", pwr: 80, eng: 55,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "すなじごく": {
            nameEn: "Sand Tomb",
            aliases: [],
            type: "じめん", pwr: 55, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "だいちのちから": {
            nameEn: "Earth Power",
            aliases: ["だいちか"],
            type: "じめん", pwr: 90, eng: 50,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.1 },
        "だんがいのつるぎ": {
            nameEn: "Precipice Blades",
            aliases: [],
            type: "じめん", pwr: 130, eng: 60 },
        "ドリルライナー": {
            nameEn: "Drill Run",
            aliases: ["どりらい"],
            type: "じめん", pwr: 70, eng: 40 },
        "どろばくだん": {
            nameEn: "Mud Bomb",
            aliases: [],
            type: "じめん", pwr: 75, eng: 50 },
        "ねっさのあらし": {
            nameEn: "Sandsear Storm",
            aliases: [],
            type: "じめん", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "ねっさのだいち": {
            nameEn: "Scorching Sands",
            aliases: [],
            type: "じめん", pwr: 80, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.1 },
        "ホネこんぼう": {
            nameEn: "Bone Club",
            aliases: [],
            type: "じめん", pwr: 55, eng: 35 },
        "マルチアタック(地)": {
            nameEn: "Multi-Attack (Ground)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },

        /* エスパー (Psychic) */
        "サイケこうせん": {
            nameEn: "Psybeam",
            aliases: [],
            type: "エスパー", pwr: 70, eng: 60 },
        "サイケこうせん+": {
            nameEn: "Psybeam+",
            aliases: [],
            type: "エスパー", pwr: 60, eng: 45 },
        "サイコキネシス": {
            nameEn: "Psychic",
            aliases: ["さいきね"],
            type: "エスパー", pwr: 75, eng: 55,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.1 },
        "サイコショック": {
            nameEn: "Psushock",
            aliases: [],
            type: "エスパー", pwr: 70, eng: 40 },
        "サイコファング": {
            nameEn: "Psychic Fangs",
            aliases: ["さいふぁん"],
            type: "エスパー", pwr: 40, eng: 35,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "サイコブースト": {
            nameEn: "Psycho Boost",
            aliases: ["さいぶ"],
            type: "エスパー", pwr: 85, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage: -2}],
            chance: 1.0 },
        "サイコブレイク": {
            nameEn: "Psystrike",
            aliases: ["さいぶれ"],
            type: "エスパー", pwr: 90, eng: 50 },
        "シンクロノイズ": {
            nameEn: "Synchronoise",
            aliases: [],
            type: "エスパー", pwr: 65, eng: 35 },
        "フォトンゲイザー": {
            nameEn: "Photon Geyser",
            aliases: [],
            type: "エスパー", pwr: 135, eng: 65 },
        "マルチアタック(超)": {
            nameEn: "Multi-Attack (Psychic)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "ミストボール": {
            nameEn: "Mist Ball",
            aliases: [],
            type: "エスパー", pwr: 120, eng: 60,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.5 },
        "ミラーコート": {
            nameEn: "Mirror Coat",
            aliases: ["みらこ"],
            type: "エスパー", pwr: 75, eng: 45 },
        "みらいよち": {
            nameEn: "Future Sight",
            aliases: [],
            type: "エスパー", pwr: 110, eng: 65 },
        "みらいよち+": {
            nameEn: "Future Sight+",
            aliases: [],
            type: "エスパー", pwr: 130, eng: 80 },
        "ラスターパージ": {
            nameEn: "Luster Purge",
            aliases: [],
            type: "エスパー", pwr: 120, eng: 60,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.5 },

        /* むし (Bug) */
        "ぎんいろのかぜ": {
            nameEn: "Silver Wind",
            aliases: ["ぎんかぜ"],
            type: "むし", pwr: 75, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1},
                      { target: "self",     stat: "def", stage:  1}],
            chance: 0.1 },
        "シグナルビーム": {
            nameEn: "Signal Beam",
            aliases: ["しぐび"],
            type: "むし", pwr: 75, eng: 55,
            effects: [{ target: "opponent", stat: "atk", stage: -1},
                      { target: "opponent", stat: "def", stage: -1}],
            chance: 0.2 },
        "シザークロス": {
            nameEn: "X-Scissor",
            aliases: ["しざくろ"],
            type: "むし", pwr: 65, eng: 40 },
        "とどめばり": {
            nameEn: "Fell Stinger",
            aliases: [],
            type: "むし", pwr: 20, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "とどめばり+": {
            nameEn: "Fell Stinger+",
            aliases: [],
            type: "むし", pwr: 40, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "とびかかる": {
            nameEn: "Lunge",
            aliases: [],
            type: "むし", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "マルチアタック(虫)": {
            nameEn: "Multi-Attack (Bug)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "むしのさざめき": {
            nameEn: "Bug Buzz",
            aliases: [],
            type: "むし", pwr: 100, eng: 60,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.3 },
        "メガホーン": {
            nameEn: "Megahorn",
            aliases: [],
            type: "むし", pwr: 110, eng: 55 },

        /* いわ (Rock) */
        "いわなだれ": {
            nameEn: "Rock Slide",
            aliases: [],
            type: "いわ", pwr: 70, eng: 40 },
        "ウェザーボール(岩)": {
            nameEn: "Weather Ball (Rock)",
            aliases: ["うぇざぼ"],
            type: "いわ", pwr: 60, eng: 35 },
        "がんせきふうじ": {
            nameEn: "Rock Tomb",
            aliases: ["がんぷう"],
            type: "いわ", pwr: 75, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },
        "がんせきほう": {
            nameEn: "Rock Wrecker",
            aliases: [],
            type: "いわ", pwr: 110, eng: 50 },
        "げんしのちから": {
            nameEn: "Ancient Power",
            aliases: ["げんちか"],
            type: "いわ", pwr: 60, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1},
                      { target: "self",     stat: "def", stage:  1}],
            chance: 0.1 },
        "ストーンエッジ": {
            nameEn: "Stone Edge",
            aliases: [],
            type: "いわ", pwr: 100, eng: 55 },
        "パワージェム": {
            nameEn: "Power Gem",
            aliases: [],
            type: "いわ", pwr: 85, eng: 50 },
        "マルチアタック(岩)": {
            nameEn: "Multi-Attack (Rock)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "メテオビーム": {
            nameEn: "Meteor Beam",
            aliases: ["めてび"],
            type: "いわ", pwr: 120, eng: 60,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "ロックブラスト": {
            nameEn: "Rock Blast",
            aliases: ["ろくぶら"],
            type: "いわ", pwr: 50, eng: 40 },

        /* ゴースト (Ghost) */
        "あやしいかぜ": {
            nameEn: "Ominouos Wind",
            aliases: ["あやかぜ"],
            type: "ゴースト", pwr: 45, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1},
                      { target: "self",     stat: "def", stage:  1}],
            chance: 0.1 },
        "あやしいかぜ+": {
            nameEn: "Ominouos Wind+",
            aliases: ["あやかぜ"],
            type: "ゴースト", pwr: 50, eng: 40,
            effects: [{ target: "self",     stat: "atk", stage:  1},
                      { target: "self",     stat: "def", stage:  1}],
            chance: 0.1 },
        "かげうち": {
            nameEn: "Shadow Sneak",
            aliases: [],
            type: "ゴースト", pwr: 75, eng: 50 },
        "かげぬい": {
            nameEn: "Spirit Shackle",
            aliases: [],
            type: "ゴースト", pwr: 50, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.33 },
        "シャドーダイブ": {
            nameEn: "Shadow Force",
            aliases: [],
            type: "ゴースト", pwr: 120, eng: 65 },
        "シャドーパンチ": {
            nameEn: "Shadow Punch",
            aliases: ["しゃんち", "しゃどぱん"],
            type: "ゴースト", pwr: 55, eng: 35 },
        "シャドーボール": {
            nameEn: "Shadow Ball",
            aliases: ["しゃどぼ"],
            type: "ゴースト", pwr: 90, eng: 50 },
        "シャドーボーン": {
            nameEn: "Shadow Bone",
            aliases: ["しゃぼん"],
            type: "ゴースト", pwr: 80, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.2 },
        "シャドーレイ": {
            nameEn: "Moongeist Beam",
            aliases: [],
            type: "ゴースト", pwr: 135, eng: 65 },
        "ナイトヘッド": {
            nameEn: "Night Shade",
            aliases: [],
            type: "ゴースト", pwr: 70, eng: 45 },
        "ナイトヘッド+": {
            nameEn: "Night Shade+",
            aliases: [],
            type: "ゴースト", pwr: 55, eng: 45 },
        "ふんどのこぶし": {
            nameEn: "Rage Fist",
            aliases: ["ふんこぶ", "ふんどし"],
            type: "ゴースト", pwr: 55, eng: 40,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "ポルターガイスト": {
            nameEn: "Poltergeist",
            aliases: ["ぽるがい"],
            type: "ゴースト", pwr: 150, eng: 75 },
        "マルチアタック(霊)": {
            nameEn: "Multi-Attack (Ghost)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },

        /* ドラゴン (Dragon) */
        "あくうせつだん": {
            nameEn: "Spacial Rend",
            aliases: ["あくせつ"],
            type: "ドラゴン", pwr: 95, eng: 55 },
        "きょけんとつげき": {
            nameEn: "Glaive Rush",
            aliases: [],
            type: "ドラゴン", pwr: 90, eng: 40,
            effects: [{ target: "self",     stat: "def", stage: -1}],
            chance: 1.0 },
        "げきりん": {
            nameEn: "Outrage",
            aliases: [],
            type: "ドラゴン", pwr: 110, eng: 60 },
        "げきりん+": {
            nameEn: "Outrage+",
            aliases: [],
            type: "ドラゴン", pwr: 80, eng: 50 },
        "スケイルノイズ": {
            nameEn: "Clanging Scales",
            aliases: ["すけの"],
            type: "ドラゴン", pwr: 120, eng: 45,
            effects: [{ target: "self",     stat: "def", stage: -1}],
            chance: 1.0 },
        "ダイマックスほう": {
            nameEn: "Dynamax Cannon",
            aliases: [],
            type: "ドラゴン", pwr: 80, eng: 45 },
        "たつまき": {
            nameEn: "Twister",
            aliases: [],
            type: "ドラゴン", pwr: 70, eng: 40 },
        "ときのほうこう": {
            nameEn: "Roar of Time",
            aliases: [],
            type: "ドラゴン", pwr: 150, eng: 65 },
        "ドラゴンエナジー": {
            nameEn: "Dragon Energy",
            aliases: ["どらえな"],
            type: "ドラゴン", pwr: 90, eng: 45 },
        "ドラゴンクロー": {
            nameEn: "Dragon Claw",
            aliases: ["どらくろ"],
            type: "ドラゴン", pwr: 80, eng: 50 },
        "マルチアタック(竜)": {
            nameEn: "Multi-Attack (Dragon)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "りゅうせいぐん": {
            nameEn: "Draco Meteor",
            aliases: [],
            type: "ドラゴン", pwr: 150, eng: 65,
            effects: [{ target: "self",     stat: "atk", stage: -2}],
            chance: 1.0 },
        "りゅうのはどう": {
            nameEn: "Dragon Pulse",
            aliases: ["りゅうは"],
            type: "ドラゴン", pwr: 90, eng: 55 },
        "ワイドブレイカー": {
            nameEn: "Breaking Swipe",
            aliases: ["わいぶれ"],
            type: "ドラゴン", pwr: 50, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 1.0 },

        /* あく (Dark) */
        "DDラリアット": {
            nameEn: "Darkest Lariat",
            aliases: [],
            type: "あく", pwr: 120, eng: 60 },
        "あくのはどう": {
            nameEn: "Dark Pulse",
            aliases: ["あくは"],
            type: "あく", pwr: 80, eng: 45 },
        "あくのはどう+": {
            nameEn: "Dark Pulse+",
            aliases: ["あくは"],
            type: "あく", pwr: 60, eng: 40 },
        "イカサマ": {
            nameEn: "Foul Play",
            aliases: [],
            type: "あく", pwr: 65, eng: 40 },
        "オーラぐるま(悪)": {
            nameEn: "Aura Wheel (Dark)",
            aliases: [],
            type: "あく", pwr: 100, eng: 45,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 1.0 },
        "かみくだく": {
            nameEn: "Crunch",
            aliases: [],
            type: "あく", pwr: 70, eng: 45,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 0.2 },
        "しっぺがえし": {
            nameEn: "Payback",
            aliases: [],
            type: "あく", pwr: 110, eng: 60 },
        "つじぎり": {
            nameEn: "Night Slash",
            aliases: [],
            type: "あく", pwr: 50, eng: 35,
            effects: [{ target: "self",     stat: "atk", stage:  1}],
            chance: 0.125 },
        "ドゲザン": {
            nameEn: "Kowtow Cleave",
            aliases: [],
            type: "あく", pwr: 75, eng: 40 },
        "ブロッキング": {
            nameEn: "Obstruct",
            aliases: [],
            type: "あく", pwr: 15, eng: 40,
            effects: [{ target: "opponent", stat: "def", stage: -1}, 
                      { target: "self",     stat: "def", stage:  1}],
            chance: 1.0 },
        "ぶんまわす": {
            nameEn: "Brutal Swing",
            aliases: [],
            type: "あく", pwr: 60, eng: 35 },
        "マルチアタック(悪)": {
            nameEn: "Multi-Attack (Dark)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },

        /* はがね (Steel) */
        "アイアンヘッド": {
            nameEn: "Iron Head",
            aliases: ["あいへ", "どっへんあいあ"],
            type: "はがね", pwr: 85, eng: 50 },
        "きょじゅうざん": {
            nameEn: "Behemoth Blade",
            aliases: [],
            type: "はがね", pwr: 100, eng: 55 },
        "きょじゅうだん": {
            nameEn: "Behemoth Bash",
            aliases: [],
            type: "はがね", pwr: 80, eng: 45 },
        "コメットパンチ": {
            nameEn: "Meteor Mash",
            aliases: ["こめぱん"],
            type: "はがね", pwr: 100, eng: 45 },
        "ジャイロボール": {
            nameEn: "Gyro Ball",
            aliases: [],
            type: "はがね", pwr: 80, eng: 50 },
        "ダブルパンツァー": {
            nameEn: "Double Iron Bash",
            aliases: ["だぶぱん"],
            type: "はがね", pwr: 70, eng: 35 },
        "デカハンマー": {
            nameEn: "Gigaton Hammer",
            aliases: [],
            type: "はがね", pwr: 130, eng: 60 },
        "はめつのねがい": {
            nameEn: "Doom Desire",
            aliases: [],
            type: "はがね", pwr: 75, eng: 40 },
        "ヘビーボンバー": {
            nameEn: "Heavy Slam",
            aliases: ["へびぼん"],
            type: "はがね", pwr: 70, eng: 50 },
        "マグネットボム": {
            nameEn: "Magnet Bomb",
            aliases: ["まぐぼ"],
            type: "はがね", pwr: 70, eng: 40 },
        "マルチアタック(鋼)": {
            nameEn: "Multi-Attack (Steel)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "ミラーショット": {
            nameEn: "Mirror Shot",
            aliases: ["みらしょ"],
            type: "はがね", pwr: 35, eng: 35,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.3 },
        "メテオドライブ": {
            nameEn: "Sunsteel Strike",
            aliases: ["めてどら"],
            type: "はがね", pwr: 135, eng: 65 },
        "ラスターカノン": {
            nameEn: "Flash Cannon",
            aliases: ["らすか"],
            type: "はがね", pwr: 110, eng: 65 },

        /* フェアリー (Fairy) */
        "しぜんのいかり": {
            nameEn: "Nature's Madness",
            aliases: [],
            type: "フェアリー", pwr: 80, eng: 50,
            effects: [{ target: "opponent", stat: "def", stage: -1}],
            chance: 1.0 },
        "じゃれつく": {
            nameEn: "Play Rough",
            aliases: [],
            type: "フェアリー", pwr: 90, eng: 60 },
        "チャームボイス": {
            nameEn: "Disarming Voice",
            aliases: ["ちゃーぼ", "ちゃむぼ", "ちゃぼ"],
            type: "フェアリー", pwr: 70, eng: 45 },
        "ドレインキッス": {
            nameEn: "Draining Kiss",
            aliases: ["どれき"],
            type: "フェアリー", pwr: 80, eng: 55,
            effects: [{ target: "self",     stat: "def", stage:  1}],
            chance: 1.0  },
        "マジカルシャイン": {
            nameEn: "Dazzling Gleam",
            aliases: ["まじしゃ"],
            type: "フェアリー", pwr: 90, eng: 55 },
        "マルチアタック(妖)": {
            nameEn: "Multi-Attack (Fairy)",
            aliases: [],
            type: "ノーマル", pwr: 10, eng: 100 },
        "ムーンフォース": {
            nameEn: "Moonblast",
            aliases: ["むんふぉ"],
            type: "フェアリー", pwr: 90, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.1 },
        "ムーンフォース+": {
            nameEn: "Moonblast+",
            aliases: ["むんふぉ"],
            type: "フェアリー", pwr: 80, eng: 50,
            effects: [{ target: "opponent", stat: "atk", stage: -1}],
            chance: 0.1 }
    }
};