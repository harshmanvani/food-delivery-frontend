export default function MenuList({
  restaurantName,
  items,
  cart,
  onAdd,
  onUpdateQuantity,
  isLoading,
  error,
}) {
  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading menu...</p>;
  }

  if (error) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {error}
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No menu items available for {restaurantName}.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {items.map((item) => {
        const cartEntry = cart.find((c) => c.menuItemId === item.id);
        const qtyInCart = cartEntry ? cartEntry.quantity : 0;

        return (
          <li
            key={item.id}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-slate-900">{item.name}</span>
                {!item.available && (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                    Unavailable
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600">
                ₹{Number(item.price).toFixed(2)}
              </p>
            </div>

            {!item.available ? (
              <button
                type="button"
                disabled
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-400"
              >
                Unavailable
              </button>
            ) : qtyInCart === 0 ? (
              <button
                type="button"
                onClick={() => onAdd(item)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
              >
                Add
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, -1)}
                  aria-label={`Decrease ${item.name} quantity`}
                  className="h-7 w-7 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  −
                </button>
                <span className="w-5 text-center text-sm font-semibold">
                  {qtyInCart}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, 1)}
                  aria-label={`Increase ${item.name} quantity`}
                  className="h-7 w-7 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
