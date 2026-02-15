import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { DollarSign, Users, Package } from 'lucide-react';
import type { DepartmentResources } from '@/types/negotiation';

interface AllocationChartProps {
  allocation: Record<string, DepartmentResources>;
}

const COLORS = [
  'hsl(var(--primary))',
  'hsl(217, 91%, 60%)',
  'hsl(142, 71%, 45%)',
  'hsl(38, 92%, 50%)',
  'hsl(280, 65%, 60%)',
  'hsl(0, 84%, 60%)',
];

export function AllocationChart({ allocation }: AllocationChartProps) {
  const departments = Object.entries(allocation);
  
  if (departments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No allocation data to display.
      </div>
    );
  }

  // Calculate totals
  const totals = departments.reduce(
    (acc, [_, resources]) => ({
      budget: acc.budget + (resources.budget || 0),
      personnel: acc.personnel + (resources.personnel || 0),
      equipment: acc.equipment + (resources.equipment || 0),
    }),
    { budget: 0, personnel: 0, equipment: 0 }
  );

  return (
    <div className="space-y-6">
      {/* Visual representation */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium">Budget Distribution</h4>
        <div className="flex h-8 rounded-lg overflow-hidden">
          {departments.map(([name, resources], index) => {
            const percentage = totals.budget > 0 ? (resources.budget / totals.budget) * 100 : 0;
            return (
              <div
                key={name}
                className="h-full flex items-center justify-center text-xs text-white font-medium transition-all hover:opacity-80"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: COLORS[index % COLORS.length],
                  minWidth: percentage > 5 ? 'auto' : '0',
                }}
                title={`${name}: $${resources.budget?.toLocaleString()}`}
              >
                {percentage > 10 && `${percentage.toFixed(0)}%`}
              </div>
            );
          })}
        </div>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-3">
          {departments.map(([name], index) => (
            <div key={name} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: COLORS[index % COLORS.length] }} 
              />
              <span className="text-sm">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed breakdown */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {departments.map(([name, resources], index) => (
          <Card key={name} className="overflow-hidden">
            <div 
              className="h-1" 
              style={{ backgroundColor: COLORS[index % COLORS.length] }} 
            />
            <CardContent className="p-4">
              <h5 className="font-medium mb-3">{name}</h5>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <DollarSign className="w-3 h-3" /> Budget
                  </span>
                  <span className="font-medium">${resources.budget?.toLocaleString() || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Users className="w-3 h-3" /> Personnel
                  </span>
                  <span className="font-medium">{resources.personnel || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Package className="w-3 h-3" /> Equipment
                  </span>
                  <span className="font-medium">{resources.equipment || 0}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Totals */}
      <Card className="bg-muted/30">
        <CardContent className="p-4">
          <h5 className="font-medium mb-3">Total Allocation</h5>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-semibold">${totals.budget.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Budget</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">{totals.personnel}</p>
              <p className="text-xs text-muted-foreground">Personnel</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">{totals.equipment}</p>
              <p className="text-xs text-muted-foreground">Equipment</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
