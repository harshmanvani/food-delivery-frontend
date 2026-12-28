import { Navigate, createBrowserRouter } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout.jsx';
import { CustomerPage } from '../features/customer';
import { RestaurantPage } from '../features/restaurant';
import { RiderPage } from '../features/rider';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/customer" replace /> },
      { path: 'customer', element: <CustomerPage /> },
      { path: 'restaurant', element: <RestaurantPage /> },
      { path: 'rider', element: <RiderPage /> },
      {
        path: '*',
        element: (
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-semibold text-slate-900">Page not found</h1>
            <p className="mt-2 text-sm text-slate-600">
              Use the navigation bar above to switch between Customer, Restaurant, and Rider.
            </p>
          </section>
        ),
      },
    ],
  },
]);
