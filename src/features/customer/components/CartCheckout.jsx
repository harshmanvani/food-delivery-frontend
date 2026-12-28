import { useState } from 'react';
import { placeOrder } from '../api/customerApi.js';

export default function CartCheckout({
  restaurant,
  cart,
  onUpdateQuantity,
  onClearCart,
  onOrderPlaced,
}) {
  const [customerId, setCustomerId] = useState('1');
  const [deliveryAddress, setDeliveryAddress] = useState('MG Road, Bengaluru');
  const [deliveryLatitude, setDeliveryLatitude] = useState('12.9716');
  const [deliveryLongitude, setDeliveryLongitude] = useState('77.5946');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  async function handleSubmit(event) {
    event.preventDefault();
    if (!restaurant || cart.length === 0) return;

    setError('');
    setIsSubmitting(true);

    try {
      const payload = {
        restaurantId: restaurant.id,
        deliveryAddress: deliveryAddress.trim(),
        deliveryLatitude: Number(deliveryLatitude),
        deliveryLongitude: Number(deliveryLongitude),
        items: cart.map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
        })),
      };

      const result = await placeOrder(Number(customerId), payload);
      onOrderPlaced({ customerId: Number(customerId), ...result });
      onClearCart();
    } catch (err) {
      setError(err.message || 'Could not place order.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Your Cart</h2>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            Clear
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">
          Add items from the menu to start your order.
        </p>
      ) : (
        <>
          <p className="mt-1 text-xs text-slate-500">
            From <span className="font-medium text-slate-700">{restaurant?.name}</span>
          </p>

          <ul className="mt-4 divide-y divide-slate-100">
            {cart.map((item) => (
              <li
                key={item.menuItemId}
                className="flex items-center justify-between gap-2 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    ₹{(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.menuItemId, -1)}
                    aria-label={`Decrease ${item.name} quantity`}
                    className="h-6 w-6 rounded border border-slate-300 text-xs font-medium hover:bg-slate-100"
                  >
                    −
                  </button>
                  <span className="w-4 text-center text-xs font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.menuItemId, 1)}
                    aria-label={`Increase ${item.name} quantity`}
                    className="h-6 w-6 rounded border border-slate-300 text-xs font-medium hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-sm font-semibold text-slate-900">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3 border-t border-slate-200 pt-4">
            <label className="block">
              <span className="text-xs font-medium text-slate-700">Customer ID</span>
              <input
                type="number"
                min="1"
                required
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-slate-900 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-700">Delivery Address</span>
              <input
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-slate-900 focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Latitude</span>
                <input
                  type="number"
                  step="any"
                  required
                  value={deliveryLatitude}
                  onChange={(e) => setDeliveryLatitude(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700">Longitude</span>
                <input
                  type="number"
                  step="any"
                  required
                  value={deliveryLongitude}
                  onChange={(e) => setDeliveryLongitude(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </label>
            </div>

            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Placing order...' : 'Place Order'}
            </button>
          </form>
        </>
      )}
    </aside>
  );
}
