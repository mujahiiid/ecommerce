"use client";

import ProductCard from '../../features/products/components/ProductCard'
import { useProducts, useCategories } from '../../features/products/hooks/useProducts'
import { useProductFilters } from '../../features/products/hooks/useFilteredProducts'
import { Product } from './../../features/products/types/product';

export default function ProductsPage() {

    const { data: products = [], isLoading, error, refetch } = useProducts();
    const { data: categories = [] } = useCategories();

    const {
        searchTerm, setSearchTerm,
        selectedCategory, setSelectedCategory,
        sortBy, setSortBy,
        filteredProducts
    } = useProductFilters(products);

    const inputStyle: string = 'border border-[var(--app-border)] rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--app-ring)] bg-[var(--app-surface)]'
    const filters: string[] = ['Default', 'Price: Low to High', 'Price: High to Low', 'Name: A to Z']

    if (error) {
        return <section className="max-w-xl mx-auto p-8 my-12 border rounded-sm bg-white" role="alert"><h1 className="text-2xl font-semibold mb-3">The collection is unavailable</h1><p className="mb-4">We could not reach the product service. Your saved cart and orders are still available.</p><button className="underline" onClick={() => refetch()}>Try again</button></section>
    }
    if (isLoading) {
        return <p className='text-[var(--app-muted)]'>Loading...</p>
    }

    return (
        <div className='min-h-screen bg-[var(--app-bg)] py-8'>
            <section className='container mx-auto px-4'>
                <h1 className='font-display text-4xl md:text-5xl font-medium text-[var(--app-text)] mb-3'>The collection</h1>
                <p className='text-[var(--app-muted)] mb-8'>Quiet shapes. Considered details. A capsule of clothing, bags and accessories.</p>

                {/* serach bars */}
                <section className='bg-[var(--app-surface)] border border-[var(--app-border)] p-4 rounded-sm mb-8' aria-label='Product filters'>
                    <section className='grid md:grid-cols-3 gap-4'>
                        <input aria-label="Search products" type="search"
                            value={searchTerm}
                            placeholder='Search Products ...'
                            className={inputStyle}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <select aria-label="Filter by category" className={inputStyle}
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            {categories.map((category: string) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>

                        <select aria-label="Sort products" className={inputStyle}
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            {filters.map((filter: string) => (
                                <option key={filter} value={filter}>
                                    {filter}
                                </option>
                            ))}
                        </select>

                    </section>
                </section>

                {/*products  */}
                <section className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5' aria-label='Products list'>
                    {filteredProducts.length === 0 && <p>No products match. Try a different search or category.</p>}
                    {filteredProducts.map((product: Product, index: number) => (
                        <ProductCard key={product.id ?? product.title ?? index} product={product} />
                    ))}
                </section>

            </section>
        </div>
    )
}
