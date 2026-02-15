import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  PieChart, 
  RefreshCw, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Package,
  History
} from 'lucide-react';
import { AllocationChart } from '@/components/negotiation/AllocationChart';
import { 
  getCurrentAllocation, 
  getAllocationHistory, 
  getDepartments,
  getResources 
} from '@/services/negotiationApi';
import type { CurrentAllocation, AllocationRecord, Department, Resource } from '@/types/negotiation';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function Allocations() {
  const [currentAllocation, setCurrentAllocation] = useState<CurrentAllocation | null>(null);
  const [allocationHistory, setAllocationHistory] = useState<AllocationRecord[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [current, history, depts, res] = await Promise.all([
        getCurrentAllocation().catch(() => null),
        getAllocationHistory({ limit: 20 }).catch(() => ({ allocations: [] })),
        getDepartments().catch(() => ({ departments: [] })),
        getResources().catch(() => ({ resources: [] })),
      ]);
      
      setCurrentAllocation(current);
      setAllocationHistory(history.allocations || []);
      setDepartments(depts.departments || []);
      setResources(res.resources || []);
    } catch (error) {
      console.error('Failed to load allocation data:', error);
      toast.error('Failed to load allocation data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const calculateTotals = () => {
    if (!currentAllocation?.allocations) return { budget: 0, personnel: 0, equipment: 0 };
    return Object.values(currentAllocation.allocations).reduce(
      (acc, alloc) => ({
        budget: acc.budget + (alloc.budget || 0),
        personnel: acc.personnel + (alloc.personnel || 0),
        equipment: acc.equipment + (alloc.equipment || 0),
      }),
      { budget: 0, personnel: 0, equipment: 0 }
    );
  };

  const totals = calculateTotals();

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Resource Allocations</h1>
            <p className="text-muted-foreground">Current and historical resource distribution across departments</p>
          </div>
          <Button variant="outline" onClick={loadData}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget Allocated</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">${totals.budget.toLocaleString()}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Personnel Allocated</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{totals.personnel}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Equipment Allocated</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{totals.equipment}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Utilization Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">
                {currentAllocation?.total_utilization 
                  ? `${(currentAllocation.total_utilization * 100).toFixed(1)}%` 
                  : 'N/A'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="current" className="w-full">
          <TabsList>
            <TabsTrigger value="current" className="flex items-center gap-2">
              <PieChart className="w-4 h-4" />
              Current Allocation
            </TabsTrigger>
            <TabsTrigger value="breakdown" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Department Breakdown
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              History
            </TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Resource Pool
            </TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Allocation Distribution</CardTitle>
                <CardDescription>
                  {currentAllocation?.allocation_date 
                    ? `Last updated: ${format(new Date(currentAllocation.allocation_date), 'PPpp')}`
                    : 'Current resource allocation across all departments'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {currentAllocation?.allocations && Object.keys(currentAllocation.allocations).length > 0 ? (
                  <AllocationChart allocation={currentAllocation.allocations} />
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <PieChart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No allocation data available yet.</p>
                    <p className="text-sm mt-2">Start a negotiation to allocate resources.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="breakdown" className="mt-4">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Department</TableHead>
                      <TableHead className="text-right">Budget</TableHead>
                      <TableHead className="text-right">Personnel</TableHead>
                      <TableHead className="text-right">Equipment</TableHead>
                      <TableHead className="text-right">% of Total Budget</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentAllocation?.allocations && Object.entries(currentAllocation.allocations).length > 0 ? (
                      Object.entries(currentAllocation.allocations).map(([dept, alloc]) => (
                        <TableRow key={dept}>
                          <TableCell className="font-medium">{dept}</TableCell>
                          <TableCell className="text-right">${alloc.budget?.toLocaleString() || 0}</TableCell>
                          <TableCell className="text-right">{alloc.personnel || 0}</TableCell>
                          <TableCell className="text-right">{alloc.equipment || 0}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant="outline">
                              {totals.budget > 0 
                                ? `${((alloc.budget / totals.budget) * 100).toFixed(1)}%` 
                                : '0%'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                          No department allocations found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Allocation History</CardTitle>
                <CardDescription>Past allocation records from negotiations</CardDescription>
              </CardHeader>
              <CardContent>
                {allocationHistory.length > 0 ? (
                  <div className="space-y-3">
                    {allocationHistory.map((record) => (
                      <div key={record.allocation_id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Allocation #{record.allocation_id.slice(-6)}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(record.timestamp), 'PPpp')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{record.triggered_by}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {Object.keys(record.allocation_data).length} departments
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No allocation history available.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Resource Pool</CardTitle>
                <CardDescription>Available resources for allocation</CardDescription>
              </CardHeader>
              <CardContent>
                {resources.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Resource Type</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead className="text-right">Total Available</TableHead>
                        <TableHead className="text-right">Allocated</TableHead>
                        <TableHead className="text-right">Remaining</TableHead>
                        <TableHead className="text-right">Usage</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {resources.map((res) => (
                        <TableRow key={res.resource_id}>
                          <TableCell className="font-medium capitalize">{res.resource_type}</TableCell>
                          <TableCell>{res.unit}</TableCell>
                          <TableCell className="text-right">{res.total_available.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{res.allocated.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{res.remaining.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            <Badge 
                              variant={res.allocated / res.total_available > 0.9 ? 'destructive' : 'outline'}
                            >
                              {((res.allocated / res.total_available) * 100).toFixed(1)}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No resource types configured. Add resources to the pool.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
