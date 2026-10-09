import Image from "next/image";

import Heading from '../../../components/shared/Heading'
import OrderHeader from './OrderHeader'
import type { Order } from '../types/order'

export default function OrderItem({ order }: { order?: Order }) {
    const formatMoney = (value: number | string | undefined) => {
        const amount = Number(value);
        return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
    };
    if (!order) {
        return (
            <section className='p-6 bg-white rounded-lg shadow text-center text-gray-500'>
                No order data available.
            </section>
        );
    }
    return (
        <article className='panel p-6'>
            <OrderHeader order={order} />
            {/* items */}
            <Heading level="h3" className="mb-4">
                Items ({order.items.length})
            </Heading>
            <ul className='space-y-4'>
                {order.items.map((item) => {
                    return (
                        <li
                            key={item.id}
                            className='flex items-center gap-4 p-3 bg-[var(--app-surface-2)] rounded-lg'
                        >
                            <figure className="w-16 h-16 bg-white rounded overflow-hidden">
                                <Image unoptimized width={480} height={480}
                                    src={item.image || "/product-placeholder.svg"}
                                    alt={item.title}
                                    className="w-full h-full object-contain"
                                />
                            </figure>
                            <section className="flex-1">
                                <p className="font-medium text-gray-800 line-clamp-1">
                                    {item.title}
                                </p>
                                <p className="text-sm text-gray-600">
                                    Qty: {item.quantity} × ${formatMoney(item.price)}
                                </p>
                            </section>
                            <aside className="text-right">
                                <p className="font-semibold text-gray-800">
                                    ${formatMoney(item.price * item.quantity)}
                                </p>
                            </aside>
                        </li>
                    )
                })}
            </ul>

        </article>
    )
}
