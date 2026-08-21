import Image from "next/image";
import Button from '../../../components/shared/Button';
import { useCart } from '../hooks/useCart';

import type { CartItem as CartItemModel } from '../../products/types/product';

type CartItemProps = {
  item: CartItemModel;
};

export default function CartItem({ item }: CartItemProps) {

  const { updateProduct, deleteProduct } = useCart();
  const image = item.image ?? item.img ?? item.thumbnail ?? '';

  function increase() {
    updateProduct(item.id, item.quantity + 1);
  }
  function decrease() {
    if (item.quantity > 1) {
      updateProduct(item.id, item.quantity - 1);
    } else {
      deleteProduct(item.id);
    }
  }
  function remove() {
    deleteProduct(item.id);
  }

  const lineTotal = Number(item.price || 0) * item.quantity;
  return (
    <article className="panel overflow-hidden p-4 md:p-5 flex flex-col md:flex-row gap-4 md:items-center">
      <figure className="w-full md:w-32 h-40 md:h-32 rounded-sm bg-[var(--app-surface-2)] border border-[var(--app-border)] flex items-center justify-center shrink-0 overflow-hidden">
        <Image unoptimized width={480} height={480}
          src={image}
          alt={item.title}
          className="w-full h-full object-contain p-3"
        />
      </figure>

      <section className="flex-1 min-w-0">
        <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
          <section>
            <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
              {item.title}
            </h3>
            <p className="text-gray-500 mt-1 line-clamp-2">
              {item.description}
            </p>
          </section>

          <section className="text-left lg:text-right shrink-0">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-600">
              Unit price
            </p>
            <p className="text-lg font-semibold text-gray-800">
              ${Number(item.price || 0).toFixed(2)}
            </p>
          </section>
        </header>

        <footer className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <section className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-[0.2em]">
              Quantity
            </span>
            <section className="flex items-center gap-2 rounded-sm bg-[var(--app-surface-2)] p-1 border border-[var(--app-border)]">
              <Button
                variant="secondary"
                size="md"
                aria-label="Decrease quantity" onClick={decrease}
                className="w-9 h-9 rounded-sm px-0 bg-white "
              >
                -
              </Button>
              <span className="min-w-10 text-center font-bold text-gray-800">
                {item.quantity}
              </span>
              <Button
                variant="secondary"
                size="md"
                aria-label="Increase quantity" onClick={increase}
                className="w-9 h-9 rounded-sm px-0 bg-white "
              >
                +
              </Button>
            </section>
          </section>

          <section className="flex items-center justify-between sm:justify-end gap-4">
            <section className="text-right">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-600">
                Subtotal
              </p>
              <p className="text-2xl font-bold text-[var(--app-primary)]">
                ${lineTotal.toFixed(2)}
              </p>
            </section>

            <Button
              variant="danger"
              size="md"
              onClick={remove}
              className="rounded-sm px-4"
            >
              Remove
            </Button>
          </section>
        </footer>
      </section>
    </article>
  )
}
