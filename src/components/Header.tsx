'use client';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/30">
            C
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-wide text-white">CHUONG</span>
            <span className="text-[10px] font-medium tracking-widest text-indigo-400">WEB APPS</span>
          </div>
        </a>

        {/* Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <a href="/" className="text-sm font-medium text-white/70 transition hover:text-white">
            Kho App
          </a>
          <a href="#" className="text-sm font-medium text-white/70 transition hover:text-white">
            Blog
          </a>
          <a href="#" className="text-sm font-medium text-white/70 transition hover:text-white">
            Về Chương
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#"
          className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500"
        >
          Liên hệ
        </a>
      </div>
    </header>
  );
}
