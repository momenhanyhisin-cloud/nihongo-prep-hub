import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { IQuestion } from '@/data/types';

const LETTERS = ['A', 'B', 'C', 'D'];

/** 单题作答卡片：即时反馈 + 罗马音 + 中文解析 */
export default function QuizCard({
  q,
  onAnswer,
}: {
  q: IQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === q.answer;

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    onAnswer(i === q.answer);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{q.kind}</Badge>
        {q.source && <Badge variant="outline" className="text-muted-foreground">{q.source}</Badge>}
      </div>

      <div className="space-y-1">
        <p className="font-serif text-lg font-semibold leading-relaxed">{q.q}</p>
        {q.kana && q.kana !== q.q && <p className="text-sm text-muted-foreground">{q.kana}</p>}
        {q.romaji && <p className="text-xs italic tracking-wide text-muted-foreground/80">{q.romaji}</p>}
        {q.cn && <p className="text-sm text-foreground/80">{q.cn}</p>}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {q.options.map((opt, i) => {
          const isAnswer = i === q.answer;
          const isPicked = i === selected;
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={answered}
              className={cn(
                'rounded-lg border bg-card px-4 py-3 text-left transition-colors',
                !answered && 'hover:border-primary hover:bg-secondary/60',
                answered && isAnswer && 'border-[#5C7350] bg-[#7A8B6F]/15',
                answered && isPicked && !isAnswer && 'border-[#C73E3A] bg-[#C73E3A]/10',
                answered && !isPicked && !isAnswer && 'opacity-60',
              )}
            >
              <span className="flex items-start gap-2">
                <span
                  className={cn(
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-bold',
                    answered && isAnswer ? 'border-[#5C7350] text-[#4A5E40]' : 'text-muted-foreground',
                    answered && isPicked && !isAnswer && 'border-[#C73E3A] text-[#C73E3A]',
                  )}
                >
                  {LETTERS[i]}
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-base font-medium">{opt}</span>
                  {q.optKana?.[i] && q.optKana[i] !== opt && (
                    <span className="block text-xs text-muted-foreground">{q.optKana[i]}</span>
                  )}
                  {q.optRomaji?.[i] && (
                    <span className="block text-[11px] italic text-muted-foreground/80">{q.optRomaji[i]}</span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={cn(
            'rounded-lg border p-4',
            isCorrect ? 'border-[#7A8B6F]/50 bg-[#7A8B6F]/10' : 'border-[#C73E3A]/40 bg-[#C73E3A]/5',
          )}
        >
          <p className={cn('flex items-center gap-2 font-bold', isCorrect ? 'text-[#4A5E40]' : 'text-[#C73E3A]')}>
            {isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            {isCorrect ? '回答正确' : `回答错误 · 正确答案是 ${LETTERS[q.answer]}`}
          </p>
          {q.explain && <p className="mt-2 text-sm leading-relaxed text-foreground/85">{q.explain}</p>}
        </div>
      )}
    </div>
  );
}