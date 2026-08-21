import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getCartQueryKey, getStorageKey } from "./useCart.constants";
import { writeCartToStorage } from "./useCart.storage";
import { Product, CartItem } from "../../products/types/product";

interface UseCartMutationsProps {
  userId: string | number | null | undefined;
  showToast: (message: string, type: "success" | "info" | "error") => void;
}

export const useCartMutations = ({ userId, showToast }: UseCartMutationsProps) => {
  const queryClient = useQueryClient();

  const safeUserId = userId || "guest";
  const queryKey = getCartQueryKey(safeUserId);
  const storageKey = getStorageKey(safeUserId);

  
  const setCartItems = (
    updater: CartItem[] | ((prev: CartItem[] | undefined) => CartItem[])
  ) => {
    queryClient.setQueryData<CartItem[]>(queryKey, (previous = []) => {
      const nextItems =
        typeof updater === "function" ? updater(previous) : updater;

      writeCartToStorage(storageKey, nextItems);
      return nextItems;
    });
  };

  const addMutation = useMutation({
    onError: () => showToast("Could not save your cart. Check browser storage settings.", "error"),
    mutationFn: async ({ product, quantity }: { product: Product; quantity: number }) => {
      return { product, quantity };
    },
    onMutate: async ({ product, quantity }) => {
      if (!Number.isSafeInteger(quantity) || quantity < 1) throw new Error("Invalid quantity");
      await queryClient.cancelQueries({ queryKey });

      setCartItems((prev = []) => {
        const exists = prev.find((i) => i.id === product.id);
        if (exists) {
          return prev.map((i) =>
            i.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { ...product, quantity }];
      });
    },
    onSuccess: (_data, { product, quantity }) => {
      const title = (product?.title || product?.name || "").substring(0, 20);
      showToast(`Added ${quantity} ${title}...`, "success");
    },
  });

  const updateMutation = useMutation({
    onError: () => showToast("Could not save your cart. Check browser storage settings.", "error"),
    mutationFn: async ({ id, newQuantity }: { id: string | number; newQuantity: number }) => {
      return { id, newQuantity };
    },
    onMutate: async ({ id, newQuantity }) => {
      if (!Number.isSafeInteger(newQuantity) || newQuantity < 1) throw new Error("Invalid quantity");
      await queryClient.cancelQueries({ queryKey });

      setCartItems((prev = []) =>
        prev.map((i) => (i.id === id ? { ...i, quantity: newQuantity } : i))
      );
    },
  });

  const deleteMutation = useMutation({
    onError: () => showToast("Could not save your cart. Check browser storage settings.", "error"),
    mutationFn: async ({ id }: { id: string | number }) => {
      return { id };
    },
    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey });
      setCartItems((prev = []) => prev.filter((i) => i.id !== id));
    },
    onSuccess: () => {
      showToast("Item removed", "info");
    },
  });

  return {
    setCartItems,
    addMutation,
    updateMutation,
    deleteMutation,
  };
};