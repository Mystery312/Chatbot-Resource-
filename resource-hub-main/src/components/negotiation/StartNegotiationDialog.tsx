import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, DollarSign, Users, Package } from 'lucide-react';
import type { Department, Resource, StartNegotiationRequest, NegotiationDepartment } from '@/types/negotiation';

interface StartNegotiationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  departments: Department[];
  resources: Resource[];
  onStart: (request: StartNegotiationRequest) => void;
}

export function StartNegotiationDialog({
  open,
  onOpenChange,
  departments,
  resources,
  onStart,
}: StartNegotiationDialogProps) {
  const [selectedDepts, setSelectedDepts] = useState<string[]>([]);
  const [maxRounds, setMaxRounds] = useState(5);
  const [resourcePool, setResourcePool] = useState({
    budget: 500000,
    personnel: 100,
    equipment: 50,
  });
  const [requiredResources, setRequiredResources] = useState<Record<string, { budget: number; personnel: number; equipment: number }>>({});

  const toggleDepartment = (deptId: string) => {
    setSelectedDepts(prev => 
      prev.includes(deptId) 
        ? prev.filter(id => id !== deptId)
        : [...prev, deptId]
    );
  };

  const updateRequired = (deptId: string, field: string, value: number) => {
    setRequiredResources(prev => ({
      ...prev,
      [deptId]: {
        ...prev[deptId],
        [field]: value,
      }
    }));
  };

  const handleStart = () => {
    const selectedDepartments = departments.filter(d => selectedDepts.includes(d.department_id));
    
    const negotiationDepts: NegotiationDepartment[] = selectedDepartments.map(dept => ({
      name: dept.name,
      head: dept.head_chatbot_id || `chatbot-${dept.name.toLowerCase()}`,
      current_resources: dept.current_resources || { budget: 0, personnel: 0, equipment: 0 },
      required_resources: requiredResources[dept.department_id] || {
        budget: (dept.current_resources?.budget || 0) * 1.2,
        personnel: Math.ceil((dept.current_resources?.personnel || 0) * 1.2),
        equipment: Math.ceil((dept.current_resources?.equipment || 0) * 1.2),
      },
    }));

    onStart({
      departments: negotiationDepts,
      max_rounds: maxRounds,
      resource_pool: resourcePool,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5" />
            Start New Negotiation
          </DialogTitle>
          <DialogDescription>
            Configure the AI-powered negotiation between department chatbots
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6">
            {/* Resource Pool Configuration */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Resource Pool</h3>
              <p className="text-xs text-muted-foreground">Total resources available for allocation</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label className="text-xs flex items-center gap-1">
                    <DollarSign className="w-3 h-3" /> Budget
                  </Label>
                  <Input
                    type="number"
                    value={resourcePool.budget}
                    onChange={(e) => setResourcePool({ ...resourcePool, budget: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs flex items-center gap-1">
                    <Users className="w-3 h-3" /> Personnel
                  </Label>
                  <Input
                    type="number"
                    value={resourcePool.personnel}
                    onChange={(e) => setResourcePool({ ...resourcePool, personnel: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs flex items-center gap-1">
                    <Package className="w-3 h-3" /> Equipment
                  </Label>
                  <Input
                    type="number"
                    value={resourcePool.equipment}
                    onChange={(e) => setResourcePool({ ...resourcePool, equipment: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
            </div>

            {/* Max Rounds */}
            <div className="space-y-2">
              <Label>Maximum Negotiation Rounds</Label>
              <Input
                type="number"
                min={1}
                max={20}
                value={maxRounds}
                onChange={(e) => setMaxRounds(parseInt(e.target.value) || 5)}
                className="w-32"
              />
            </div>

            {/* Department Selection */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Select Departments</h3>
              <p className="text-xs text-muted-foreground">Choose which departments will participate in the negotiation</p>
              
              {departments.length > 0 ? (
                <div className="space-y-3">
                  {departments.map((dept) => (
                    <div 
                      key={dept.department_id} 
                      className={`p-3 rounded-lg border transition-colors ${
                        selectedDepts.includes(dept.department_id) 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Checkbox
                          checked={selectedDepts.includes(dept.department_id)}
                          onCheckedChange={() => toggleDepartment(dept.department_id)}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{dept.name}</span>
                            <Badge variant="outline" className="text-xs">Priority {dept.priority_level}</Badge>
                          </div>
                          
                          <div className="text-xs text-muted-foreground mb-2">
                            Current: ${dept.current_resources?.budget?.toLocaleString() || 0} budget, 
                            {dept.current_resources?.personnel || 0} personnel, 
                            {dept.current_resources?.equipment || 0} equipment
                          </div>
                          
                          {selectedDepts.includes(dept.department_id) && (
                            <div className="grid grid-cols-3 gap-2 mt-3">
                              <div className="space-y-1">
                                <Label className="text-xs">Required Budget</Label>
                                <Input
                                  type="number"
                                  size={1}
                                  className="h-8 text-sm"
                                  value={requiredResources[dept.department_id]?.budget ?? Math.ceil((dept.current_resources?.budget || 0) * 1.2)}
                                  onChange={(e) => updateRequired(dept.department_id, 'budget', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">Required Personnel</Label>
                                <Input
                                  type="number"
                                  size={1}
                                  className="h-8 text-sm"
                                  value={requiredResources[dept.department_id]?.personnel ?? Math.ceil((dept.current_resources?.personnel || 0) * 1.2)}
                                  onChange={(e) => updateRequired(dept.department_id, 'personnel', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">Required Equipment</Label>
                                <Input
                                  type="number"
                                  size={1}
                                  className="h-8 text-sm"
                                  value={requiredResources[dept.department_id]?.equipment ?? Math.ceil((dept.current_resources?.equipment || 0) * 1.2)}
                                  onChange={(e) => updateRequired(dept.department_id, 'equipment', parseInt(e.target.value) || 0)}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-4">
                  No departments available. Create departments first.
                </p>
              )}
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button 
            onClick={handleStart} 
            disabled={selectedDepts.length < 2}
          >
            Start Negotiation ({selectedDepts.length} departments)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
