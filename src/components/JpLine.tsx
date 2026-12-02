import { cn } from '@/lib/utils';
import type { IExample } from '@/data/types';

/** 日语例句四层展示：原文 / 假名 / 罗马音 / 中文 */
export default function JpLine({
  ex,
  size = 'md',
  className,
}: {
  ex: IExample;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div className={cn('space-y-0.5', className)}>
      <p className={cn('font-serif font-semibold text-foreground', size === 'md' ? 'text-base' : 'text-sm')}>{ex.jp}</p>
      <p className={cn('text-muted-foreground', size === 'md' ? 'text-sm' : 'text-xs')}>{ex.kana}</p>
      <p className={cn('italic tracking-wide text-muted-foreground/80', size === 'md' ? 'text-xs' : 'text-[11px]')}>{ex.romaji}</p>
      <p className={cn('text-foreground/80', size === 'md' ? 'text-sm' : 'text-xs')}>{ex.cn}</p>
    </div>
  );
}