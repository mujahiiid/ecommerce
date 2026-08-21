export const getStorageKey = (userId: string | number) => {
  return `cart_${userId || "guest"}`;
};

export const getCartQueryKey = (userId: string | number) => {
  return ["cart", userId || "guest"];
};
