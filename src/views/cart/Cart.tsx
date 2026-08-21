"use client";

import { useRouter } from 'next/navigation';
import Container from '../../components/shared/Container';
import Heading from '../../components/shared/Heading';
import Button from '../../components/shared/Button';
import { useCart } from '../../features/cart/hooks/useCart';
import CartItem from '../../features/cart/components/CartItem';
import { CartItem as CartItemType } from '../../features/products/types/product';

export default function Cart() {
  const { cartItems, totalCartPrice, isLoading, error } = useCart();
  const router = useRouter();

  if (isLoading) return <p role="status">Loading cart…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  if (!cartItems || cartItems.length === 0) {
    return (
      <Container className="flex items-center justify-center min-h-[calc(100vh-5rem)]" padding="p-4">
        <section className="w-full max-w-2xl mx-auto panel p-8 md:p-12 text-center flex flex-col items-center">
          <p className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--app-surface-2)] text-4xl border border-[var(--app-border)]" aria-hidden="true">
            ＋
          </p>
          <Heading level='h2' className='mb-3'>Your cart is empty</Heading>
          <p className="text-gray-500 mb-8 text-lg">
            Go add some products to see them here.
          </p>
          <Button variant="primary" size="lg" onClick={() => router.push('/products')}>
            Browse Products
          </Button>
        </section>
      </Container>
    );
  }

  const totalItems = cartItems.reduce((sum: number, item: CartItemType) => sum + item.quantity, 0);
  return (
    <Container className="py-8 px-4" padding="py-8 px-4">
      <header className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <section>
          <Heading level='h1' className='mb-2'>
            Cart Items
          </Heading>
          <p className="text-gray-600">
            {totalItems} item{totalItems === 1 ? '' : 's'} ready for checkout.
          </p>
        </section>

        <Button variant="secondary" size="md" onClick={() => router.push('/products')}>
          Continue Shopping
        </Button>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
        <section className="space-y-4" aria-label="Cart items">
          {cartItems.map((item: CartItemType) => (
            <CartItem key={item.id} item={item} />
          ))}
        </section>

        <aside className="panel p-6 lg:sticky lg:top-24">
          <Heading level='h3' className='mb-6'>Order Summary</Heading>

          <section className="space-y-4 text-gray-600">
            <p className="flex items-center justify-between">
              <span>Items</span>
              <span className="font-semibold text-gray-800">{totalItems}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-gray-800">Not shipped (demo)</span>
            </p>
            <hr className="h-px bg-gray-200 my-2 border-0" />
            <p className="flex items-center justify-between">
              <span className="text-lg font-semibold text-gray-800">Total</span>
              <span className="text-3xl font-bold text-[var(--app-primary)]">${totalCartPrice}</span>
            </p>
          </section>

          <Button
            onClick={() => router.push('/checkout')}
            variant="primary"
            size="lg"
            fullWidth
            className="mt-8"
          >
            Checkout
          </Button>
        </aside>
      </section>

    </Container>

  )
}
