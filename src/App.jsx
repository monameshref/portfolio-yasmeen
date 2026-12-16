import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layouts/Layout';
import { LanguageContextProvider } from './context/LanguageContext.jsx';
import ThemeContextProvider from './context/ThemeContext';
import Home from './pages/Home/Home';
import NotFound from './pages/NotFound/NotFound';
import LoadingPage from './components/LoadingPage/LoadingPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const router = createBrowserRouter([
  { path: '/admin', lazy: async () => ({ Component: (await import('./admin/Admin')).default }) },
  { path: "", element: <Layout />, children: [
    { path: "", element: <Home />, handle: { titleKey: "Home" } },
    { path: "*", element: <NotFound />, handle: { titleKey: "NotFound" } },
  ]},
]);

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeContextProvider>
        <LanguageContextProvider>
          <RouterProvider router={router} fallbackElement={<LoadingPage />} />
        </LanguageContextProvider>
      </ThemeContextProvider>
    </QueryClientProvider>
  );
}
