'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import api from '@/lib/api';
import { useEffect } from 'react';
import { getSocket } from '@/lib/socket';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { Activity, Database, Clock, TrendingUp } from 'lucide-react';
import { EmptyState } from '@/components/empty-state';

export default function DashboardPage() {
  const queryClient = useQueryClient();

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['metrics', 'summary'],
    queryFn: async () => {
      const response = await api.get('/metrics/summary');
      return response.data;
    },
  });

  const { data: recentMetrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['metrics', 'recent'],
    queryFn: async () => {
      const response = await api.get('/metrics?limit=10');
      return response.data;
    },
  });

  useEffect(() => {
    const socket = getSocket();
    if (socket) {
      socket.on('metric:update', (data: any) => {
        if (data.type === 'metric:created') {
          queryClient.invalidateQueries({ queryKey: ['metrics'] });
          toast.success(`New metric: ${data.data.name}`);
        }
      });

      return () => {
        socket.off('metric:update');
      };
    }
  }, [queryClient]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Overview of your metrics and analytics</p>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Metrics</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-2xl font-bold">{summary?.total || 0}</div>
            )}
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-2xl font-bold">
                {summary?.average?.toFixed(2) || '0.00'}
              </div>
            )}
            <p className="text-xs text-muted-foreground">Across all metrics</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sum</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-2xl font-bold">{summary?.sum?.toFixed(2) || '0.00'}</div>
            )}
            <p className="text-xs text-muted-foreground">Cumulative value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Updated</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-2xl font-bold">Now</div>
            )}
            <p className="text-xs text-muted-foreground">Real-time updates</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Metrics</CardTitle>
          <CardDescription>Latest metrics added to your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          {metricsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {recentMetrics?.data?.length > 0 ? (
                recentMetrics.data.map((metric: any) => (
                  <div
                    key={metric.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{metric.name}</p>
                      <p className="text-sm text-gray-500">
                        {metric.dataSource?.name || 'Unknown source'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{metric.value}</p>
                      <p className="text-sm text-gray-500">{metric.unit || 'units'}</p>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No metrics yet"
                  description="Create your first metric to see your dashboard come alive."
                  primaryActionLabel="Go to Metrics"
                  primaryActionHref="/metrics"
                />
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
