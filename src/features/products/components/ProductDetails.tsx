"use client";
import Image from "next/image";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProduct } from '../hooks/useProducts';
import { useToast } from '../../../components/shared/Toast';
import Button from '../../../components/shared/Button';
import Heading from '../../../components/shared/Heading';
import Container from '../../../components/shared/Container';
import { useAuth } from '../../../contexts/AuthContext';
import { useCart } from '../../cart/hooks/useCart';

type ProductDetailsProps = {
  productId: string;
};

export default function ProductDetails({ productId }: ProductDetailsProps) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const { data: product, isLoading, error } = useProduct(productId);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      showToast('Please login to add items to cart', 'warning');
      router.push(`/login?from=${encodeURIComponent(`/products/${productId}`)}`);
      return;
    }

    if (product) {
      addToCart(product, quantity);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <section className="text-center">
          <p className="animate-spin rounded-full h-16 w-16 border-t-4 border-[var(--app-primary)] mx-auto mb-4" aria-hidden="true"></p>
          <p className="text-gray-600">Loading product...</p>
        </section>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <section className="text-center">

          <p className="text-xl text-red-500 mb-4">❌ {error.message || 'Product not found'}</p>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--app-bg)] py-8">
      <Container size="lg">
        {/* Back Button */}
        <Button
          variant="secondary"
          size="md"
          onClick={() => router.push('/products')}
          className="mb-6"
        >
          Back to Products
        </Button>

        {/* Product Details */}
        <article className='panel overflow-hidden'>
          <section className="grid md:grid-cols-2 gap-8 lg:gap-14 p-5 md:p-8">
            {/* Product Image */}
            <figure className="flex items-center justify-center bg-[var(--app-surface-2)] overflow-hidden">
              <Image unoptimized width={480} height={480}
                src={product?.image || "/product-placeholder.svg"}
                alt={product?.title || "Product"}
                className="w-full aspect-[3/4] object-cover"
              />
            </figure>

            {/* Product Info */}
            <section className="flex flex-col">
              {/* Category */}
              <span className="eyebrow text-[var(--app-muted)] w-fit mb-4">
                {product?.category}
              </span>

              {/* Title */}
              <Heading level="h1" className="mb-4">
                {product?.title}
              </Heading>

              {/* Price */}
              <p className="text-3xl font-medium tracking-tight text-[var(--app-primary)] mb-6">
                ${product?.price.toFixed(2)}
              </p>

              {/* Description */}
              <section className="mb-6">
                <Heading level="h3" className="mb-2">
                  Description
                </Heading>
                <p className="text-gray-600 leading-relaxed">
                  {product?.description}
                </p>
              </section>

              <p className="text-xs text-[var(--app-muted)] mb-6">Concept piece · Illustrative stock photography. This demo does not sell or ship products.</p>

              {/* Quantity Selector */}
              <section className="mb-6">
                <label className="font-semibold text-lg mb-2 block">
                  Quantity
                </label>
                <section className="flex items-center gap-3">
                  <Button
                    variant="secondary"
                    size="md"
                    aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 px-2"
                  >
                    -
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="secondary"
                    size="md"
                    aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 px-2"
                  >
                    +
                  </Button>
                </section>
              </section>

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                fullWidth
              >
                Add to Cart
              </Button>
            </section>
          </section>
        </article>
      </Container>
    </div>
  );
}
