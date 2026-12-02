import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import JpLine from '@/components/JpLine';
import LevelStamp from '@/components/LevelStamp';
import { TEXTBOOK } from '@/data/textbook';
import type { ILesson } from '@/data/types';

function LessonDetail({ lesson, onBack }: { lesson: ILesson; onBack: () => void }) {
  return (
    <div className="mt-6">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-4 -ml-2 text-muted-foreground">
        <ChevronLeft className="mr-1 h-4 w-4" /> 返回课目列表
      </Button>

      <div className="flex items-center gap-4">
        <span className="hanko flex h-14 w-14 items-center justify-center text-xl font-bold">{lesson.n}</span>
        <div>
          <h2 className="font-serif text-2xl font-bold">{lesson.title}</h2>
          <p className="text-sm text-muted-foreground">{lesson.kana} · <span className="italic">{lesson.romaji}</span></p>
          <p className="text-sm text-foreground/80">{lesson.cn}</p>
        </div>
      </div>
      <p className="mt-3 rounded-md bg-secondary/60 px-4 py-2.5 text-sm">
        <span className="font-bold text-primary">本课重点：</span>
        {lesson.focus}
      </p>

      <Tabs defaultValue="text" className="mt-6">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="text">课文</TabsTrigger>
          <TabsTrigger value="words">生词（{lesson.words.length}）</TabsTrigger>
          <TabsTrigger value="grammar">语法（{lesson.grammar.length}）</TabsTrigger>
          <TabsTrigger value="usage">表达与详解</TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="mt-4 space-y-4">
          {lesson.text.map((t) => (
            <Card key={t.no}>
              <CardContent className="p-6">
                <p className="mb-3 font-serif font-bold text-[#C73E3A]">课文 {t.no}</p>
                <div className="space-y-4">
                  {t.lines.map((l, i) => (
                    <div key={i} className="border-l-2 border-primary/20 pl-4">
                      {l.who && <p className="text-xs font-bold text-primary">{l.who}</p>}
                      <JpLine ex={{ jp: l.jp, kana: l.kana, romaji: l.romaji, cn: l.cn }} size="sm" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="words" className="mt-4">
          <Card>
            <CardContent className="p-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>词</TableHead>
                    <TableHead>假名</TableHead>
                    <TableHead>罗马音</TableHead>
                    <TableHead className="hidden sm:table-cell">词性</TableHead>
                    <TableHead>中文</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lesson.words.map((w, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-serif font-medium">{w[0]}</TableCell>
                      <TableCell className="text-muted-foreground">{w[1]}</TableCell>
                      <TableCell className="text-xs italic text-muted-foreground">{w[2]}</TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="outline" className="text-xs">{w[3]}</Badge>
                      </TableCell>
                      <TableCell>{w[4]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grammar" className="mt-4">
          <Accordion type="multiple" className="space-y-3">
            {lesson.grammar.map((g, i) => (
              <AccordionItem key={i} value={String(i)} className="rounded-lg border bg-card px-5">
                <AccordionTrigger className="font-serif font-bold hover:no-underline">{g.t}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed">{g.cn}</p>
                  <div className="mt-3 space-y-3 border-l-2 border-[#C73E3A]/40 pl-4">
                    {g.ex.map((ex, j) => (
                      <JpLine key={j} ex={ex} size="sm" />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>

        <TabsContent value="usage" className="mt-4 space-y-4">
          <Card>
            <CardContent className="p-6">
              <p className="mb-3 font-serif font-bold">常用表达</p>
              <div className="space-y-3">
                {lesson.phrases.map((p, i) => (
                  <JpLine key={i} ex={p} size="sm" className="border-l-2 border-primary/20 pl-4" />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="mb-3 font-serif font-bold">用法详解</p>
              <div className="space-y-3">
                {lesson.usageDetail.map((u, i) => (
                  <div key={i}>
                    <p className="text-sm font-bold text-primary">{u.t}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-foreground/85">{u.cn}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function TextbookPage() {
  const [current, setCurrent] = useState<ILesson | null>(null);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      <h1 className="font-serif text-3xl font-bold text-primary">教科書 · 教材专区</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        《新时代大学日语1》（房颖、周异夫主编，上海外语教育出版社）第3–12课。全部句子含假名、罗马音与中文对照。
      </p>

      {current ? (
        <LessonDetail lesson={current} onBack={() => setCurrent(null)} />
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {TEXTBOOK.map((l) => (
            <Card key={l.n} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => setCurrent(l)}>
              <CardContent className="flex items-center gap-4 p-5">
                <LevelStamp level={String(l.n)} />
                <div className="min-w-0 flex-1">
                  <p className="font-serif font-bold">{l.title}</p>
                  <p className="truncate text-xs italic text-muted-foreground">{l.romaji}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{l.cn}</p>
                  <p className="mt-1 text-xs text-foreground/60">
                    {l.words.length} 词 · {l.grammar.length} 语法点
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}