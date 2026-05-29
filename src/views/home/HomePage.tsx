"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useProducts } from '../../features/products/hooks/useProducts';
import ProductCard from '../../features/products/components/ProductCard';

export default function HomePage() {
  const {data, isLoading, error, refetch} = useProducts();
  return (
    <div>
      <header className="hero editorial-hero">
        <div className="hero-copy">
          <p className="eyebrow text-neutral-300">FORME / The everyday collection</p>
          <div className="my-12 md:my-16">
            <h1 className="hero-title">Everyday.<br/><span className="text-neutral-200">Considered.</span></h1>
            <p className="text-base leading-relaxed text-neutral-300 max-w-sm mt-7 mb-8">Quiet silhouettes. Beautiful simplicity. Discover a wardrobe that feels entirely your own.</p>
            <Link href="/products" className="inline-flex items-center justify-between gap-8 bg-white text-neutral-900 px-6 py-4 text-sm font-semibold hover:bg-neutral-200 transition-colors">Explore the collection <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="eyebrow text-neutral-400">Edition 01 — A study in simplicity</p>
        </div>
        <figure className="hero-photo">
          <Image src="/catalog/tote.jpg" alt="A warm brown tote styled with a minimal white outfit" width={1000} height={1500} priority unoptimized className="hero-editorial-image" />
        </figure>
      </header>
      <p className="max-w-7xl mx-auto px-4 sm:px-6 text-xs text-[var(--app-muted)] mt-4">A fictional label and curated demo collection. Illustrative photography. No payments or deliveries.</p>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 md:pt-16 pb-10">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div><p className="eyebrow text-[var(--app-muted)] mb-3">The collection / 01</p><h2 className="font-display text-3xl md:text-4xl font-medium">The everyday edit</h2></div>
          <Link href="/products" className="text-sm font-medium border-b border-neutral-900 pb-1 whitespace-nowrap">View all products <span aria-hidden="true">↗</span></Link>
        </div>
        {isLoading && <p role="status" className="py-12 text-[var(--app-muted)]">Loading the collection...</p>}
        {error && <div role="alert" className="panel p-6"><p>The collection is unavailable right now.</p><button onClick={() => refetch()} className="underline mt-2">Try again</button></div>}
        <section aria-label="Featured products" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">{(data ?? []).slice(0,4).map(product => <ProductCard key={product.id} product={product}/>)}</section>
      </section>
    </div>
  );
}

