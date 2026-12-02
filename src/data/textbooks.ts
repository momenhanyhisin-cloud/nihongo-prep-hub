// 大学日语精品教材库：全部条目经出版社官网、国家出版发行信息平台或高校馆藏书目核验。
// ISBN 仅收录已核验的分册；未核验的分册只写系列构成，不编造书号。
export interface ITextbookVolume {
  name: string;
  editor?: string;
  year?: string;
  isbn?: string;
  note?: string;
}

export interface ITextbookSource {
  label: string;
  url?: string;
}

export interface ITextbookSeries {
  id: string;
  name: string;
  jpName?: string;
  publisher: string;
  editors: string;
  audience: string; // 适用对象
  scope: string; // 全系列构成
  level: string; // 难度对应
  features: string[];
  volumes: ITextbookVolume[];
  companions: string; // 配套资源
  sources: ITextbookSource[];
  inSite?: boolean; // 站内已收录
}

export const TEXTBOOK_SERIES: ITextbookSeries[] = [
  {
    id: 'xinshidai',
    name: '新时代大学日语',
    publisher: '上海外语教育出版社',
    editors: '总主编 周异夫；第1册主编 房颖',
    audience: '非日语专业大学生（大学日语 / 二外），本站课程所用教材',
    scope: '学生用书 1–6 ＋ 能力拓展与提高 1–4',
    level: '零起点 → 大学日语教学大纲要求（约 N5–N3）',
    features: [
      '按《大学日语教学大纲》编写，贴合公外与二外课时实际',
      '课文围绕留学生活场景展开，梯度平缓、上手快',
      '配套 WE Learn 数字课程、音频与电子课件',
    ],
    volumes: [
      { name: '新时代大学日语 1 学生用书', editor: '房颖 主编', year: '2021-12', isbn: '9787544669610', note: '本站教材页收录其第3–12课' },
      { name: '新时代大学日语 2 学生用书', editor: '周异夫 总主编', year: '2021', isbn: '9787544669627' },
      { name: '新时代大学日语 3 学生用书', editor: '周异夫 总主编', isbn: '9787544669634' },
      { name: '学生用书 4–6', note: '系列后续分册' },
      { name: '能力拓展与提高 1–4', note: '配套拓展练习系列' },
    ],
    companions: 'WE Learn 移动课程、课文音频、电子课件、能力拓展与提高练习册',
    sources: [
      { label: '第1册版权页（用户教材原书）' },
      { label: '外教社 WE Learn 课程页（第2册）', url: 'https://we.sflep.com/Course/CourseDetail.aspx?cid=2720' },
      { label: '哈尔滨工程大学馆藏书目（第2册）', url: 'https://liblsp.hrbeu.edu.cn/mspace/searchDetailLocal/ma695a1e8a429d354adbe1731e5388976' },
      { label: '当当·外教社系列书页（第2、3册）', url: 'http://product.m.dangdang.com/detail11958684499-22789-1.html' },
    ],
    inSite: true,
  },
  {
    id: 'xinbian',
    name: '新编日语（重排本）',
    publisher: '上海外语教育出版社',
    editors: '周平、陈小芬 编著',
    audience: '高校日语专业基础阶段精读课（一年级起）',
    scope: '第 1–4 册（重排本）',
    level: '零起点 → 约 N2；专业四级核心教材',
    features: [
      '畅销近 30 年的日专经典，"十五"国家级规划教材',
      '以听说为主、读写为辅，语音语法体系扎实',
      '重排本改竖排为横排，配 WE Learn 应用与 PPT 课件',
    ],
    volumes: [
      { name: '新编日语 第1册（重排本）', year: '2016-11', isbn: '9787544638791', note: '20 课' },
      { name: '新编日语 第2册（重排本）', isbn: '9787544639705', note: '20 课' },
      { name: '新编日语 第3册（重排本）', isbn: '9787544658942', note: '18 课' },
      { name: '新编日语 第4册（重排本）', isbn: '9787544658959' },
    ],
    companions: '各册学习参考（课文翻译与练习答案）、习题集、皮细庚《新编日语语法教程》',
    sources: [
      { label: '外教社 2023 日语图书目录（官方 PDF）', url: 'https://www.sflep.com/uploadfile/2023/0419/20230419092449361.pdf' },
      { label: '外教社官方试读（第1册版权页）', url: 'http://erp.sflep.cn/public/product/ebooktrial/9787544638791.pdf' },
      { label: '国家出版发行信息平台（第1册）', url: 'https://book.cppinfo.cn/Encyclopedias/home/index?id=4141758' },
    ],
  },
  {
    id: 'zonghe-jiaocheng',
    name: '日语综合教程',
    publisher: '上海外语教育出版社',
    editors: '总主编 谭晶华；第1册 陈小芬 编著；第7册 季林根 等',
    audience: '日语专业本科生精读课（新世纪高等学校日语专业本科生系列教材）',
    scope: '第 1–8 册：1–4 基础阶段，5–8 高年级（"十一五"国家级规划教材）',
    level: '零起点 → N1 以上（高年级册含文学、经贸、翻译文体）',
    features: [
      '覆盖日专全部主干课程板块，体系最完整的精读系列之一',
      '课文选材兼顾语言训练与人文素养',
      '新版（2022 起）更新版面并配 PPT 课件',
    ],
    volumes: [
      { name: '日语综合教程 第1册', editor: '陈小芬', year: '2022-09', isbn: '9787544673334' },
      { name: '日语综合教程 第2册', isbn: '9787544673341', note: '2014 版书号 9787544635585' },
      { name: '日语综合教程 第3册', isbn: '9787544673358' },
      { name: '日语综合教程 第4册', isbn: '9787544673365' },
      { name: '第 5–8 册', note: '高年级阶段，含第7册（季林根）等' },
    ],
    companions: '各册学习参考 / 课文翻译与练习答案（如 7、8 册合订 9787544612517）',
    sources: [
      { label: '国家出版发行信息平台（第1册）', url: 'https://book.cppinfo.cn/Encyclopedias/home/index?id=4541517' },
      { label: '当当·系列书页（第1册新版及7、8册答案）', url: 'http://product.m.dangdang.com/detail12438936828-24318-1.html' },
    ],
  },
  {
    id: 'zonghe-beida',
    name: '综合日语（第三版）',
    publisher: '北京大学出版社',
    editors: '总主编 彭广陆、（日）守屋三千代',
    audience: '高校日语专业基础阶段核心课，中日专家合编',
    scope: '第 1–4 册（第三版，2022–2024）',
    level: '零起点 → 约 N2',
    features: [
      '2004 年初版、2009 年修订版，"十二五"国家级规划教材，众多高校日专首选',
      '中日两国一线学者合编，融入二语习得研究前沿成果',
      '第三版对标《国标》（2018）与《教学指南》（2020）',
    ],
    volumes: [
      { name: '综合日语 第一册（第3版）', year: '2022', isbn: '9787301330449' },
      { name: '综合日语 第二册（第3版）', isbn: '9787301336007' },
      { name: '综合日语 第三册（第3版）', isbn: '9787301340677' },
      { name: '综合日语 第四册（第3版）', isbn: '9787301348024' },
    ],
    companions: '各册练习册、学习手册（含手册附件）',
    sources: [
      { label: '北航图书馆书目（第一册第3版）', url: 'https://space.lib.buaa.edu.cn/mspace/searchDetailLocal/m4e490984ad43fa94632b19b83a2f5b2a' },
      { label: '辽宁石油化工大学馆藏（1–3册书号）', url: 'https://libopac.lnpu.edu.cn/mspace/searchDetailLocal/mb62b7018fdad162077eae9fdf7199530' },
      { label: '当当·北大社旗舰店（第一册第三版）', url: 'http://product.m.dangdang.com/detail11724541958-23598-1.html' },
    ],
  },
  {
    id: 'xindaxue',
    name: '新大学日语系列（含标准教程）',
    publisher: '高等教育出版社',
    editors: '总主编 陈俊森；阅读与写作1 翟东娜、3 陈百海；标准教程（提高篇2）陶芸',
    audience: '非日语专业大学生（大学日语四六级 CJT 对口教材）',
    scope: '阅读与写作 1–4（修订版）＋ 新大学日语标准教程（基础篇 / 提高篇）等',
    level: '零起点 → 大学日语四级 / 六级（CJT4 / CJT6，约 N4–N2）',
    features: [
      '"十一五"国家级规划教材，2009 年起大学日语新增六级考试的对口系列',
      '读写主线明确，适合公外课时与四六级应试',
      '标准教程另起体系，2024 年起陆续推出第 2 版',
    ],
    volumes: [
      { name: '新大学日语阅读与写作 1（修订版）', editor: '翟东娜', year: '2010-01', isbn: '9787040282016' },
      { name: '新大学日语阅读与写作 3（修订版）', editor: '陈百海', year: '2010-06', isbn: '9787040300543' },
      { name: '新大学日语标准教程（提高篇）2（第2版）', editor: '陶芸 主编', year: '2024-02', isbn: '9787040617672' },
      { name: '阅读与写作 2、4', note: '系列其余分册' },
    ],
    companions: '教学参考书：1·2 册（翟东娜、赵刚，9787040292572）；3·4 册（陈百海、吴侃）',
    sources: [
      { label: '高教社官方商城', url: 'https://mall.hep.com.cn/goods-8960.html' },
      { label: '高教社选书平台（阅读与写作1）', url: 'https://xuanshu.hep.com.cn/front/h5Mobile/bookDetails?bookId=59cd654fba9eb884cf81a26c' },
      { label: '高教社选书平台（教参）', url: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=59cf6588ba9eb884cf822a96' },
      { label: '国家高等教育智慧教育平台课程', url: 'https://higher.smartedu.cn/course/6439d60faf1f1b5d3ed17636' },
    ],
  },
  {
    id: 'minna',
    name: '大家的日语（第二版 / 智慧版）',
    jpName: 'みんなの日本語',
    publisher: '外语教学与研究出版社（引进日本 3A 出版社）',
    editors: '日本 3A 出版社 编著；徐一平 审订',
    audience: '大学二外 / 公外、自学者；全球畅销的经典入门教材',
    scope: '初级 I·II（第二版）＋ 中级 I·II ＋ 高级 I·II；另有智慧版（2023 起）',
    level: '零起点 → 初级约 N4，中级约 N3–N2',
    features: [
      '国内累计销量逾百万，紧扣新日语能力考试考点',
      '第二版按中国学习者习惯把单词、语法随课安置',
      '智慧版配「外研社大家的日语」APP：音频、情景剧、讲解视频一站式获取',
    ],
    volumes: [
      { name: '大家的日语（第二版）（初级）1', year: '2017-04', isbn: '9787513585675' },
      { name: '大家的日语（第二版）（初级）2', year: '2017-04', isbn: '9787513587402' },
      { name: '大家的日语初级 1（第二版）（智慧版）', year: '2023-06', isbn: '9787521322798' },
      { name: '大家的日语初级 2（第二版）（智慧版）', year: '2023-05', isbn: '9787521343922' },
      { name: '中级 I·II / 高级 I·II', note: '系列进阶分册' },
    ],
    companions: '学习辅导用书、标准习题集、句型练习册、听力、阅读、教学指导用书（第二版）',
    sources: [
      { label: '外研社官方·大家的日语系列页', url: 'https://mlp.fltrp.com/wys/bookstore/SeriesDetail?id=13&LanguageId=1' },
      { label: '外研社官方·初级1第二版书页', url: 'https://mlp.fltrp.com/wys/bookstore/detail?id=1404' },
      { label: '外研社官方·智慧版书页', url: 'https://mlp.fltrp.com/wys/bookstore/detail?id=1813&mid=' },
    ],
  },
  {
    id: 'biaori',
    name: '新版中日交流标准日本语（第二版）',
    jpName: '標準日本語',
    publisher: '人民教育出版社 × 日本光村图书出版株式会社',
    editors: '人民教育出版社、光村图书出版株式会社 合编',
    audience: '大学二外、自学者；国内使用面最广的自学向教材',
    scope: '初级上下 ＋ 中级上下 ＋ 高级上下（第二版）',
    level: '初级对应 N5–N4，中级约 N3–N2，高级约 N1',
    features: [
      '中日合编自学读本，语法讲解用中文、体系循序渐进',
      '上册场景在日本、下册在中国，兼顾用日语介绍中国社会文化',
      '第二版（2013）附 CD 与电子书激活码，初级书末含 N5 模拟题',
    ],
    volumes: [
      { name: '新版中日交流标准日本语 第二版 初级（上、下册）', year: '2013-12', isbn: '9787107278303', note: '附 CD 两张及电子书' },
      { name: '中级（上、下册）／高级（上、下册）', note: '系列进阶分册' },
    ],
    companions: '官方电子书与音频（扫码激活）、同步练习、语法手册等第三方配套',
    sources: [
      { label: '人教社官方书页（初级第二版）', url: 'https://www.pep.com.cn/products/jc/dwhytsh/201711/t20171107_1920490.shtml' },
      { label: '浙江新华书店书目（CIP 数据）', url: 'http://www.zxhsd.com/kgsm/ts/2023/10/16/6090778.shtml' },
    ],
  },
  {
    id: 'xinbian-jiaocheng',
    name: '新编日语教程（第三版）',
    publisher: '华东理工大学出版社',
    editors: '总策划 许小明；主编 Reika（日）；5–6 册总主编 皮细庚、主编 张建华',
    audience: '日语专业、培训学校与自学备考人群（新世界日语系）',
    scope: '第 1–6 册（1–4 册第三版；5–6 册对应 N1）',
    level: '逐册对应 N5 → N4 → N3 → N2 → N1（第1册学完达 N5 / J.TEST F 级）',
    features: [
      '围绕主人公留日学习生活展开，第 2 册起用原汁原味日语文章做课文',
      '每册 4 单元 16 课（1–4 册），课含课文、会话、句型、语法、表达与练习',
      '明确对标 2010 改革后新日语能力考试，另有高考适用版本（2021）',
    ],
    volumes: [
      { name: '新编日语教程 1（第三版·赠音频）', editor: 'Reika 主编', year: '2012-05', isbn: '9787562832072' },
      { name: '新编日语教程 3（第三版·赠音频）', year: '2012-09', isbn: '9787562833345' },
      { name: '新编日语教程 4（第三版·赠音频）', isbn: '9787562833666' },
      { name: '新编日语教程 6（第三版·赠音频）', editor: '张建华 主编', year: '2021-01', isbn: '9787562862055' },
      { name: '第 2、5 册', note: '系列其余分册' },
    ],
    companions: '各册练习册（如第1册练习册第三版 2012-05）、外教录制音频',
    sources: [
      { label: '华东理工社官方试读（第6册版权页与级别说明）', url: 'http://www.shturl.cc/55d251464d95ea101b50922d03f92a17' },
      { label: '当当·系列书页（1、3、4册书号）', url: 'http://product.m.dangdang.com/detail11634570076-24746-1.html' },
      { label: '华东理工社官方试读（第1册练习册）', url: 'http://www.shturl.cc/78d7c734d8d5c196186101f71e0ce74b' },
    ],
  },
];
