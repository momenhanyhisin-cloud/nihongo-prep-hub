import { useEffect, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, BookOpenCheck, Headphones, NotebookPen, Library, Landmark, Compass, House } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

const NAV = [
  { to: '/', label: '首页', jp: 'ホーム', icon: House },
  { to: '/practice', label: '刷真题', jp: '問題演習', icon: BookOpenCheck },
  { to: '/listening', label: '练听力', jp: '聴解', icon: Headphones },
  { to: '/grammar', label: '学语法', jp: '文法', icon: NotebookPen },
  { to: '/textbook', label: '教材', jp: '教科書', icon: Library },
  { to: '/culture', label: '日本文化', jp: '文化', icon: Landmark },
  { to: '/resources', label: '备考资源', jp: 'リソース', icon: Compass },
];

export const Layout = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="washi flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="hanko flex h-10 w-10 items-center justify-center text-xl font-bold">言</span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-bold tracking-wide text-primary">言葉学堂</span>
              <span className="block text-[11px] tracking-widest text-muted-foreground">ことば学堂 · N1–N5 日语备考</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                    isActive && 'text-primary after:absolute after:inset-x-3 after:-bottom-[1px] after:h-[2px] after:bg-[#C73E3A]',
                  )
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="打开菜单">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-serif">
                  <span className="hanko flex h-8 w-8 items-center justify-center text-base font-bold">言</span>
                  言葉学堂
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1 px-4">
                {NAV.map((n) => (
                  <NavLink
                    key={n.to}
                    to={n.to}
                    end={n.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted',
                        isActive && 'bg-secondary text-primary',
                      )
                    }
                  >
                    <n.icon className="h-4 w-4" />
                    <span>{n.label}</span>
                    <span className="ml-auto font-serif text-xs text-muted-foreground">{n.jp}</span>
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="seigaiha mt-16 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="font-serif text-lg font-bold">言葉学堂</p>
              <p className="mt-1 text-sm opacity-80">ことば がくどう · Kotoba Gakudō</p>
              <p className="mt-3 max-w-md text-xs leading-relaxed opacity-70">
                个人学习用途。教材内容整理自《新时代大学日语1》（房颖、周异夫主编，上海外语教育出版社）课程资料；
                「JLPT 风格练习」为按考试大纲新编的练习题，非官方真题；听力为浏览器语音合成。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
              {NAV.slice(1).map((n) => (
                <Link key={n.to} to={n.to} className="opacity-80 transition-opacity hover:opacity-100">
                  {n.label} <span className="font-serif text-xs opacity-70">{n.jp}</span>
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-8 border-t border-white/15 pt-4 text-center font-serif text-xs tracking-[0.3em] opacity-60">
            継続は力なり · 坚持就是力量
          </p>
        </div>
      </footer>
      <Toaster position="top-center" />
    </div>
  );
};