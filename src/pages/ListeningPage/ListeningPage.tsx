import { useEffect, useState } from 'react';
import { Play, Pause, Square, Volume2, ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import LevelStamp from '@/components/LevelStamp';
import { LISTENING } from '@/data/listening';
import type { IListening } from '@/data/types';
import { ttsSupported, speakLines, pauseSpeech, resumeSpeech, stopSpeech } from '@/lib/speech';
import { cn } from '@/lib/utils';

const LETTERS = ['A', 'B', 'C', 'D'];

function ListenPlayer({ item, onBack }: { item: IListening; onBack: () => void }) {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [lineIdx, setLineIdx] = useState(-1);
  const [rate, setRate] = useState('0.85');
  const [showText, setShowText] = useState(false);
  const [picked, setPicked] = useState<(number | null)[]>(item.questions.map(() => null));

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const play = () => {
    if (!ttsSupported()) return;
    if (status === 'paused') {
      resumeSpeech();
      setStatus('playing');
      return;
    }
    setStatus('playing');
    speakLines(
      item.lines.map((l) => l.jp),
      Number(rate),
      (i) => setLineIdx(i),
      () => {
        setStatus('idle');
        setLineIdx(-1);
      },
    );
  };

  const pause = () => {
    pauseSpeech();
    setStatus('paused');
  };

  const stop = () => {
    stopSpeech();
    setStatus('idle');
    setLineIdx(-1);
  };

  const pick = (qi: number, oi: number) => {
    if (picked[qi] !== null) return;
    setPicked((p) => p.map((v, i) => (i === qi ? oi : v)));
  };

  return (
    <div className="mt-6">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-4 -ml-2 text-muted-foreground">
        <ChevronLeft className="mr-1 h-4 w-4" /> 返回场景列表
      </Button>

      <Card>
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <LevelStamp level={item.level} />
              <div>
                <h2 className="font-serif text-xl font-bold">{item.title}</h2>
                <p className="text-xs italic text-muted-foreground">{item.romaji} · {item.cnTitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">语速</span>
              <Select value={rate} onValueChange={setRate} disabled={status !== 'idle'}>
                <SelectTrigger className="h-9 w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.6">慢 0.6×</SelectItem>
                  <SelectItem value="0.85">标准 0.85×</SelectItem>
                  <SelectItem value="1">快 1.0×</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">{item.scene}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {status !== 'playing' ? (
              <Button onClick={play} className="bg-[#C73E3A] text-white hover:bg-[#A93230]">
                <Play className="mr-2 h-4 w-4" /> {status === 'paused' ? '继续播放' : lineIdx === -1 ? '开始播放' : '重新播放'}
              </Button>
            ) : (
              <Button onClick={pause} variant="outline">
                <Pause className="mr-2 h-4 w-4" /> 暂停
              </Button>
            )}
            <Button onClick={stop} variant="outline" disabled={status === 'idle'}>
              <Square className="mr-2 h-4 w-4" /> 停止
            </Button>
            <Button onClick={() => setShowText(!showText)} variant="ghost" className="text-muted-foreground">
              {showText ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
              {showText ? '隐藏原文' : '显示原文'}
            </Button>
          </div>

          {!showText && (
            <p className="mt-3 text-xs text-muted-foreground">建议先盲听 1–2 遍再答题；实在听不懂再点开原文对照。</p>
          )}

          {(showText || status !== 'idle') && (
            <div className="mt-5 space-y-3 rounded-lg border bg-muted/30 p-4">
              {item.lines.map((l, i) => (
                <div
                  key={i}
                  className={cn(
                    'rounded-md p-2 transition-colors',
                    i === lineIdx && status === 'playing' && 'bg-[#C9A227]/15',
                  )}
                >
                  <p className="text-xs font-bold text-[#C73E3A]">{l.who}</p>
                  {showText ? (
                    <>
                      <p className="mt-0.5 font-serif font-medium">{l.jp}</p>
                      <p className="text-sm text-muted-foreground">{l.kana}</p>
                      <p className="text-xs italic text-muted-foreground/80">{l.romaji}</p>
                      <p className="text-sm text-foreground/80">{l.cn}</p>
                    </>
                  ) : (
                    <p className="mt-0.5 font-serif text-sm text-muted-foreground">
                      {i === lineIdx ? '♪ 正在朗读…' : '······'}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 space-y-4">
        <h3 className="font-serif text-lg font-bold text-primary">听完回答</h3>
        {item.questions.map((qq, qi) => {
          const sel = picked[qi];
          return (
            <Card key={qi}>
              <CardContent className="p-6">
                <p className="font-medium">
                  {qi + 1}. {qq.q}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {qq.options.map((opt, oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => pick(qi, oi)}
                      disabled={sel !== null}
                      className={cn(
                        'rounded-lg border bg-card px-4 py-2.5 text-left text-sm transition-colors',
                        sel === null && 'hover:border-primary hover:bg-secondary/60',
                        sel !== null && oi === qq.answer && 'border-[#5C7350] bg-[#7A8B6F]/15',
                        sel !== null && oi === sel && oi !== qq.answer && 'border-[#C73E3A] bg-[#C73E3A]/10',
                        sel !== null && oi !== sel && oi !== qq.answer && 'opacity-60',
                      )}
                    >
                      <span className="font-medium">{LETTERS[oi]}.</span> {opt}
                      {qq.optRomaji?.[oi] && (
                        <span className="block text-[11px] italic text-muted-foreground">{qq.optRomaji[oi]}</span>
                      )}
                    </button>
                  ))}
                </div>
                {sel !== null && (
                  <p className={cn('mt-3 rounded-md p-3 text-sm', sel === qq.answer ? 'bg-[#7A8B6F]/10 text-[#4A5E40]' : 'bg-[#C73E3A]/5 text-[#A32E2A]')}>
                    {sel === qq.answer ? '✓ 正确。' : `✗ 正确答案是 ${LETTERS[qq.answer]}。`} {qq.explain}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default function ListeningPage() {
  const [current, setCurrent] = useState<IListening | null>(null);
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const supported = ttsSupported();

  const items = levelFilter === 'all' ? LISTENING : LISTENING.filter((l) => l.level === levelFilter);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      <h1 className="font-serif text-3xl font-bold text-primary">聴解 · 练听力</h1>
      <p className="mt-1 text-sm text-muted-foreground">生活场景会话，先听后答。原文默认隐藏，逐句高亮跟读。</p>

      <Alert className="mt-4 border-[#C9A227]/40 bg-[#C9A227]/10">
        <Volume2 className="h-4 w-4 text-[#8A6F1B]" />
        <AlertTitle className="text-[#8A6F1B]">关于声音</AlertTitle>
        <AlertDescription className="text-foreground/75">
          本站听力使用浏览器自带的日语语音合成（TTS），是合成音而非真人录音，语调与真人有差距。
          {supported
            ? '若没有声音：请确认设备音量，或换用 Chrome / Edge；部分系统需在设置里安装日语语音包。真实语料泛听请用资源页的 NHK Easy 新闻。'
            : '当前浏览器不支持语音合成，请换用 Chrome / Edge 等现代浏览器。'}
        </AlertDescription>
      </Alert>

      {current ? (
        <ListenPlayer item={current} onBack={() => setCurrent(null)} />
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            {['all', 'N5', 'N4', 'N3', 'N2'].map((lv) => (
              <Button
                key={lv}
                size="sm"
                variant={levelFilter === lv ? 'default' : 'outline'}
                onClick={() => setLevelFilter(lv)}
              >
                {lv === 'all' ? '全部' : lv}
              </Button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <Card
                key={item.id}
                className="cursor-pointer transition-shadow hover:shadow-md"
                onClick={() => setCurrent(item)}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <LevelStamp level={item.level} />
                  <div className="min-w-0 flex-1">
                    <p className="font-serif font-bold">{item.title}</p>
                    <p className="text-xs italic text-muted-foreground">{item.romaji}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.cnTitle} · {item.lines.length} 句 · {item.questions.length} 问</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    <Play className="mr-1 h-3 w-3" /> 听
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}