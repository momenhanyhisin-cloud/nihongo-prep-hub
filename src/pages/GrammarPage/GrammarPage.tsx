import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import JpLine from '@/components/JpLine';
import { GRAMMAR } from '@/data/grammar';
import { LEVELS } from '@/data/quiz';

export default function GrammarPage() {
  const [level, setLevel] = useState<string>('all');
  const [kw, setKw] = useState('');

  const items = useMemo(() => {
    let list = level === 'all' ? GRAMMAR : GRAMMAR.filter((g) => g.level === level);
    const k = kw.trim().toLowerCase();
    if (k) {
      list = list.filter(
        (g) =>
          g.pattern.toLowerCase().includes(k) ||
          g.cn.toLowerCase().includes(k) ||
          g.connection.toLowerCase().includes(k) ||
          g.examples.some((e) => e.jp.includes(k) || e.cn.includes(k)),
      );
    }
    return list;
  }, [level, kw]);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      <h1 className="font-serif text-3xl font-bold text-primary">文法 · 语法库</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        N5 条目与《新时代大学日语1》第3–12课语法衔接，N4–N1 按 JLPT 大纲常见考点编写。每条含接续、讲解与四层标注例句。
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {['all', ...LEVELS].map((lv) => (
            <Button key={lv} size="sm" variant={level === lv ? 'default' : 'outline'} onClick={() => setLevel(lv)}>
              {lv === 'all' ? '全部' : lv}
            </Button>
          ))}
        </div>
        <div className="relative sm:ml-auto sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={kw} onChange={(e) => setKw(e.target.value)} placeholder="搜句型 / 中文 / 例句…" className="pl-9" />
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">{items.length} 条句型</p>

      <Accordion type="multiple" className="mt-2 space-y-3">
        {items.map((g) => (
          <AccordionItem key={g.id} value={g.id} className="rounded-lg border bg-card px-5">
            <AccordionTrigger className="hover:no-underline">
              <span className="flex flex-wrap items-center gap-3 text-left">
                <Badge className="bg-primary font-serif">{g.level}</Badge>
                <span className="font-serif text-lg font-bold">{g.pattern}</span>
                <span className="hidden text-sm text-muted-foreground md:inline">{g.cn}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pb-2">
                <p className="text-sm text-muted-foreground md:hidden">{g.cn}</p>
                <div className="rounded-md bg-secondary/60 px-4 py-2.5 text-sm">
                  <span className="font-bold text-primary">接续：</span>
                  {g.connection}
                </div>
                <p className="text-sm leading-relaxed">{g.cn}</p>
                {g.note && <p className="text-sm text-[#8A6F1B]">◈ {g.note}</p>}
                <div className="space-y-3 border-l-2 border-[#C73E3A]/40 pl-4">
                  {g.examples.map((ex, i) => (
                    <JpLine key={i} ex={ex} />
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {items.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">没有匹配的句型，换个关键词试试。</p>
      )}
    </div>
  );
}