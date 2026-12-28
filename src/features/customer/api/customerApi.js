import { apiRequest } from '../../../lib/api.js';

export function getRestaurants() {
  return apiRequest('/restaurants');
}

export function getRestaurantMenu(restaurantId) {
  return apiRequest(`/restaurants/${restaurantId}/menu`);
}

export function placeOrder(customerId, payload) {
  return apiRequest(`/customers/${customerId}/orders`, {
    method: 'POST',
    body: payload,
  });
}
