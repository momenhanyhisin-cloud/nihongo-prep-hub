import type { IGrammar } from './types';

export const GRAMMAR: IGrammar[] = [
  // ─────────── N5 ───────────
  {
    id: 'g5-1', level: 'N5', pattern: '〜は 〜です', connection: '名词1＋は＋名词2＋です',
    cn: '判断句肯定形式："……是……"。',
    note: '「は」作助词时读 wa，不读 ha。',
    examples: [
      { jp: 'わたしは 学生です。', kana: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', cn: '我是学生。' },
      { jp: '田中さんは 先生です。', kana: 'たなかさんは せんせいです。', romaji: 'Tanaka san wa sensei desu.', cn: '田中先生是老师。' },
    ],
  },
  {
    id: 'g5-2', level: 'N5', pattern: '〜では ありません', connection: '名词＋では ありません',
    cn: '判断句否定形式："……不是……"。口语中常说「じゃありません」。',
    examples: [
      { jp: 'わたしは 日本人では ありません。', kana: 'わたしは にほんじんでは ありません。', romaji: 'Watashi wa Nihonjin de wa arimasen.', cn: '我不是日本人。' },
      { jp: 'ここは 図書館では ありません。', kana: 'ここは としょかんでは ありません。', romaji: 'Koko wa toshokan de wa arimasen.', cn: '这里不是图书馆。' },
    ],
  },
  {
    id: 'g5-3', level: 'N5', pattern: '〜か', connection: '句尾＋か',
    cn: '疑问句标记，相当于中文"……吗"。日语疑问句语调一般不上扬。',
    examples: [
      { jp: 'これは 本ですか。', kana: 'これは ほんですか。', romaji: 'Kore wa hon desu ka.', cn: '这是书吗？' },
      { jp: '田中さんは 学生ですか。', kana: 'たなかさんは がくせいですか。', romaji: 'Tanaka san wa gakusei desu ka.', cn: '田中是学生吗？' },
    ],
  },
  {
    id: 'g5-4', level: 'N5', pattern: '〜の〜', connection: '名词1＋の＋名词2',
    cn: '表示所属、属性："……的……"。',
    examples: [
      { jp: 'これは わたしの かばんです。', kana: 'これは わたしの かばんです。', romaji: 'Kore wa watashi no kaban desu.', cn: '这是我的包。' },
      { jp: 'これは 日本語の 本です。', kana: 'これは にほんごの ほんです。', romaji: 'Kore wa Nihongo no hon desu.', cn: '这是日语书。' },
    ],
  },
  {
    id: 'g5-5', level: 'N5', pattern: '〜も', connection: '名词＋も',
    cn: '"……也……"，提示同类事物。',
    examples: [
      { jp: 'わたしも 学生です。', kana: 'わたしも がくせいです。', romaji: 'Watashi mo gakusei desu.', cn: '我也是学生。' },
      { jp: '李さんも 中国人です。', kana: 'りさんも ちゅうごくじんです。', romaji: 'Ri san mo Chūgokujin desu.', cn: '小李也是中国人。' },
    ],
  },
  {
    id: 'g5-6', level: 'N5', pattern: '〜を 动词', connection: '名词＋を＋他动词',
    cn: '「を」标记动作的宾语（对象）。',
    note: '「を」作助词时读 o，不读 wo。',
    examples: [
      { jp: 'わたしは パンを 食べます。', kana: 'わたしは パンを たべます。', romaji: 'Watashi wa pan o tabemasu.', cn: '我吃面包。' },
      { jp: '毎朝 コーヒーを 飲みます。', kana: 'まいあさ コーヒーを のみます。', romaji: 'Maiasa kōhī o nomimasu.', cn: '每天早上喝咖啡。' },
    ],
  },
  {
    id: 'g5-7', level: 'N5', pattern: '〜に あります／います', connection: '场所＋に＋物/人＋が＋あります/います',
    cn: '存在句："（某处）有……"。无生命用あります，有生命用います。',
    examples: [
      { jp: '机の 上に 本が あります。', kana: 'つくえの うえに ほんが あります。', romaji: 'Tsukue no ue ni hon ga arimasu.', cn: '桌子上有书。' },
      { jp: '教室に 学生が います。', kana: 'きょうしつに がくせいが います。', romaji: 'Kyōshitsu ni gakusei ga imasu.', cn: '教室里有学生。' },
    ],
  },
  {
    id: 'g5-8', level: 'N5', pattern: '〜から 〜まで', connection: '时间/地点＋から…まで',
    cn: '"从……到……"，表示时间或空间的起点与终点。',
    examples: [
      { jp: '授業は 9時から 12時までです。', kana: 'じゅぎょうは くじから じゅうにじまでです。', romaji: 'Jugyō wa ku-ji kara jūni-ji made desu.', cn: '课从9点上到12点。' },
      { jp: '東京から 大阪まで 新幹線で 行きます。', kana: 'とうきょうから おおさかまで しんかんせんで いきます。', romaji: 'Tōkyō kara Ōsaka made Shinkansen de ikimasu.', cn: '从东京到大阪坐新干线去。' },
    ],
  },

  // ─────────── N4 ───────────
  {
    id: 'g4-1', level: 'N4', pattern: '〜たことが あります', connection: '动词た形＋ことが あります',
    cn: '表示经历："曾经……过"。否定用「〜たことがありません」。',
    examples: [
      { jp: '富士山に 登ったことが あります。', kana: 'ふじさんに のぼったことが あります。', romaji: 'Fujisan ni nobotta koto ga arimasu.', cn: '我爬过富士山。' },
      { jp: '納豆を 食べたことが ありません。', kana: 'なっとうを たべたことが ありません。', romaji: 'Nattō o tabeta koto ga arimasen.', cn: '我没吃过纳豆。' },
    ],
  },
  {
    id: 'g4-2', level: 'N4', pattern: '〜ても いいです', connection: '动词て形＋も いいです',
    cn: '表示许可："可以……"。疑问句用来请求许可。',
    examples: [
      { jp: 'ここで 写真を 撮っても いいですか。', kana: 'ここで しゃしんを とっても いいですか。', romaji: 'Koko de shashin o totte mo ii desu ka.', cn: '可以在这里拍照吗？' },
      { jp: 'この 本を 借りても いいです。', kana: 'この ほんを かりても いいです。', romaji: 'Kono hon o karite mo ii desu.', cn: '可以借这本书。' },
    ],
  },
  {
    id: 'g4-3', level: 'N4', pattern: '〜ては いけません', connection: '动词て形＋は いけません',
    cn: '表示禁止："不可以……"。口语常说「〜ちゃだめ」。',
    examples: [
      { jp: 'ここに 車を 止めては いけません。', kana: 'ここに くるまを とめては いけません。', romaji: 'Koko ni kuruma o tomete wa ikemasen.', cn: '这里不可以停车。' },
      { jp: '図書館で 大声で 話しては いけません。', kana: 'としょかんで おおごえで はなしては いけません。', romaji: 'Toshokan de ōgoe de hanashite wa ikemasen.', cn: '图书馆里不可以大声说话。' },
    ],
  },
  {
    id: 'g4-4', level: 'N4', pattern: '〜なければ なりません', connection: '动词ない形去ない＋なければ なりません',
    cn: '表示义务："必须……"。口语可缩约成「〜なきゃ」。',
    examples: [
      { jp: '明日 早く 起きなければ なりません。', kana: 'あした はやく おきなければ なりません。', romaji: 'Ashita hayaku okinakereba narimasen.', cn: '明天必须早起。' },
      { jp: '薬を 飲まなければ なりません。', kana: 'くすりを のまなければ なりません。', romaji: 'Kusuri o nomanakereba narimasen.', cn: '必须吃药。' },
    ],
  },
  {
    id: 'g4-5', level: 'N4', pattern: '〜つもりです', connection: '动词辞书形＋つもりです',
    cn: '表示打算、计划："打算……"。否定打算用「〜ないつもりです」。',
    examples: [
      { jp: '夏休みに 日本へ 行くつもりです。', kana: 'なつやすみに にほんへ いくつもりです。', romaji: 'Natsuyasumi ni Nihon e iku tsumori desu.', cn: '暑假打算去日本。' },
      { jp: '大学で 日本語を 勉強するつもりです。', kana: 'だいがくで にほんごを べんきょうするつもりです。', romaji: 'Daigaku de Nihongo o benkyō suru tsumori desu.', cn: '打算在大学学习日语。' },
    ],
  },
  {
    id: 'g4-6', level: 'N4', pattern: '〜ように なりました', connection: '可能形/非意志动词＋ように なりました',
    cn: '表示能力或状态的变化："变得……了"。',
    examples: [
      { jp: '日本語が 話せるように なりました。', kana: 'にほんごが はなせるように なりました。', romaji: 'Nihongo ga hanaseru yō ni narimashita.', cn: '变得会说日语了。' },
      { jp: '納豆が 食べられるように なりました。', kana: 'なっとうが たべられるように なりました。', romaji: 'Nattō ga taberareru yō ni narimashita.', cn: '变得能吃纳豆了。' },
    ],
  },

  // ─────────── N3 ───────────
  {
    id: 'g3-1', level: 'N3', pattern: '〜ために（原因）', connection: '动词た形/名词＋の＋ために',
    cn: '表示客观原因："因为……"。后项多为消极的既成事实。',
    examples: [
      { jp: '電車が 遅れたために、会議に 間に合わなかった。', kana: 'でんしゃが おくれたために、かいぎに まにあわなかった。', romaji: 'Densha ga okureta tame ni, kaigi ni maniawanakatta.', cn: '因为电车晚点，没赶上会议。' },
    ],
  },
  {
    id: 'g3-2', level: 'N3', pattern: '〜ために（目的）', connection: '意志动词辞书形/名词＋の＋ために',
    cn: '表示目的："为了……"。与「ように」的区别是高频考点。',
    examples: [
      { jp: '日本語を 勉強するために、毎日 ニュースを 聞いている。', kana: 'にほんごを べんきょうするために、まいにち ニュースを きいている。', romaji: 'Nihongo o benkyō suru tame ni, mainichi nyūsu o kiite iru.', cn: '为了学日语，每天听新闻。' },
    ],
  },
  {
    id: 'g3-3', level: 'N3', pattern: '〜たばかり', connection: '动词た形＋ばかり',
    cn: '"刚……"，说话人主观感觉时间不长（实际可能已过很久）。',
    examples: [
      { jp: '日本に 来たばかりです。', kana: 'にほんに きたばかりです。', romaji: 'Nihon ni kita bakari desu.', cn: '我刚来日本。' },
    ],
  },
  {
    id: 'g3-4', level: 'N3', pattern: '〜によると 〜そうだ', connection: '名词＋によると…简体句＋そうだ',
    cn: '"根据……听说……"，转述传闻并标明来源。',
    examples: [
      { jp: '天気予報によると、明日は 雪だそうです。', kana: 'てんきよほうによると、あしたは ゆきだそうです。', romaji: 'Tenki yohō ni yoru to, ashita wa yuki da sō desu.', cn: '据天气预报说，明天下雪。' },
    ],
  },
  {
    id: 'g3-5', level: 'N3', pattern: '〜はずです', connection: '简体句/名词＋の＋はずです',
    cn: '"理应……"，基于根据做出的推断。',
    examples: [
      { jp: '田中さんは 今頃 家に いるはずです。', kana: 'たなかさんは いまごろ いえに いるはずです。', romaji: 'Tanaka san wa imagoro ie ni iru hazu desu.', cn: '田中现在应该在家。' },
    ],
  },
  {
    id: 'g3-6', level: 'N3', pattern: '〜ところです', connection: '辞书形/ている/た形＋ところです',
    cn: '分别表示"正要做／正在做／刚刚做完"。',
    examples: [
      { jp: '今から 出かける ところです。', kana: 'いまから でかける ところです。', romaji: 'Ima kara dekakeru tokoro desu.', cn: '现在正要出门。' },
    ],
  },

  // ─────────── N2 ───────────
  {
    id: 'g2-1', level: 'N2', pattern: '〜次第', connection: '动词ます形词干＋次第',
    cn: '"一……就……"，前项完成后立即做后项，后项多为意志表达。',
    examples: [
      { jp: '準備が でき次第、出発します。', kana: 'じゅんびが できしだい、しゅっぱつします。', romaji: 'Junbi ga deki shidai, shuppatsu shimasu.', cn: '准备一做好就出发。' },
    ],
  },
  {
    id: 'g2-2', level: 'N2', pattern: '〜ないことには 〜ない', connection: '动词ない形＋ことには…否定',
    cn: '"不……就（不）……"，前项是后项的必要条件。',
    examples: [
      { jp: '実際に やってみないことには、わからない。', kana: 'じっさいに やってみないことには、わからない。', romaji: 'Jissai ni yatte minai koto ni wa, wakaranai.', cn: '不实际做一做就不知道。' },
    ],
  },
  {
    id: 'g2-3', level: 'N2', pattern: '〜に限らず', connection: '名词＋に限らず',
    cn: '"不仅限于……"，把范围扩大到后项。',
    examples: [
      { jp: 'この 店は 週末に 限らず 平日も こんでいる。', kana: 'この みせは しゅうまつに かぎらず へいじつも こんでいる。', romaji: 'Kono mise wa shūmatsu ni kagirazu heijitsu mo konde iru.', cn: '这家店不仅周末，平日也拥挤。' },
    ],
  },
  {
    id: 'g2-4', level: 'N2', pattern: '〜にもかかわらず', connection: '简体句/名词＋にもかかわらず',
    cn: '"尽管……却……"，逆接，带意外感。注意与「にかかわらず（不论）」区分。',
    examples: [
      { jp: '雨が 降っているにもかかわらず、試合は 行われた。', kana: 'あめが ふっているにもかかわらず、しあいは おこなわれた。', romaji: 'Ame ga futte iru ni mo kakawarazu, shiai wa okonawareta.', cn: '尽管下着雨，比赛还是举行了。' },
    ],
  },
  {
    id: 'g2-5', level: 'N2', pattern: '〜をもとに', connection: '名词＋をもとに',
    cn: '"以……为基础／依据"。',
    examples: [
      { jp: '先生の 助言を もとに、テーマを 決めた。', kana: 'せんせいの じょげんを もとに、テーマを きめた。', romaji: 'Sensei no jogen o moto ni, tēma o kimeta.', cn: '以老师的建议为依据确定了主题。' },
    ],
  },
  {
    id: 'g2-6', level: 'N2', pattern: '〜わけには いかない', connection: '动词辞书形＋わけには いかない',
    cn: '"（情理上）不能……"，受社会常识或立场约束而无法做。',
    examples: [
      { jp: '約束したからには、やめるわけには いかない。', kana: 'やくそくしたからには、やめるわけには いかない。', romaji: 'Yakusoku shita kara ni wa, yameru wake ni wa ikanai.', cn: '既然约定了，就不能放弃。' },
    ],
  },

  // ─────────── N1 ───────────
  {
    id: 'g1-1', level: 'N1', pattern: '〜からといって', connection: '简体句＋からといって…否定',
    cn: '"虽说……但未必……"，后项必须是否定或部分否定。',
    examples: [
      { jp: '一度 失敗したからといって、あきらめるわけではない。', kana: 'いちど しっぱいしたからといって、あきらめるわけではない。', romaji: 'Ichido shippai shita kara to itte, akirameru wake de wa nai.', cn: '虽说失败了一次，但并不意味着放弃。' },
    ],
  },
  {
    id: 'g1-2', level: 'N1', pattern: '〜のあまり', connection: '感情名词＋のあまり',
    cn: '"因过于……而……"，情绪过度导致某种行为。',
    examples: [
      { jp: 'うれしさのあまり、泣き出した。', kana: 'うれしさのあまり、なきだした。', romaji: 'Ureshisa no amari, nakidashita.', cn: '高兴得哭了出来。' },
    ],
  },
  {
    id: 'g1-3', level: 'N1', pattern: '〜のみならず', connection: '名词/简体句＋のみならず',
    cn: '"不仅……"，书面语，相当于「だけでなく」。',
    examples: [
      { jp: 'この ルールは 学生のみならず、教員にも 当てはまる。', kana: 'この ルールは がくせいのみならず、きょういんにも あてはまる。', romaji: 'Kono rūru wa gakusei nomi narazu, kyōin ni mo atehamaru.', cn: '这条规定不仅学生，教师也适用。' },
    ],
  },
  {
    id: 'g1-4', level: 'N1', pattern: '〜うえは', connection: '动词た形＋うえは',
    cn: '"既然……就（必须／不能）……"，后项表决心或义务。',
    examples: [
      { jp: '契約書に 署名したうえは、撤回は できない。', kana: 'けいやくしょに しょめいしたうえは、てっかいは できない。', romaji: 'Keiyakusho ni shomei shita ue wa, tekkai wa dekinai.', cn: '既然签了合同，就不能撤回。' },
    ],
  },
  {
    id: 'g1-5', level: 'N1', pattern: '〜はともかく', connection: '名词＋はともかく',
    cn: '"……暂且不论"，先搁置前项，优先处理后项。',
    examples: [
      { jp: '結果はともかく、まず 行動することが 大切だ。', kana: 'けっかはともかく、まず こうどうすることが たいせつだ。', romaji: 'Kekka wa tomokaku, mazu kōdō suru koto ga taisetsu da.', cn: '结果暂且不论，先行动才重要。' },
    ],
  },
  {
    id: 'g1-6', level: 'N1', pattern: '〜が早いか', connection: '动词辞书形/た形＋が早いか',
    cn: '"刚一……就……"，前后几乎同时发生，后项多为意外动作。',
    examples: [
      { jp: 'ベルが 鳴るが早いか、学生たちは 教室を 飛び出した。', kana: 'ベルが なるがはやいか、がくせいたちは きょうしつを とびだした。', romaji: 'Beru ga naru ga hayai ka, gakusei-tachi wa kyōshitsu o tobidashita.', cn: '铃声一响，学生们就冲出了教室。' },
    ],
  },
];