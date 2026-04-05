"use client";
import Image from "next/image";

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Button from '../../../components/shared/Button'
import { useAuth } from '../../../contexts/AuthContext'
import { useToast } from '../../../components/shared/Toast'
import { useCart } from '../../cart/hooks/useCart'
import type { Product } from '../types/product'

export default function ProductCard({product}: {product: Product}) {
    const router = useRouter();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const { addToCart } = useCart();
    const image = product.image ?? product.images?.[0] ?? '/product-placeholder.svg'

    const handleAddToCart = (selectedProduct: Product) => {
        if (!isAuthenticated) {
            showToast('Please login to add items to cart', 'warning');
            router.push(`/login?from=${encodeURIComponent(`/products/${selectedProduct.id}`)}`);
            return;
        }

        addToCart(selectedProduct, 1);
    };

    return (
        <article className='product-card'>
            <Link href={`/products/${product.id}`}>
                <figure className='product-image'>
                <Image unoptimized width={480} height={480} loading="lazy" src={image}
                    alt={product.title}
                    className='w-full h-full object-cover' />
                </figure>
            </Link>

            <section className='product-card-body'>
                <span className='eyebrow text-[var(--app-muted)] mb-3'>
                    {product.category}
                </span>
                <Link href={`/products/${product.id}`}>
                    <h3 className='product-card-title line-clamp-2 text-[var(--app-text)] hover:underline underline-offset-4'>
                        {product.title}
                    </h3>
                </Link>



                <footer className="mt-auto pt-5">
                    <span className='text-lg font-semibold tracking-tight text-neutral-900'>
                        ${product.price.toFixed(2)}
                    </span>
                    <Button 
                        variant="primary" 
                        size="md" 
                        fullWidth
                        className='mt-4'
                        onClick={() => handleAddToCart(product)}
                    >
                        Add to Cart
                    </Button>
                </footer>
            </section>
        </article>
    )
}
