import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RESOURCES } from '@/data/resources';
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