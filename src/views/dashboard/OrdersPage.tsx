"use client";

import { useAuth } from '../../contexts/AuthContext'
import { useOrders } from '../../features/orders/hooks/useOrders'
import OrderItem from '../../features/orders/components/OrderItem'
import { Order } from '../../features/orders/types/order'

export default function Orders() {
    const { user } = useAuth();
    const {
        data: orders = [],
        isLoading,
        error,
    } = useOrders(String(user?.id ?? 'guest'));

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[var(--app-bg)] p-6">
                <section className="container mx-auto">
                    <p className="text-[var(--app-muted)]">Loading orders...</p>
                </section>
            </div>
        );
    }

    if (error) {
        const message = error instanceof Error ? error.message : 'Could not load orders.';
        return (
            <div className="min-h-screen bg-[var(--app-bg)] p-6">
                <section className="container mx-auto">
                    <p className="text-red-600" role="alert">{message}</p>
                </section>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--app-bg)] p-6">
            <section className='container mx-auto'>
                {/* header */}
                <header>
                    <h1 className='text-2xl font-bold'>Orders</h1>
                    <p className='text-[var(--app-muted)]' >Your simulated purchases, saved in this browser.</p>
                </header>

                {/* orders list */}
                <section className='space-y-4' aria-label='Orders list'>
                    {orders.length === 0 ? (
                        <p className="text-[var(--app-muted)]">You have no orders yet.</p>
                    ) : (
                        orders.map((order: Order) => (
                            <OrderItem key={order.id} order={order} />
                        ))
                    )}
                </section>
            </section>
        </div>
    )
}
