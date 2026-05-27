'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import { DEMO_PRODUCTS, CATEGORIES } from '@/data/products';
import { SortOption } from '@/lib/types';

export default function StorePage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [sort, setSort] = useState<SortOption>('newest');

  const filtered = useMemo(() => {
    let list = [...DEMO_PRODUCTS];

    if (activeCategory !== 'Tất cả') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [search, activeCategory, sort]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-16">
        {/* Background blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-400">
            <span>⚡</span>
            <span>Kho Ứng Dụng</span>
          </div>

          {/* Title */}
          <h1 className="mb-5 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
            <span className="text-white">KHÁM PHÁ </span>
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              WEB APP
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-white/60">
            Những ứng dụng web được Chương xây dựng để giải quyết vấn đề thực tế — phong thủy, tài chính, kinh doanh và nhiều hơn nữa.
          </p>

          {/* Search */}
          <div className="relative mx-auto max-w-xl">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm kiếm app (VD: phong thủy, tài chính...)"
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-11 pr-4 text-sm text-white placeholder-white/30 backdrop-blur-sm outline-none transition focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 border-b border-white/5 bg-[#0a0a0f]/90 px-6 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Category pills */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-none rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="flex-none rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/70 outline-none cursor-pointer hover:border-white/20"
          >
            <option value="newest">Mới nhất</option>
            <option value="name">Tên A-Z</option>
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-wider text-white/40">
            Tìm thấy {filtered.length} kết quả
          </p>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="mb-4 text-6xl">🔍</span>
              <h3 className="mb-2 text-lg font-semibold text-white/70">Không tìm thấy app nào</h3>
              <p className="text-sm text-white/40">Thử tìm kiếm với từ khóa khác</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/5 px-6 py-10">
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
              C
            </div>
            <span className="text-sm font-semibold text-white/60">App.Chuong.vn</span>
          </div>
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Chương. Được xây dựng bằng Next.js & Supabase.
          </p>
        </div>
      </footer>
    </div>
  );
}
