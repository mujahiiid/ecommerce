import type { Order } from '../orders/types/order';

type CheckoutActions = {
  save: (order: Order) => void | Promise<void>;
  clearCart: () => void;
  success: (cartCleared: boolean) => void;
  failure: () => void;
};

// This synchronous lock protects the interval before React renders a disabled button.
export function createCheckoutSubmission() {
  let pending = false;
  let completed = false;
  return {
    async submit(order: Order, actions: CheckoutActions) {
      if (pending || completed) return;
      pending = true;
      try {
        await actions.save(order);
      } catch {
        pending = false;
        actions.failure();
        return;
      }
      completed = true;
      let cartCleared = true;
      try { actions.clearCart(); } catch { cartCleared = false; }
      pending = false;
      actions.success(cartCleared);
    },
    get pending() { return pending; },
    get completed() { return completed; },
  };
}
