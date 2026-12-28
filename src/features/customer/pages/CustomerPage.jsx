import { useEffect, useState } from 'react';
import { getRestaurantMenu, getRestaurants } from '../api/customerApi.js';
import CartCheckout from '../components/CartCheckout.jsx';
import MenuList from '../components/MenuList.jsx';
import RestaurantList from '../components/RestaurantList.jsx';

export default function CustomerPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [restaurantsLoading, setRestaurantsLoading] = useState(true);
  const [restaurantsError, setRestaurantsError] = useState('');

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [menuError, setMenuError] = useState('');

  const [cart, setCart] = useState([]);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadRestaurants() {
      setRestaurantsLoading(true);
      setRestaurantsError('');
      try {
        const data = await getRestaurants();
        if (!cancelled) {
          setRestaurants(data);
          if (data.length > 0) {
            setSelectedRestaurant(data[0]);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setRestaurantsError(err.message || 'Could not load restaurants.');
        }
      } finally {
        if (!cancelled) {
          setRestaurantsLoading(false);
        }
      }
    }

    loadRestaurants();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedRestaurant) return;
    let cancelled = false;

    async function loadMenu() {
      setMenuLoading(true);
      setMenuError('');
      try {
        const data = await getRestaurantMenu(selectedRestaurant.id);
        if (!cancelled) {
          setMenuItems(data);
        }
      } catch (err) {
        if (!cancelled) {
          setMenuError(err.message || 'Could not load menu.');
          setMenuItems([]);
        }
      } finally {
        if (!cancelled) {
          setMenuLoading(false);
        }
      }
    }

    loadMenu();
    return () => {
      cancelled = true;
    };
  }, [selectedRestaurant]);

  function handleSelectRestaurant(restaurant) {
    if (selectedRestaurant && restaurant.id === selectedRestaurant.id) return;

    if (cart.length > 0) {
      const confirmed = window.confirm(
        `Switching to ${restaurant.name} will clear your current cart. Continue?`
      );
      if (!confirmed) return;
      setCart([]);
    }

    setSelectedRestaurant(restaurant);
  }

  function handleAddToCart(item) {
    setPlacedOrder(null);
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
        },
      ];
    });
  }

  function handleUpdateQuantity(menuItemId, delta) {
    setCart((prev) =>
      prev
        .map((c) =>
          c.menuItemId === menuItemId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }

  function handleClearCart() {
    setCart([]);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Restaurants</h1>
        <p className="mt-1 text-sm text-slate-600">
          Pick a restaurant to browse its menu and add items to your cart.
        </p>
        <div className="mt-4">
          <RestaurantList
            restaurants={restaurants}
            selectedRestaurantId={selectedRestaurant?.id}
            onSelect={handleSelectRestaurant}
            isLoading={restaurantsLoading}
            error={restaurantsError}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">
            {selectedRestaurant ? `${selectedRestaurant.name} Menu` : 'Menu'}
          </h2>
          <div className="mt-3">
            {selectedRestaurant ? (
              <MenuList
                restaurantName={selectedRestaurant.name}
                items={menuItems}
                cart={cart}
                onAdd={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                isLoading={menuLoading}
                error={menuError}
              />
            ) : (
              <p className="text-sm text-slate-500">
                Select a restaurant to view its menu.
              </p>
            )}
          </div>
        </section>

        <CartCheckout
          restaurant={selectedRestaurant}
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onClearCart={handleClearCart}
          onOrderPlaced={setPlacedOrder}
        />
      </div>

      {placedOrder && (
        <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="text-base font-semibold text-emerald-900">
            Order Placed
          </h2>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-sm text-emerald-900 sm:grid-cols-3">
            <div>
              <dt className="text-emerald-700">Order ID</dt>
              <dd className="font-semibold">#{placedOrder.orderId}</dd>
            </div>
            <div>
              <dt className="text-emerald-700">Status</dt>
              <dd className="font-semibold">{placedOrder.status}</dd>
            </div>
            <div>
              <dt className="text-emerald-700">Total</dt>
              <dd className="font-semibold">₹{placedOrder.totalAmount}</dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}
