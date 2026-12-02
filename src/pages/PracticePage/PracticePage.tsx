import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { RotateCcw, Shuffle, BookMarked, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import QuizCard from '@/components/QuizCard';
import LevelStamp from '@/components/LevelStamp';
import { ALL_QUIZ, TEXTBOOK_QUIZ, JLPT_QUIZ, LEVELS, LEVEL_META } from '@/data/quiz';
import type { IQuestion, Level } from '@/data/types';
import { addWrong, removeWrong, getWrongBook, getStats, recordAnswer } from '@/lib/store';

const LETTERS = ['A', 'B', 'C', 'D'];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function PracticePage() {
  const [params] = useSearchParams();
  const initialTab = params.get('level') && LEVELS.includes(params.get('level') as never) ? (params.get('level') as string) : 'textbook';
  const [tab, setTab] = useState(initialTab);
  const [phase, setPhase] = useState<'idle' | 'quiz' | 'result'>('idle');
  const [session, setSession] = useState<IQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [stats, setStats] = useState(getStats());
  const [wrongIds, setWrongIds] = useState<string[]>(getWrongBook().map((w) => w.id));

  const pool = useMemo<IQuestion[]>(() => {
    if (tab === 'textbook') return TEXTBOOK_QUIZ;
    if (tab === 'wrong') return ALL_QUIZ.filter((q) => wrongIds.includes(q.id));
    return JLPT_QUIZ.filter((q) => q.level === tab);
  }, [tab, wrongIds]);

  const roundSize = Math.min(10, pool.length);
  const rate = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  const switchTab = (v: string) => {
    setTab(v);
    setPhase('idle');
    setSession([]);
    setIdx(0);
    setResults([]);
  };

  const start = () => {
    setSession(shuffle(pool).slice(0, roundSize));
    setIdx(0);
    setResults([]);
    setPhase('quiz');
  };

  const onAnswer = (correct: boolean) => {
    const q = session[idx];
    recordAnswer(q.level, correct);
    setStats(getStats());
    if (!correct) {
      addWrong(q.id);
      setWrongIds(getWrongBook().map((w) => w.id));
    }
    setResults((r) => [...r, correct]);
  };

  const next = () => {
    if (idx + 1 >= session.length) {
      setPhase('result');
    } else {
      setIdx(idx + 1);
    }
  };

  const retryWrong = (q: IQuestion, correct: boolean) => {
    recordAnswer(q.level, correct);
    setStats(getStats());
    if (correct) {
      removeWrong(q.id);
      setWrongIds(getWrongBook().map((w) => w.id));
      toast.success('答对了，已从错题本移除');
    } else {
      addWrong(q.id);
    }
  };

  const tabLabel = tab === 'textbook' ? '教材真题' : tab === 'wrong' ? '错题本' : `${tab} · ${LEVEL_META[tab as Level]?.label ?? ''}`;

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">问题演習 · 刷题</h1>
          <p className="mt-1 text-sm text-muted-foreground">每轮随机抽题，即时判分；答错自动进错题本，答对解析立刻看。</p>
        </div>
        <div className="rounded-lg border bg-card px-4 py-2 text-sm">
          累计 <span className="font-bold text-primary">{stats.answered}</span> 题 · 正确率{' '}
          <span className="font-bold text-[#C73E3A]">{rate}%</span>
        </div>
      </div>

      <Tabs value={tab} onValueChange={switchTab} className="mt-6">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-transparent p-0">
          {[{ v: 'textbook', l: '教材真题' }, ...LEVELS.map((lv) => ({ v: lv, l: lv })), { v: 'wrong', l: `错题本${wrongIds.length ? ` (${wrongIds.length})` : ''}` }].map((t) => (
            <TabsTrigger
              key={t.v}
              value={t.v}
              className="rounded-md border bg-card px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t.l}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* 开始页 */}
      {phase === 'idle' && tab !== 'wrong' && (
        <Card className="mt-6">
          <CardContent className="p-8 text-center">
            {tab !== 'textbook' && <LevelStamp level={tab} size="lg" className="mx-auto" />}
            <h2 className="mt-4 font-serif text-xl font-bold">{tabLabel}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              {tab === 'textbook'
                ? '2026-10-24 与 2026-11-17 两批课程期末真题（含教师订正），共 128 题（已全量补全两批真题），每轮随机抽 10 题。'
                : LEVEL_META[tab as Level]?.desc}
            </p>
            <p className="mt-3 text-sm text-foreground/70">
              题库 {pool.length} 题 · 本轮 {roundSize} 题
            </p>
            <Button size="lg" className="mt-6 bg-[#C73E3A] text-white hover:bg-[#A93230]" onClick={start} disabled={pool.length === 0}>
              <Shuffle className="mr-2 h-4 w-4" /> 随机抽题开始
            </Button>
          </CardContent>
        </Card>
      )}

      {/* 错题本 */}
      {tab === 'wrong' && (
        <div className="mt-6 space-y-4">
          {pool.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center">
                <BookMarked className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-3 font-serif font-bold">错题本是空的</p>
                <p className="mt-1 text-sm text-muted-foreground">答错的题会自动收进来；在这里答对一次就移除。</p>
              </CardContent>
            </Card>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">共 {pool.length} 题待消灭 · 答对即从错题本移除</p>
              {pool.map((q) => (
                <Card key={q.id}>
                  <CardContent className="p-6">
                    <QuizCard q={q} onAnswer={(c) => retryWrong(q, c)} />
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </div>
      )}

      {/* 答题中 */}
      {phase === 'quiz' && session[idx] && (
        <div className="mt-6">
          <div className="mb-4 flex items-center gap-4">
            <Progress value={((idx + (results.length > idx ? 1 : 0)) / session.length) * 100} className="h-2 flex-1" />
            <span className="shrink-0 text-sm text-muted-foreground">
              {idx + 1} / {session.length}
            </span>
          </div>
          <Card>
            <CardContent className="p-6 md:p-8">
              <QuizCard key={session[idx].id} q={session[idx]} onAnswer={onAnswer} />
              {results.length > idx && (
                <div className="mt-6 flex justify-end">
                  <Button onClick={next} className="bg-primary">
                    {idx + 1 >= session.length ? '查看本轮成绩' : '下一题'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* 成绩页 */}
      {phase === 'result' && (
        <Card className="mt-6">
          <CardContent className="p-8">
            <div className="text-center">
              <Trophy className="mx-auto h-10 w-10 text-[#C9A227]" />
              <p className="mt-3 font-serif text-3xl font-bold text-primary">
                {results.filter(Boolean).length} / {session.length}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                本轮正确率 {Math.round((results.filter(Boolean).length / Math.max(session.length, 1)) * 100)}%
                {results.every(Boolean) ? ' · 全对，素晴らしい！' : ' · 错题已收入错题本'}
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <Button onClick={start} className="bg-[#C73E3A] text-white hover:bg-[#A93230]">
                  <RotateCcw className="mr-2 h-4 w-4" /> 再来一轮
                </Button>
                <Button variant="outline" onClick={() => switchTab('wrong')}>
                  去错题本
                </Button>
              </div>
            </div>
            {session.some((q, i) => !results[i]) && (
              <div className="mt-8 space-y-3 border-t pt-6">
                <p className="font-serif font-bold">本轮错题回顾</p>
                {session.map((q, i) =>
                  results[i] ? null : (
                    <div key={q.id} className="rounded-lg border bg-muted/40 p-4">
                      <p className="font-serif font-medium">{q.q}</p>
                      {q.romaji && <p className="mt-0.5 text-xs italic text-muted-foreground">{q.romaji}</p>}
                      <p className="mt-1 text-sm text-foreground/80">{q.cn}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge className="bg-[#7A8B6F] text-white">
                          正确答案 {LETTERS[q.answer]} · {q.options[q.answer]}
                        </Badge>
                        {q.optRomaji?.[q.answer] && (
                          <span className="text-xs italic text-muted-foreground">{q.optRomaji[q.answer]}</span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/80">{q.explain}</p>
                    </div>
                  ),
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
