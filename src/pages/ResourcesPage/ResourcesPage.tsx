import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RESOURCES } from '@/data/resources';
import { TEXTBOOK_SERIES } from '@/data/textbooks';
import { Link } from 'react-router-dom';

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      <h1 className="font-serif text-3xl font-bold text-primary">リソース · 备考资源</h1>
      <p className="mt-1 text-sm text-muted-foreground">以下外部链接均经过核验，优先官方与免费资源。</p>

      <Alert className="mt-4 border-primary/30 bg-secondary/50">
        <ShieldCheck className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary">关于"真题"的说明</AlertTitle>
        <AlertDescription className="text-foreground/75">
          JLPT 完整历年真题受版权保护，官方只公开样题。本站「教材真题」是你课程考试的原题整理；「JLPT 风格练习」是按各级大纲考点新编的练习题，不是官方真题，请勿混淆。
        </AlertDescription>
      </Alert>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-primary">
          <span className="h-4 w-1 rounded bg-[#C73E3A]" />
          大学日语精品教材库（{TEXTBOOK_SERIES.length} 套系列）
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          覆盖日语专业精读与大学日语（公外 / 二外）两大方向。书名、主编、ISBN 均经出版社官网、国家出版发行信息平台或高校馆藏书目核验；未核验的分册只列系列构成，不列书号。点开卡片查看分册明细与核验出处。
        </p>
        <div className="mt-4 grid gap-3">
          {TEXTBOOK_SERIES.map((s) => (
            <Card key={s.id}>
              <CardContent className="p-5">
                <details className="group">
                  <summary className="cursor-pointer list-none">
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="font-bold">{s.name}</span>
                      {s.jpName ? <span className="text-sm text-muted-foreground">{s.jpName}</span> : null}
                      <Badge variant="secondary" className="text-xs">{s.publisher}</Badge>
                      {s.inSite ? <Badge className="text-xs">本站课程教材</Badge> : null}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.audience}</p>
                    <p className="mt-1 text-sm text-foreground/80">
                      <span className="font-medium text-primary">全系列：</span>{s.scope}
                    </p>
                    <p className="mt-0.5 text-sm text-foreground/80">
                      <span className="font-medium text-primary">难度：</span>{s.level}
                    </p>
                    <p className="mt-1 text-xs text-primary/70 group-open:hidden">▸ 展开分册明细、配套与核验出处</p>
                  </summary>
                  <div className="mt-3 border-t pt-3 text-sm">
                    <p className="text-xs text-muted-foreground">{s.editors}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-foreground/80">
                      {s.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b text-muted-foreground">
                            <th className="py-1 pr-3 font-medium">分册</th>
                            <th className="py-1 pr-3 font-medium">编者</th>
                            <th className="py-1 pr-3 font-medium">出版年</th>
                            <th className="py-1 pr-3 font-medium">ISBN</th>
                            <th className="py-1 font-medium">备注</th>
                          </tr>
                        </thead>
                        <tbody>
                          {s.volumes.map((v) => (
                            <tr key={v.name} className="border-b border-border/50 align-top">
                              <td className="py-1.5 pr-3 font-medium">{v.name}</td>
                              <td className="py-1.5 pr-3">{v.editor ?? '—'}</td>
                              <td className="py-1.5 pr-3">{v.year ?? '—'}</td>
                              <td className="py-1.5 pr-3 font-mono">{v.isbn ?? '—'}</td>
                              <td className="py-1.5">{v.note ?? '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">配套：{s.companions}</p>
                    <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                      <span className="text-muted-foreground">核验出处：</span>
                      {s.sources.map((src) =>
                        src.url ? (
                          <a key={src.label} href={src.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                            {src.label}
                          </a>
                        ) : (
                          <span key={src.label} className="text-foreground/70">{src.label}</span>
                        ),
                      )}
                    </p>
                    {s.inSite ? (
                      <Button asChild variant="outline" size="sm" className="mt-3">
                        <Link to="/textbook">进入本站教材页</Link>
                      </Button>
                    ) : null}
                  </div>
                </details>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-8 space-y-10">
        {RESOURCES.map((group) => (
          <section key={group.title}>
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-primary">
              <span className="h-4 w-1 rounded bg-[#C73E3A]" />
              {group.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{group.desc}</p>
            <div className="mt-4 grid gap-3">
              {group.items.map((r) => (
                <Card key={r.name}>
                  <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="font-bold">{r.name}</span>
                        <Badge variant={r.tag === '站内' ? 'default' : 'secondary'} className="text-xs">{r.tag}</Badge>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
                    </div>
                    {r.url ? (
                      <Button asChild variant="outline" size="sm" className="shrink-0">
                        <a href={r.url} target="_blank" rel="noopener noreferrer">
                          访问 <ExternalLink className="ml-1 h-3.5 w-3.5" />
                        </a>
                      </Button>
                    ) : r.name.includes('真题') ? (
                      <Button asChild variant="outline" size="sm" className="shrink-0">
                        <Link to="/practice">去刷题</Link>
                      </Button>
                    ) : r.name.includes('听力') ? (
                      <Button asChild variant="outline" size="sm" className="shrink-0">
                        <Link to="/listening">去练听力</Link>
                      </Button>
                    ) : (
                      <Button asChild variant="outline" size="sm" className="shrink-0">
                        <Link to="/textbook">去教材页</Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
