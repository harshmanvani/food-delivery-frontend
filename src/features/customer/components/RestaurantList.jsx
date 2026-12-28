export default function RestaurantList({
  restaurants,
  selectedRestaurantId,
  onSelect,
  isLoading,
  error,
}) {
  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading restaurants...</p>;
  }

  if (error) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {error}
      </p>
    );
  }

  if (restaurants.length === 0) {
    return <p className="text-sm text-slate-500">No restaurants found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {restaurants.map((restaurant) => {
        const isSelected = restaurant.id === selectedRestaurantId;

        return (
          <button
            key={restaurant.id}
            type="button"
            onClick={() => onSelect(restaurant)}
            className={`rounded-xl border p-4 text-left transition-colors ${
              isSelected
                ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-semibold">{restaurant.name}</span>
              <span
                className={`text-xs ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                #{restaurant.id}
              </span>
            </div>
            <p
              className={`mt-1 text-xs ${
                isSelected ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {Number(restaurant.latitude).toFixed(4)},{' '}
              {Number(restaurant.longitude).toFixed(4)}
            </p>
          </button>
        );
      })}
    </div>
  );
}
