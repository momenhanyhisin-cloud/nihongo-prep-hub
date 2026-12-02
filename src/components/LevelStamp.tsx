import { cn } from '@/lib/utils';

/** 朱红判子风级别印章 */
export default function LevelStamp({
  level,
  size = 'md',
  className,
}: {
  level: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'hanko inline-flex shrink-0 items-center justify-center font-bold',
        size === 'sm' && 'h-8 w-8 rounded text-sm',
        size === 'md' && 'h-12 w-12 rounded-md text-lg',
        size === 'lg' && 'h-16 w-16 rounded-lg text-2xl',
        className,
      )}
    >
      {level}
    </span>
  );
}