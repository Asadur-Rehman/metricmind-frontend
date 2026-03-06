'use client';

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { useState } from 'react';
import { toast } from 'sonner';
import { toAppError } from '@/lib/error';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => {
            const appErr = toAppError(error, 'Could not load data');
            toast.error(appErr.title, { description: appErr.message });
          },
        }),
        mutationCache: new MutationCache({
          onError: (error) => {
            const appErr = toAppError(error, 'Action failed');
            toast.error(appErr.title, { description: appErr.message });
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            refetchOnWindowFocus: false,
            retry: 1,
          },
          mutations: {
            retry: 0,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster richColors closeButton />
    </QueryClientProvider>
  );
}
