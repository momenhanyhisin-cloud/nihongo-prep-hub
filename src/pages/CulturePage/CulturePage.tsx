import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CULTURE } from '@/data/culture';
import type { ICulture } from '@/data/types';
import { IMAGES } from '@/assets/images';

export default function CulturePage() {
  const [current, setCurrent] = useState<ICulture | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="font-serif text-3xl font-bold text-primary">文化 · 风土人情</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        语言的一半在语言之外。六个专题，每篇附关键词汇表——读文化，也在积累 JLPT 阅读的背景知识。
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CULTURE.map((c) => (
          <Card
            key={c.id}
            className="cursor-pointer overflow-hidden transition-shadow hover:shadow-lg"
            onClick={() => setCurrent(c)}
          >
            <Image src={IMAGES[c.img]} alt={c.cnTitle} className="aspect-[4/3] w-full object-cover" />
            <CardContent className="p-5">
              <p className="flex items-baseline gap-2">
                <span className="font-serif text-xl font-bold text-primary">{c.title}</span>
                <span className="text-xs text-muted-foreground">{c.kana} · <span className="italic">{c.romaji}</span></span>
              </p>
              <p className="mt-1 text-sm font-medium">{c.cnTitle}</p>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{c.intro}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={current !== null} onOpenChange={(o) => !o && setCurrent(null)}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-hidden p-0">
          {current && (
            <ScrollArea className="max-h-[85vh]">
              <Image src={IMAGES[current.img]} alt={current.cnTitle} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl">
                    {current.title}
                    <span className="ml-2 text-sm font-normal text-muted-foreground">
                      {current.kana} · <span className="italic">{current.romaji}</span>
                    </span>
                  </DialogTitle>
                  <DialogDescription>{current.cnTitle}</DialogDescription>
                </DialogHeader>
                <p className="mt-4 text-sm leading-relaxed text-foreground/85">{current.intro}</p>
                <div className="mt-5 space-y-5">
                  {current.sections.map((s, i) => (
                    <section key={i}>
                      <h3 className="flex items-center gap-2 font-serif font-bold text-primary">
                        <span className="h-3 w-1 rounded bg-[#C73E3A]" />
                        {s.h}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/85">{s.p}</p>
                    </section>
                  ))}
                </div>
                <div className="mt-6 rounded-lg border bg-muted/30 p-4">
                  <p className="mb-2 font-serif text-sm font-bold text-[#C73E3A]">关键词汇 · キーワード</p>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>词</TableHead>
                        <TableHead>假名</TableHead>
                        <TableHead>罗马音</TableHead>
                        <TableHead>中文</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {current.words.map((w, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-serif font-medium">{w.jp}</TableCell>
                          <TableCell className="text-muted-foreground">{w.kana}</TableCell>
                          <TableCell className="text-xs italic text-muted-foreground">{w.romaji}</TableCell>
                          <TableCell>{w.cn}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}