import { Product } from '@/lib/types';

const BADGE_CONFIG = {
  free: { label: 'Miễn phí', className: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' },
  premium: { label: 'Trả phí', className: 'bg-amber-500/20 text-amber-400 border border-amber-500/30' },
  coming_soon: { label: 'Sắp ra mắt', className: 'bg-slate-500/20 text-slate-400 border border-slate-500/30' },
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const badge = BADGE_CONFIG[product.badge];
  const isDisabled = product.badge === 'coming_soon';

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/10">
      {/* Card image / preview area */}
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${product.color_from}33, ${product.color_to}33)`,
        }}
      >
        {/* Gradient orb */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `radial-gradient(ellipse at 50% 50%, ${product.color_from}66, transparent 70%)`,
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(${product.color_from}44 1px, transparent 1px), linear-gradient(90deg, ${product.color_from}44 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        {/* Icon */}
        <span className="relative z-10 text-6xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
          {product.icon}
        </span>

        {/* Badge */}
        <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${badge.className}`}>
          {badge.label}
        </span>

        {/* Featured star */}
        {product.is_featured && (
          <span className="absolute left-3 top-3 rounded-full bg-indigo-500/20 border border-indigo-500/30 px-2.5 py-1 text-xs font-semibold text-indigo-400">
            ⭐ Nổi bật
          </span>
        )}
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category */}
        <span className="mb-2 text-xs font-medium tracking-wide text-indigo-400/80 uppercase">
          {product.category}
        </span>

        {/* Name */}
        <h3 className="mb-2 text-base font-bold text-white leading-snug">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mb-4 flex-1 text-sm leading-relaxed text-white/60">
          {product.description}
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-white/50"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={isDisabled ? undefined : product.app_url}
          target={isDisabled ? undefined : '_blank'}
          rel="noopener noreferrer"
          className={`flex w-full items-center justify-center rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 ${
            isDisabled
              ? 'cursor-not-allowed bg-white/5 text-white/30'
              : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/30'
          }`}
          aria-disabled={isDisabled}
        >
          {isDisabled ? 'Sắp ra mắt' : 'Dùng ngay →'}
        </a>
      </div>
    </div>
  );
}
