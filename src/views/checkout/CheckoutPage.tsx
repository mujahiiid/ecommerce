"use client";
import Image from "next/image";

import { useRef, useState } from 'react'
import { useFormik } from 'formik';
import FormInput from '../../components/shared/FormInput';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation'
import Button from '../../components/shared/Button'
import Heading from '../../components/shared/Heading'
import Container from '../../components/shared/Container'
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../features/cart/hooks/useCart';
import { useToast } from '../../components/shared/Toast';

import { queryKeys } from '../../services/queryKeys';
import { readOrdersFromStorage, writeOrdersToStorage } from '../../features/orders/hooks/useOrders.storage';
import { Order } from '../../features/orders/types/order';
import { createCheckoutSubmission } from '../../features/checkout/submitCheckout';
import { checkoutSchema } from '../../features/checkout/schema';

type CheckoutFormValues = {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
};

export default function Checkout() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const { cartItems, totalCartPrice, clearCart, isLoading, error } = useCart();
    const { showToast } = useToast();

    const submission = useRef(createCheckoutSubmission());
    const [pending, setPending] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [completed, setCompleted] = useState(false);

    const formik = useFormik<CheckoutFormValues>({
        initialValues: {
            fullName: '',
            email: '',
            address: '',
            city: '',
            postalCode: '',
            country: ''
        },
        validationSchema:checkoutSchema,
        onSubmit: async (values) => {
            if (submission.current.pending || submission.current.completed || !user || isLoading || error || !cartItems.length) return;
            setPending(true);
            setSubmitError('');
            const newOrder: Order = { 
                id: crypto.randomUUID(),
                date: new Date().toISOString(),
                total: Number(totalCartPrice),
                status: "pending",
                customerEmail: values.email,
                items: cartItems,
                shippingDetails: {
                    fullName: values.fullName,
                    address: values.address,
                    city: values.city,
                    postalCode: values.postalCode,
                    country: values.country,
                },
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            await submission.current.submit(newOrder, {
                save: order => writeOrdersToStorage(String(user.id), [order, ...readOrdersFromStorage(String(user.id))]),
                clearCart,
                success: cartCleared => {
                    setCompleted(true);
                    queryClient.invalidateQueries({ queryKey: queryKeys.orders.byUser(String(user.id)) });
                    showToast(cartCleared ? 'Demo order saved.' : 'Order saved. Cart could not be cleared; do not submit it again.', cartCleared ? 'success' : 'warning');
                    router.replace('/orders');
                },
                failure: () => {
                    setSubmitError('Could not save your order. Your cart is unchanged. Check browser storage and try again.');
                    showToast('Order was not saved. You can retry.', 'error');
                },
            });
            setPending(false);
        },
    })
    if (completed) return <Container><p role="status">Your demo order was saved.</p><Button onClick={() => router.replace("/orders")}>View orders</Button></Container>;
    if (isLoading) return <p role="status">Loading your cart…</p>;
    if (error) return <p role="alert">{error.message}</p>;
    if (!cartItems.length) return <Container><Heading level="h1">Your cart is empty</Heading><Button onClick={() => router.push('/products')}>Browse products</Button></Container>;

    return (
        <Container size="lg">
            <Heading level="h1" className="mb-6">
                Checkout
            </Heading>
            <div className='grid lg:grid-cols-3 gap-8'>
                {/* left form */}
                <section className='lg:col-span-2 space-y-6'>
                    <form onSubmit={formik.handleSubmit} noValidate>
                        {submitError && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-4 text-rose-800">{submitError}</p>}
                        <section className='panel p-6'>
                            <Heading level="h2" className='mb-4'>
                                Shipping Information
                            </Heading>
                            <section className='grid md:grid-cols-2 gap-4'>

                                <FormInput
                                    id="fullName"
                                    label="Full Name"
                                    name="fullName"
                                    formik={formik}
                                    colSpan="md:col-span-2"
                                    placeholder="Enter your full name"
                                />

                                <FormInput
                                    id="email"
                                    label="Email"
                                    name="email"
                                    type="email"
                                    formik={formik}
                                    bg="bg-[var(--app-surface-2)]"
                                    colSpan="md:col-span-2"
                                    placeholder="Enter your email"
                                />

                                <FormInput
                                    id="address"
                                    label="Address"
                                    name="address"
                                    formik={formik}
                                    colSpan="md:col-span-2"
                                    placeholder="Enter your address"
                                />

                                <FormInput
                                    id="city"
                                    label="City"
                                    name="city"
                                    formik={formik}
                                    placeholder="City"
                                />

                                <FormInput
                                    id="postalCode"
                                    label="Postal Code"
                                    name="postalCode"
                                    formik={formik}
                                    placeholder="Postal Code"
                                />

                                <FormInput
                                    id="country"
                                    label="Country"
                                    name="country"
                                    formik={formik}
                                    colSpan="md:col-span-2"
                                    placeholder="Country"
                                />

                            </section>
                        </section>

                        <p className="my-6 text-sm">Demo checkout only. No payment is taken and nothing is shipped. Use fictional shipping information.</p>
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            fullWidth
                        isLoading={pending}
                        disabled={pending}
                        >
                            Place demo order
                        </Button>
                    </form>
                </section>
                {/* ===== RIGHT: ORDER SUMMARY ===== */}
                <aside className="lg:col-span-1">
                    <section className="panel p-6 sticky top-24">
                        <Heading level="h2" className="mb-6">
                            Order Summary
                        </Heading>

                        <ul className="space-y-3 mb-6 max-h-64 overflow-y-auto" aria-label="Order items">
                            {cartItems.map((item: Order['items'][number]) => (
                                <li key={item.id} className="flex gap-3">
                                    <Image unoptimized width={480} height={480}
                                        src={item.image ?? item.img ?? item.thumbnail ?? ''}
                                        alt={item.title}
                                        className="w-16 h-16 object-contain"
                                    />
                                    <section>
                                        <p className="text-sm font-medium line-clamp-2">
                                            {item.title}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Qty: {item.quantity} × ${item.price}
                                        </p>
                                    </section>
                                </li>
                            ))}
                        </ul>

                        <footer className="border-t pt-4 space-y-3">
                            <p className="flex justify-between">
                                <span>Subtotal</span>
                                <span className="font-semibold">${totalCartPrice}</span>
                            </p>

                            <p className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span className="text-[var(--app-primary)] text-2xl">${totalCartPrice}</span>
                            </p>
                        </footer>
                    </section>
                </aside>

            </div>
        </Container>
    )
}