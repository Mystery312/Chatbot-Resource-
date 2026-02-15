import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Pencil, Trash2, Bot, Building2 } from 'lucide-react';
import { 
  getDepartments, 
  createDepartment, 
  updateDepartment, 
  deleteDepartment,
  registerChatbot 
} from '@/services/negotiationApi';
import type { Department, Chatbot } from '@/types/negotiation';
import { toast } from 'sonner';

const defaultFormData = {
  name: '',
  priority_level: 1,
  base_budget: 0,
  current_resources: { budget: 0, personnel: 0, equipment: 0 },
  head_chatbot_id: '',
  negotiation_strategy: 'collaborative' as 'collaborative' | 'competitive' | 'balanced',
};

export default function Departments() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [formData, setFormData] = useState(defaultFormData);

  const loadDepartments = async () => {
    try {
      const data = await getDepartments();
      setDepartments(data.departments || []);
    } catch (error) {
      toast.error('Failed to load departments');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleOpenDialog = (dept?: Department) => {
    if (dept) {
      setEditingDept(dept);
      setFormData({
        name: dept.name,
        priority_level: dept.priority_level,
        base_budget: dept.base_budget,
        current_resources: dept.current_resources || { budget: 0, personnel: 0, equipment: 0 },
        head_chatbot_id: dept.head_chatbot_id || '',
        negotiation_strategy: 'collaborative',
      });
    } else {
      setEditingDept(null);
      setFormData(defaultFormData);
    }
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const chatbotId = `chatbot-${formData.name.toLowerCase().replace(/\s+/g, '-')}`;
      
      if (editingDept) {
        await updateDepartment(editingDept.department_id, {
          name: formData.name,
          priority_level: formData.priority_level,
          base_budget: formData.base_budget,
        });
        toast.success('Department updated successfully');
      } else {
        const newDept = await createDepartment({
          name: formData.name,
          head_chatbot_id: chatbotId,
          priority_level: formData.priority_level,
          base_budget: formData.base_budget,
          current_resources: formData.current_resources,
        });
        
        // Auto-register chatbot for new department
        await registerChatbot({
          chatbot_id: chatbotId,
          department_id: newDept.department_id,
          negotiation_strategy: formData.negotiation_strategy,
          parameters: {
            patience_threshold: 0.7,
            flexibility_score: 0.8,
          },
        });
        
        toast.success('Department and chatbot created successfully');
      }
      
      setDialogOpen(false);
      loadDepartments();
    } catch (error) {
      toast.error('Failed to save department');
      console.error(error);
    }
  };

  const handleDelete = async (deptId: string) => {
    if (!confirm('Are you sure you want to delete this department?')) return;
    try {
      await deleteDepartment(deptId);
      toast.success('Department deleted');
      loadDepartments();
    } catch (error) {
      toast.error('Failed to delete department');
    }
  };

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Departments</h1>
            <p className="text-muted-foreground">Manage departments and their AI negotiation chatbots</p>
          </div>
          <Button onClick={() => handleOpenDialog()}>
            <Plus className="w-4 h-4 mr-2" />
            Add Department
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Base Budget</TableHead>
                  <TableHead>Resources</TableHead>
                  <TableHead>Chatbot</TableHead>
                  <TableHead>Satisfaction</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      No departments found. Click "Add Department" to create one.
                    </TableCell>
                  </TableRow>
                ) : (
                  departments.map((dept) => (
                    <TableRow key={dept.department_id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{dept.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">Level {dept.priority_level}</Badge>
                      </TableCell>
                      <TableCell>${dept.base_budget?.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="text-xs text-muted-foreground">
                          <div>Budget: ${dept.current_resources?.budget?.toLocaleString() || 0}</div>
                          <div>Personnel: {dept.current_resources?.personnel || 0}</div>
                          <div>Equipment: {dept.current_resources?.equipment || 0}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Bot className="w-3 h-3 text-primary" />
                          <span className="text-xs">{dept.head_chatbot_id || 'Not assigned'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {dept.satisfaction_score !== undefined ? (
                          <Badge 
                            variant={dept.satisfaction_score >= 0.8 ? 'default' : 'secondary'}
                            className={dept.satisfaction_score >= 0.8 ? 'bg-green-500/10 text-green-600' : ''}
                          >
                            {(dept.satisfaction_score * 100).toFixed(0)}%
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground text-xs">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" onClick={() => handleOpenDialog(dept)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => handleDelete(dept.department_id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingDept ? 'Edit Department' : 'Add Department'}</DialogTitle>
            <DialogDescription>
              {editingDept 
                ? 'Update department details' 
                : 'Create a new department with an AI negotiation chatbot'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Department Name</Label>
              <Input 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Engineering"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Priority Level</Label>
                <Select 
                  value={formData.priority_level.toString()}
                  onValueChange={(v) => setFormData({ ...formData, priority_level: parseInt(v) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Highest</SelectItem>
                    <SelectItem value="2">2 - High</SelectItem>
                    <SelectItem value="3">3 - Medium</SelectItem>
                    <SelectItem value="4">4 - Low</SelectItem>
                    <SelectItem value="5">5 - Lowest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Base Budget ($)</Label>
                <Input 
                  type="number"
                  value={formData.base_budget}
                  onChange={(e) => setFormData({ ...formData, base_budget: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            {!editingDept && (
              <>
                <div className="border-t pt-4">
                  <h4 className="text-sm font-medium mb-3">Current Resources</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <Label className="text-xs">Budget ($)</Label>
                      <Input 
                        type="number"
                        value={formData.current_resources.budget}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          current_resources: { ...formData.current_resources, budget: parseInt(e.target.value) || 0 }
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Personnel</Label>
                      <Input 
                        type="number"
                        value={formData.current_resources.personnel}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          current_resources: { ...formData.current_resources, personnel: parseInt(e.target.value) || 0 }
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Equipment</Label>
                      <Input 
                        type="number"
                        value={formData.current_resources.equipment}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          current_resources: { ...formData.current_resources, equipment: parseInt(e.target.value) || 0 }
                        })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Chatbot Negotiation Strategy</Label>
                  <Select 
                    value={formData.negotiation_strategy}
                    onValueChange={(v: 'collaborative' | 'competitive' | 'balanced') => 
                      setFormData({ ...formData, negotiation_strategy: v })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="collaborative">Collaborative</SelectItem>
                      <SelectItem value="competitive">Competitive</SelectItem>
                      <SelectItem value="balanced">Balanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={!formData.name}>
              {editingDept ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
