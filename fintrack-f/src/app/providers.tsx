import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from '../features/auth';
import { ApiError } from '../lib/apiClient';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <UserData>{children}</UserData>
    </AuthProvider>
  );
}

// Al cambiar de usuario cambia la "key", y React empieza con una memoria vacía.
// Así nadie ve los datos de quien usó la app antes
function UserData({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const userId = auth.status === 'signedIn' ? auth.session.user.id : 'none';

  return <QueryProvider key={userId}>{children}</QueryProvider>;
}

function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            // Un 400 o un 404 no se arregla repitiendo; una falla de red o un 500, tal vez
            retry: (attempts, error) => {
              const clientError = error instanceof ApiError && error.status < 500;
              return !clientError && attempts < 2;
            },
          },
        },
      }),
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
