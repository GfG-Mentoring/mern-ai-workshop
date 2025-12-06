import { Button } from '@/components/ui/button';
import useTicketsStore, { type Ticket } from '@/lib/stores/tickets-store';
import { cn } from '@/lib/utils';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

type TicketSidebarProps = {
  ticketId: string;
  onClose: () => void;
};

export function TicketSidebar({ ticketId, onClose }: TicketSidebarProps) {
  const { tickets, updateTicketStatus } = useTicketsStore();
  const ticket = tickets.find((t) => t._id === ticketId);
  const [isUpdating, setIsUpdating] = useState<Ticket['status'] | null>(null);

  if (!ticket) {
    return (
      <aside className="flex h-full w-80 flex-col border-l border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="font-semibold text-sm">Ticket Details</h3>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <p className="text-muted-foreground text-sm">Ticket not found</p>
        </div>
      </aside>
    );
  }

  const handleStatusChange = async (newStatus: Ticket['status']) => {
    setIsUpdating(newStatus);
    await new Promise((resolve) => setTimeout(resolve, 400));
    updateTicketStatus(ticket._id, newStatus);
    setIsUpdating(null);

    const statusLabels: Record<Ticket['status'], string> = {
      open: 'open',
      in_progress: 'in progress',
      closed: 'completed',
    };

    toast.success(`Ticket marked as ${statusLabels[newStatus]}`);
  };

  return (
    <aside className="flex h-full w-80 flex-col border-l border-border bg-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-rose-500" />
          <h3 className="font-semibold text-sm">Ticket Details</h3>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Status & Priority */}
        <div className="mb-6 flex items-center justify-between">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
        </div>

        {/* Title */}
        <h4 className="mb-3 font-medium text-foreground leading-snug">
          {ticket.title}
        </h4>

        {/* Description */}
        <p className="mb-6 text-muted-foreground text-sm leading-relaxed">
          {ticket.description}
        </p>

        {/* Divider */}
        <div className="mb-6 h-px bg-border" />

        {/* Meta Info */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Created by:</span>
            <span className="font-medium text-foreground">{ticket.createdBy}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Created:</span>
            <span className="font-medium text-foreground">
              {new Date(ticket.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Updated:</span>
            <span className="font-medium text-foreground">
              {new Date(ticket.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="mb-6 h-px bg-border" />

        {/* Status Actions */}
        <div className="space-y-3">
          <h5 className="mb-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
            Update Status
          </h5>

          {ticket.status !== 'in_progress' && (
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2 border-blue-500/30 text-blue-600 hover:bg-blue-500/10 hover:text-blue-600 dark:text-blue-400"
              onClick={() => handleStatusChange('in_progress')}
              disabled={isUpdating !== null}
            >
              {isUpdating === 'in_progress' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Clock className="h-4 w-4" />
              )}
              Mark as In Progress
            </Button>
          )}

          {ticket.status !== 'closed' && (
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2 border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-600 dark:text-emerald-400"
              onClick={() => handleStatusChange('closed')}
              disabled={isUpdating !== null}
            >
              {isUpdating === 'closed' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              Mark as Completed
            </Button>
          )}

          {ticket.status === 'closed' && (
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2 border-rose-500/30 text-rose-600 hover:bg-rose-500/10 hover:text-rose-600 dark:text-rose-400"
              onClick={() => handleStatusChange('open')}
              disabled={isUpdating !== null}
            >
              {isUpdating === 'open' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              Reopen Ticket
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}

function StatusBadge({ status }: { status: Ticket['status'] }) {
  const statusConfig = {
    open: {
      label: 'Open',
      className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      icon: AlertCircle,
    },
    in_progress: {
      label: 'In Progress',
      className: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      icon: Clock,
    },
    closed: {
      label: 'Completed',
      className: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
        config.className
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: Ticket['priority'] }) {
  const priorityConfig = {
    low: {
      label: 'Low Priority',
      className: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
    },
    medium: {
      label: 'Medium Priority',
      className: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    },
    high: {
      label: 'High Priority',
      className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    },
  };

  const config = priorityConfig[priority];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        config.className
      )}
    >
      {config.label}
    </span>
  );
}

