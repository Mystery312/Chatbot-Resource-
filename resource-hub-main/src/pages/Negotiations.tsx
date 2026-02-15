import { useState, useEffect, useCallback } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Play, 
  Pause, 
  Square, 
  RefreshCw, 
  Bot, 
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp
} from 'lucide-react';
import { StartNegotiationDialog } from '@/components/negotiation/StartNegotiationDialog';
import { ProposalCard } from '@/components/negotiation/ProposalCard';
import { AllocationChart } from '@/components/negotiation/AllocationChart';
import { 
  startNegotiation, 
  getNegotiationStatus, 
  executeNegotiationRound, 
  getNegotiationResult,
  cancelNegotiation,
  getDepartments,
  getResources
} from '@/services/negotiationApi';
import type { 
  Negotiation, 
  NegotiationRoundResult, 
  Department, 
  Resource,
  StartNegotiationRequest 
} from '@/types/negotiation';
import { toast } from 'sonner';

export default function Negotiations() {
  const [activeNegotiation, setActiveNegotiation] = useState<Negotiation | null>(null);
  const [currentRoundResult, setCurrentRoundResult] = useState<NegotiationRoundResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [roundHistory, setRoundHistory] = useState<NegotiationRoundResult[]>([]);

  // Load departments and resources on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [deptData, resData] = await Promise.all([
          getDepartments(),
          getResources()
        ]);
        setDepartments(deptData.departments || []);
        setResources(resData.resources || []);
      } catch (error) {
        console.error('Failed to load data:', error);
        toast.error('Failed to load departments and resources');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleStartNegotiation = async (request: StartNegotiationRequest) => {
    try {
      const negotiation = await startNegotiation(request);
      setActiveNegotiation(negotiation);
      setRoundHistory([]);
      setCurrentRoundResult(null);
      toast.success('Negotiation started successfully');
      setDialogOpen(false);
    } catch (error) {
      toast.error('Failed to start negotiation');
      console.error(error);
    }
  };

  const executeRound = useCallback(async () => {
    if (!activeNegotiation) return;
    
    try {
      const result = await executeNegotiationRound(activeNegotiation.negotiation_id);
      setCurrentRoundResult(result);
      setRoundHistory(prev => [...prev, result]);
      
      // Update negotiation status
      const status = await getNegotiationStatus(activeNegotiation.negotiation_id);
      setActiveNegotiation(status);
      
      if (status.status === 'completed') {
        const finalResult = await getNegotiationResult(activeNegotiation.negotiation_id);
        setActiveNegotiation(finalResult);
        setIsRunning(false);
        toast.success('Negotiation completed!');
      }
    } catch (error) {
      toast.error('Failed to execute round');
      setIsRunning(false);
      console.error(error);
    }
  }, [activeNegotiation]);

  // Auto-run negotiation rounds
  useEffect(() => {
    if (!isRunning || !activeNegotiation || activeNegotiation.status === 'completed') return;
    
    const interval = setInterval(() => {
      executeRound();
    }, 3000);

    return () => clearInterval(interval);
  }, [isRunning, activeNegotiation, executeRound]);

  const handleCancel = async () => {
    if (!activeNegotiation) return;
    try {
      await cancelNegotiation(activeNegotiation.negotiation_id);
      setActiveNegotiation(null);
      setIsRunning(false);
      setCurrentRoundResult(null);
      setRoundHistory([]);
      toast.info('Negotiation cancelled');
    } catch (error) {
      toast.error('Failed to cancel negotiation');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20"><CheckCircle2 className="w-3 h-3 mr-1" /> Completed</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20"><Clock className="w-3 h-3 mr-1" /> In Progress</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20"><XCircle className="w-3 h-3 mr-1" /> Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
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
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">AI Negotiations</h1>
            <p className="text-muted-foreground">Automated resource allocation through department chatbot negotiations</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} disabled={!!activeNegotiation && activeNegotiation.status === 'in_progress'}>
            <Bot className="w-4 h-4 mr-2" />
            Start New Negotiation
          </Button>
        </div>

        {/* Active Negotiation Panel */}
        {activeNegotiation && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  Negotiation #{activeNegotiation.negotiation_id.slice(-6)}
                  {getStatusBadge(activeNegotiation.status)}
                </CardTitle>
                <CardDescription>
                  Round {activeNegotiation.round} of {activeNegotiation.max_rounds || 5}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                {activeNegotiation.status === 'in_progress' && (
                  <>
                    {!isRunning ? (
                      <Button size="sm" onClick={() => setIsRunning(true)}>
                        <Play className="w-4 h-4 mr-1" /> Auto Run
                      </Button>
                    ) : (
                      <Button size="sm" variant="secondary" onClick={() => setIsRunning(false)}>
                        <Pause className="w-4 h-4 mr-1" /> Pause
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={executeRound} disabled={isRunning}>
                      <RefreshCw className="w-4 h-4 mr-1" /> Next Round
                    </Button>
                    <Button size="sm" variant="destructive" onClick={handleCancel}>
                      <Square className="w-4 h-4 mr-1" /> Cancel
                    </Button>
                  </>
                )}
                {activeNegotiation.status === 'completed' && (
                  <Button size="sm" variant="outline" onClick={() => {
                    setActiveNegotiation(null);
                    setRoundHistory([]);
                    setCurrentRoundResult(null);
                  }}>
                    Clear
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Progress 
                value={(activeNegotiation.round / (activeNegotiation.max_rounds || 5)) * 100} 
                className="mb-4"
              />
              
              <Tabs defaultValue="proposals" className="w-full">
                <TabsList>
                  <TabsTrigger value="proposals">Current Proposals</TabsTrigger>
                  <TabsTrigger value="allocation">Allocation</TabsTrigger>
                  <TabsTrigger value="history">Round History</TabsTrigger>
                  {activeNegotiation.status === 'completed' && (
                    <TabsTrigger value="results">Final Results</TabsTrigger>
                  )}
                </TabsList>
                
                <TabsContent value="proposals" className="mt-4">
                  {currentRoundResult?.proposals && currentRoundResult.proposals.length > 0 ? (
                    <div className="grid gap-3 md:grid-cols-2">
                      {currentRoundResult.proposals.map((proposal, i) => (
                        <ProposalCard key={i} proposal={proposal} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">
                      No proposals in current round. Click "Next Round" to generate proposals.
                    </p>
                  )}
                </TabsContent>
                
                <TabsContent value="allocation" className="mt-4">
                  <AllocationChart 
                    allocation={activeNegotiation.current_allocation || currentRoundResult?.updated_allocation || {}} 
                  />
                </TabsContent>
                
                <TabsContent value="history" className="mt-4">
                  {roundHistory.length > 0 ? (
                    <div className="space-y-4">
                      {roundHistory.map((round, i) => (
                        <Card key={i} className="bg-muted/30">
                          <CardHeader className="py-3">
                            <CardTitle className="text-sm">Round {round.round}</CardTitle>
                          </CardHeader>
                          <CardContent className="py-2">
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-muted-foreground">
                                {round.proposals.length} proposals
                              </span>
                              <span className="text-green-600">
                                {round.accepted_proposals?.length || 0} accepted
                              </span>
                              <span className="text-red-600">
                                {round.rejected_proposals?.length || 0} rejected
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">
                      No rounds executed yet.
                    </p>
                  )}
                </TabsContent>
                
                {activeNegotiation.status === 'completed' && (
                  <TabsContent value="results" className="mt-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      {/* Satisfaction Scores */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Satisfaction Scores
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {activeNegotiation.satisfaction_scores && 
                            Object.entries(activeNegotiation.satisfaction_scores).map(([dept, score]) => (
                              <div key={dept} className="flex items-center justify-between py-2">
                                <span className="text-sm">{dept}</span>
                                <div className="flex items-center gap-2">
                                  <Progress value={score * 100} className="w-24 h-2" />
                                  <span className="text-sm font-medium">{(score * 100).toFixed(0)}%</span>
                                </div>
                              </div>
                            ))
                          }
                        </CardContent>
                      </Card>
                      
                      {/* Optimization Metrics */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Optimization Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {activeNegotiation.optimization_metrics && (
                            <>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Resource Utilization</span>
                                <span className="font-medium">
                                  {(activeNegotiation.optimization_metrics.resource_utilization * 100).toFixed(1)}%
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Conflict Resolution</span>
                                <span className="font-medium">
                                  {(activeNegotiation.optimization_metrics.conflict_resolution_rate * 100).toFixed(1)}%
                                </span>
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                    
                    {/* Final Allocation */}
                    <div className="mt-4">
                      <h3 className="text-sm font-medium mb-3">Final Allocation</h3>
                      <AllocationChart allocation={activeNegotiation.final_allocation || {}} />
                    </div>
                  </TabsContent>
                )}
              </Tabs>
            </CardContent>
          </Card>
        )}

        {/* No Active Negotiation State */}
        {!activeNegotiation && (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bot className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No Active Negotiation</h3>
              <p className="text-muted-foreground text-center mb-4 max-w-md">
                Start a new negotiation to have AI-powered department chatbots automatically 
                negotiate and optimize resource allocation across your organization.
              </p>
              <Button onClick={() => setDialogOpen(true)}>
                <Play className="w-4 h-4 mr-2" />
                Start Negotiation
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Department Chatbots Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Department Chatbots</CardTitle>
            <CardDescription>AI agents representing each department in negotiations</CardDescription>
          </CardHeader>
          <CardContent>
            {departments.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {departments.map((dept) => (
                  <div key={dept.department_id} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{dept.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Priority: {dept.priority_level} | Budget: ${dept.current_resources?.budget?.toLocaleString() || 0}
                      </p>
                    </div>
                    {dept.satisfaction_score !== undefined && (
                      <Badge variant="outline">
                        {(dept.satisfaction_score * 100).toFixed(0)}%
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No departments found. Add departments to start negotiations.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <StartNegotiationDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        departments={departments}
        resources={resources}
        onStart={handleStartNegotiation}
      />
    </AppLayout>
  );
}
