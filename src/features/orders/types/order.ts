import type { OrderLineItem } from '../../products/types/product';

export type Order = {
    id: string;
    date: string;
    total: number;
    status: "pending" | "shipped" | "delivered" | "cancelled";
    customerEmail: string;
    items: OrderLineItem[];
    shippingDetails?: {
        fullName: string;
        address: string;
        city: string;
        postalCode: string;
        country: string;
    };
    // userId: string;
    createdAt?: string;
    updatedAt?: string;
};