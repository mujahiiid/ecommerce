import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../services/queryKeys';
import { readOrdersFromStorage } from './useOrders.storage';
export function useOrders(userId?: string) {
 return useQuery({queryKey: queryKeys.orders.byUser(userId), queryFn: () => readOrdersFromStorage(userId), enabled: !!userId});
}
