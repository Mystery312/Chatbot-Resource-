import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, DollarSign, Users, Package } from 'lucide-react';
import type { Proposal } from '@/types/negotiation';

interface ProposalCardProps {
  proposal: Proposal;
  status?: 'pending' | 'accepted' | 'rejected';
}

const resourceIcons: Record<string, React.ReactNode> = {
  budget: <DollarSign className="w-3 h-3" />,
  personnel: <Users className="w-3 h-3" />,
  equipment: <Package className="w-3 h-3" />,
};

export function ProposalCard({ proposal, status = 'pending' }: ProposalCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'accepted':
        return 'border-green-500/30 bg-green-500/5';
      case 'rejected':
        return 'border-red-500/30 bg-red-500/5';
      default:
        return 'border-border';
    }
  };

  const formatAmount = (type: string, amount: number) => {
    if (type === 'budget') {
      return `$${amount.toLocaleString()}`;
    }
    return amount.toString();
  };

  return (
    <Card className={`transition-colors ${getStatusColor()}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="outline" className="font-medium">
            {proposal.from_department}
          </Badge>
          <ArrowRight className="w-4 h-4 text-muted-foreground" />
          <Badge variant="outline" className="font-medium">
            {proposal.to_department}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            {resourceIcons[proposal.resource_type] || null}
            <span className="ml-1 capitalize">{proposal.resource_type}</span>
          </Badge>
          <span className="font-semibold">
            {formatAmount(proposal.resource_type, proposal.amount)}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground">{proposal.reason}</p>
        
        {status !== 'pending' && (
          <Badge 
            variant={status === 'accepted' ? 'default' : 'destructive'} 
            className="mt-3"
          >
            {status === 'accepted' ? 'Accepted' : 'Rejected'}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}
