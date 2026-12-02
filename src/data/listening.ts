import type { IListening } from './types';

/** 听力场景（原创脚本，浏览器日语 TTS 朗读，非真人录音） */
export const LISTENING: IListening[] = [
  {
    id: 'l-n5-1', level: 'N5', title: 'コンビニで', kana: 'コンビニで', romaji: 'Konbini de',
    cnTitle: '在便利店', scene: '便利店店员与顾客的简短对话。先听，再回答问题。',
    lines: [
      { who: '店員', jp: 'いらっしゃいませ。', kana: 'いらっしゃいませ。', romaji: 'Irasshaimase.', cn: '欢迎光临。' },
      { who: '客', jp: 'この パンは いくらですか。', kana: 'この パンは いくらですか。', romaji: 'Kono pan wa ikura desu ka.', cn: '这个面包多少钱？' },
      { who: '店員', jp: '150円です。', kana: 'ひゃくごじゅうえんです。', romaji: 'Hyaku-gojū-en desu.', cn: '150日元。' },
      { who: '客', jp: 'では、これを ください。', kana: 'では、これを ください。', romaji: 'Dewa, kore o kudasai.', cn: '那么，请给我这个。' },
      { who: '店員', jp: 'はい、150円 お願いします。', kana: 'はい、ひゃくごじゅうえん おねがいします。', romaji: 'Hai, hyaku-gojū-en onegai shimasu.', cn: '好的，收您150日元。' },
    ],
    questions: [
      { q: '面包多少钱？', options: ['100円', '150円', '250円', '500円'], optRomaji: ['hyaku-en', 'hyaku-gojū-en', 'nihyaku-gojū-en', 'gohyaku-en'], answer: 1, explain: '店员两次说到「150円（ひゃくごじゅうえん）」。' },
      { q: '顾客最后买了什么？', options: ['咖啡', '饭团', '面包', '什么都没买'], answer: 2, explain: '顾客问「このパンはいくらですか」后说「これをください」，买的是面包。' },
    ],
  },
  {
    id: 'l-n5-2', level: 'N5', title: '明日の 授業', kana: 'あしたの じゅぎょう', romaji: 'Ashita no jugyō',
    cnTitle: '明天的课', scene: '两名学生确认明天上课的时间和教室。',
    lines: [
      { who: 'A', jp: '明日の 授業は 何時からですか。', kana: 'あしたの じゅぎょうは なんじからですか。', romaji: 'Ashita no jugyō wa nan-ji kara desu ka.', cn: '明天的课几点开始？' },
      { who: 'B', jp: '9時からです。', kana: 'くじからです。', romaji: 'Ku-ji kara desu.', cn: '9点开始。' },
      { who: 'B', jp: 'でも、明日は 教室が かわりますよ。', kana: 'でも、あしたは きょうしつが かわりますよ。', romaji: 'Demo, ashita wa kyōshitsu ga kawarimasu yo.', cn: '不过，明天教室换了哦。' },
      { who: 'A', jp: 'えっ、どこですか。', kana: 'えっ、どこですか。', romaji: 'E, doko desu ka.', cn: '诶，在哪里？' },
      { who: 'B', jp: '2階の 201です。', kana: 'にかいの にまるいちです。', romaji: 'Ni-kai no ni-maru-ichi desu.', cn: '二楼的201。' },
      { who: 'A', jp: 'わかりました。ありがとう。', kana: 'わかりました。ありがとう。', romaji: 'Wakarimashita. Arigatō.', cn: '知道了，谢谢。' },
    ],
    questions: [
      { q: '明天的课几点开始？', options: ['8点', '9点', '10点', '12点'], answer: 1, explain: '「9時（くじ）からです」。' },
      { q: '明天在哪里上课？', options: ['平时的教室', '一楼102', '二楼201', '图书馆'], answer: 2, explain: '「教室がかわります」「2階の201です」——换到二楼201。' },
    ],
  },
  {
    id: 'l-n4-1', level: 'N4', title: '山へ 行こう', kana: 'やまへ いこう', romaji: 'Yama e ikō',
    cnTitle: '去爬山吧', scene: '朋友商量明天爬山的天气和集合时间。',
    lines: [
      { who: 'A', jp: 'あした 山に 行きたいんですが、天気が 心配です。', kana: 'あした やまに いきたいんですが、てんきが しんぱいです。', romaji: 'Ashita yama ni ikitai n desu ga, tenki ga shinpai desu.', cn: '明天想去爬山，但有点担心天气。' },
      { who: 'B', jp: '天気予報では、あしたは 晴れるそうですよ。', kana: 'てんきよほうでは、あしたは はれるそうですよ。', romaji: 'Tenki yohō de wa, ashita wa hareru sō desu yo.', cn: '天气预报说明天会放晴哦。' },
      { who: 'A', jp: 'じゃあ、行きましょう。', kana: 'じゃあ、いきましょう。', romaji: 'Jā, ikimashō.', cn: '那我们去吧。' },
      { who: 'B', jp: '7時に 駅で 会いましょう。', kana: 'しちじに えきで あいましょう。', romaji: 'Shichi-ji ni eki de aimashō.', cn: '7点在车站见吧。' },
      { who: 'A', jp: 'はい、わかりました。', kana: 'はい、わかりました。', romaji: 'Hai, wakarimashita.', cn: '好的，知道了。' },
    ],
    questions: [
      { q: '明天的天气怎么样？', options: ['下雨', '下雪', '放晴', '阴天'], answer: 2, explain: '「あしたは晴れるそうです」——听说会放晴（〜そうだ 传闻）。' },
      { q: '两人约好几点、在哪里见面？', options: ['7点·学校', '7点·车站', '8点·车站', '9点·山脚'], answer: 1, explain: '「7時に駅で会いましょう」。助词「に」表时间点，「で」表动作场所。' },
    ],
  },
  {
    id: 'l-n4-2', level: 'N4', title: 'レストランの 予約', kana: 'レストランの よやく', romaji: 'Resutoran no yoyaku',
    cnTitle: '餐厅订位', scene: '打电话给餐厅订明晚的位子。',
    lines: [
      { who: '客', jp: 'もしもし、あしたの 夜、4人で 予約したいんですが。', kana: 'もしもし、あしたの よる、よにんで よやくしたいんですが。', romaji: 'Moshimoshi, ashita no yoru, yo-nin de yoyaku shitai n desu ga.', cn: '喂，我想订明晚四个人的位子。' },
      { who: '店', jp: 'はい、何時ごろですか。', kana: 'はい、なんじごろですか。', romaji: 'Hai, nan-ji goro desu ka.', cn: '好的，大概几点？' },
      { who: '客', jp: '7時は どうですか。', kana: 'しちじは どうですか。', romaji: 'Shichi-ji wa dō desu ka.', cn: '7点可以吗？' },
      { who: '店', jp: 'すみません、7時は 満席です。8時なら 大丈夫です。', kana: 'すみません、しちじは まんせきです。はちじなら だいじょうぶです。', romaji: 'Sumimasen, shichi-ji wa manseki desu. Hachi-ji nara daijōbu desu.', cn: '抱歉，7点满了。8点的话可以。' },
      { who: '客', jp: 'では、8時に お願いします。', kana: 'では、はちじに おねがいします。', romaji: 'Dewa, hachi-ji ni onegai shimasu.', cn: '那就8点，拜托了。' },
    ],
    questions: [
      { q: '客人想订几个人的位子？', options: ['2人', '3人', '4人', '7人'], answer: 2, explain: '「4人（よにん）で予約したい」。注意「4人」读よにん，是特殊读法。' },
      { q: '最后订到了几点？', options: ['7点', '8点', '9点', '没订到'], answer: 1, explain: '7点満席（まんせき＝满座），改成了8点。' },
    ],
  },
  {
    id: 'l-n3-1', level: 'N3', title: '会議の 資料', kana: 'かいぎの しりょう', romaji: 'Kaigi no shiryō',
    cnTitle: '会议资料', scene: '办公室里，同事询问会议资料的准备进度。',
    lines: [
      { who: '上司', jp: '田中さん、会議の 資料、もう できましたか。', kana: 'たなかさん、かいぎの しりょう、もう できましたか。', romaji: 'Tanaka san, kaigi no shiryō, mō dekimashita ka.', cn: '田中，会议资料做好了吗？' },
      { who: '田中', jp: 'すみません、まだです。プリンターが 故障して、印刷できないんです。', kana: 'すみません、まだです。プリンターが こしょうして、いんさつできないんです。', romaji: 'Sumimasen, mada desu. Purintā ga koshō shite, insatsu dekinai n desu.', cn: '抱歉，还没有。打印机坏了，打印不了。' },
      { who: '上司', jp: 'じゃあ、USBに 入れて、コンビニで 印刷したら？', kana: 'じゃあ、ユーエスビーに いれて、コンビニで いんさつしたら？', romaji: 'Jā, Yū-Esu-Bī ni irete, konbini de insatsu shitara?', cn: '那存到U盘里，去便利店打印怎么样？' },
      { who: '田中', jp: 'そうですね。そうします。', kana: 'そうですね。そうします。', romaji: 'Sō desu ne. Sō shimasu.', cn: '也是，就这么办。' },
    ],
    questions: [
      { q: '资料为什么还没做好？', options: ['还没写完', '打印机故障', '电脑没电', '忘了做'], answer: 1, explain: '「プリンターが故障して、印刷できない」——打印机故障（こしょう）。' },
      { q: '田中接下来打算怎么做？', options: ['买新打印机', '请同事帮忙', '去便利店打印', '推迟会议'], answer: 2, explain: '上司建议「コンビニで印刷したら？」（〜たら？表建议），田中接受了。' },
    ],
  },
  {
    id: 'l-n2-1', level: 'N2', title: '駅の アナウンス', kana: 'えきの アナウンス', romaji: 'Eki no anaunsu',
    cnTitle: '车站广播', scene: '车站内的列车运行广播，语速较快，注意关键信息。',
    lines: [
      { who: 'アナウンス', jp: 'お客様に お知らせいたします。', kana: 'おきゃくさまに おしらせいたします。', romaji: 'Okyaku-sama ni oshirase itashimasu.', cn: '各位乘客请注意。' },
      { who: 'アナウンス', jp: 'ただいま 信号トラブルの ため、山手線は 一部区間で 運転を 見合わせております。', kana: 'ただいま しんごうトラブルの ため、やまのてせんは いちぶくかんで うんてんを みあわせております。', romaji: 'Tadaima shingō toraburu no tame, Yamanote-sen wa ichibu kukan de unten o miawasete orimasu.', cn: '目前因信号故障，山手线部分区间暂停运行。' },
      { who: 'アナウンス', jp: '再開の 見込みは 立っておりません。', kana: 'さいかいの みこみは たっておりません。', romaji: 'Saikai no mikomi wa tatte orimasen.', cn: '恢复时间尚未确定。' },
      { who: 'アナウンス', jp: 'お急ぎの 方は、地下鉄など 他の 交通機関を ご利用ください。', kana: 'おいそぎの かたは、ちかてつなど ほかの こうつうきかんを ごりようください。', romaji: 'Oisogi no kata wa, chikatetsu nado hoka no kōtsū kikan o goriyō kudasai.', cn: '赶时间的乘客请利用地铁等其他交通工具。' },
    ],
    questions: [
      { q: '列车为什么停运？', options: ['台风', '信号故障', '事故', '检修'], answer: 1, explain: '「信号トラブルのため」——ため表原因。' },
      { q: '广播建议赶时间的乘客怎么做？', options: ['原地等待', '退票', '换乘地铁等其他交通', '步行前往'], answer: 2, explain: '「地下鉄など他の交通機関をご利用ください」。見込みは立っていない＝尚无预期/未定。' },
    ],
  },
];