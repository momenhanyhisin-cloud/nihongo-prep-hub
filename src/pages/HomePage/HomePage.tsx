import { Link } from 'react-router-dom';
import { BookOpenCheck, Headphones, NotebookPen, Landmark, Library, Compass, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import LevelStamp from '@/components/LevelStamp';
import { ALL_QUIZ, TEXTBOOK_QUIZ, JLPT_QUIZ, LEVELS, LEVEL_META } from '@/data/quiz';
import { GRAMMAR } from '@/data/grammar';
import { LISTENING } from '@/data/listening';
import { CULTURE } from '@/data/culture';
import { TEXTBOOK } from '@/data/textbook';
import { IMAGES } from '@/assets/images';

const FEATURES = [
  { to: '/practice', icon: BookOpenCheck, title: '刷真题', jp: '問題演習', desc: '教材期末真题 128 题＋新编 N5–N1 风格练习，即时判分，罗马音＋中文逐题解析，错题自动入本。' },
  { to: '/listening', icon: Headphones, title: '练听力', jp: '聴解', desc: '六个生活场景会话，日语语音朗读可调语速，先听后答，逐句对照原文与罗马音。' },
  { to: '/grammar', icon: NotebookPen, title: '学语法', jp: '文法', desc: '按 N5–N1 分级的句型库：接续、中文讲解、易混辨析，例句全部四层标注。' },
  { to: '/culture', icon: Landmark, title: '知日本', jp: '文化', desc: '祭典、和食、温泉、茶道、花见、礼仪六个专题，配关键词汇表，读懂语言背后的日本。' },
];

export default function HomePage() {
  const stats = [
    { n: ALL_QUIZ.length, label: '练习题目' },
    { n: GRAMMAR.length, label: '语法条目' },
    { n: LISTENING.length, label: '听力场景' },
    { n: TEXTBOOK.length, label: '教材课文' },
    { n: CULTURE.length, label: '文化专题' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-16">
        <div className="grid items-center gap-8 md:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="font-serif text-sm tracking-[0.4em] text-[#C73E3A]">日本語能力試験 N1–N5</p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-primary md:text-5xl">
              从 N5 到 N1，
              <br />
              一站修满。
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              以《新时代大学日语1》课程资料为地基，向 JLPT 全级别延伸：刷真题、练听力、学语法，顺路读懂日本的风土与人情。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#C73E3A] text-white hover:bg-[#A93230]">
                <Link to="/practice">
                  开始刷题 <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/listening">
                  <Headphones className="mr-1 h-4 w-4" /> 练听力
                </Link>
              </Button>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-muted-foreground">{s.label}</dt>
                  <dd className="font-serif text-2xl font-bold text-primary">{s.n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-xl border shadow-md">
              <Image src={IMAGES['hero.jpg']} alt="日语学习书桌插画：课本、毛笔、印章与窗外的富士山鸟居" className="aspect-[16/9] w-full object-cover" />
            </div>
            <span className="hanko absolute -bottom-4 -left-3 flex h-14 w-14 items-center justify-center text-lg font-bold">
              合格
            </span>
          </div>
        </div>
      </section>

      {/* 级别印章路径 */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-primary">五级修炼路径</h2>
            <p className="mt-1 text-sm text-muted-foreground">レベル別 · 由浅入深，逐级盖章</p>
          </div>
          <Link to="/grammar" className="hidden text-sm text-[#C73E3A] hover:underline sm:block">
            查看语法库 →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LEVELS.map((lv) => {
            const meta = LEVEL_META[lv];
            const qCount = JLPT_QUIZ.filter((q) => q.level === lv).length + (lv === 'N5' ? TEXTBOOK_QUIZ.length : 0);
            const gCount = GRAMMAR.filter((g) => g.level === lv).length;
            return (
              <Link key={lv} to={`/practice?level=${lv}`} className="group">
                <Card className="h-full transition-shadow group-hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <div className="flex items-center justify-between">
                      <LevelStamp level={lv} />
                      <span className="text-right">
                        <span className="block font-serif text-sm font-semibold">{meta.jp}</span>
                        <span className="block text-[10px] italic text-muted-foreground">{meta.romaji}</span>
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">{meta.desc}</p>
                    <p className="mt-auto text-xs text-foreground/70">
                      {qCount} 题 · {gCount} 句型
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 功能 */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="font-serif text-2xl font-bold text-primary">四件事，天天做</h2>
        <p className="mt-1 text-sm text-muted-foreground">毎日少しずつ · 每天一点点</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <Link key={f.to} to={f.to} className="group">
              <Card className="h-full transition-shadow group-hover:shadow-md">
                <CardContent className="flex gap-4 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="flex items-baseline gap-2">
                      <span className="font-serif text-lg font-bold">{f.title}</span>
                      <span className="font-serif text-xs text-muted-foreground">{f.jp}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{f.desc}</span>
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* 教材与资源 */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-primary/25 bg-secondary/50">
            <CardContent className="flex items-center gap-4 p-6">
              <Library className="h-8 w-8 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="font-serif font-bold">教材专区 · 新时代大学日语1</p>
                <p className="mt-1 text-sm text-muted-foreground">第3–12课课文、生词、语法与表达，假名＋罗马音＋中文全对照。</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/textbook">进入</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <Compass className="h-8 w-8 shrink-0 text-[#C73E3A]" />
              <div className="min-w-0 flex-1">
                <p className="font-serif font-bold">备考资源导航</p>
                <p className="mt-1 text-sm text-muted-foreground">JLPT 官方样题、NHK Easy 新闻、Erin 视频课等已核验的免费资源。</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/resources">查看</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
