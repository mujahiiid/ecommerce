import { useMemo } from "react";
import { useCartQuery } from "./useCartQuery";
import { useCartMutations } from "./useCartMutations";
import { useAuth } from "../../../contexts/AuthContext";
import { useToast } from "../../../components/shared/Toast";
import { CartItem, Product } from "../../products/types/product";

export const useCart = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const userId = user?.id || "guest";
  const { data: cartItems = [], isLoading, error } = useCartQuery(userId);
  const { setCartItems, addMutation, updateMutation, deleteMutation } =
    useCartMutations({ userId, showToast });

  const addToCart = (product: Product, quantity = 1) => {
    addMutation.mutate({ product, quantity });
  };

  const updateProduct = (id: string | number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateMutation.mutate({ id, newQuantity });
  };

  const deleteProduct = (id: string | number) => {
    deleteMutation.mutate({ id });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = useMemo(
    () => cartItems.reduce((t: number, i: CartItem) => t + i.quantity, 0),
    [cartItems]
  );

  const totalCartPrice = useMemo(
    () =>
      cartItems
        .reduce((t: number, i: CartItem) => t + Number(i.price || 0) * i.quantity, 0)
        .toFixed(2),
    [cartItems]
  );

  return {
    isLoading, error,
    state: {
      cartItems,
      totalItems,
    },
    cartItems,
    totalCartPrice,
    addToCart,
    updateProduct,
    deleteProduct,
    clearCart,
  };
};