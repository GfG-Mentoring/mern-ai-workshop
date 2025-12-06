import ArticlesList from '@/components/articles-list';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import useArticlesStore from '@/lib/stores/article-store';
import useTicketsStore, { type Ticket } from '@/lib/stores/tickets-store';
import { cn } from '@/lib/utils';
import {
  AlertCircle,
  ChevronRight,
  Edit3,
  Loader2,
  Ticket as TicketIcon,
} from 'lucide-react';
import { useEffect } from 'react';
import { Outlet, useNavigate, useParams, useSearchParams } from 'react-router';

export default function DashboardLayout() {
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate();
  const { articleId } = useParams<{ articleId?: string }>();
  const [searchParams] = useSearchParams();
  const { getDrafts, setShowDraftsOnly, getArticleById } = useArticlesStore();
  const { getOpenTickets } = useTicketsStore();

  const drafts = getDrafts();
  const visibleDrafts = drafts.slice(0, 5);
  const hasMoreDrafts = drafts.length > 5;

  const openTickets = getOpenTickets();
  const visibleTickets = openTickets.slice(0, 5);
  const hasMoreTickets = openTickets.length > 5;

  const activeTicketId = searchParams.get('ticket');

  useEffect(() => {
    const isUnauthenticated = !session && !isPending;
    if (isUnauthenticated) {
      navigate('/login');
    }
  }, [session, isPending, navigate]);

  const handleShowMoreDrafts = () => {
    setShowDraftsOnly(true);
  };

  if (isPending) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <ArticlesList selectedId={articleId} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background">
        {/* Drafts Section */}
        {drafts.length > 0 && (
          <div className="border-b border-border bg-muted/30 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 className="h-4 w-4 text-amber-500" />
                <h2 className="font-semibold text-foreground">Your Drafts</h2>
                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                  {drafts.length}
                </span>
              </div>
              {hasMoreDrafts ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={handleShowMoreDrafts}
                >
                  Show all drafts
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : null}
            </div>

            {/* Horizontal Draft Cards */}
            <div className="flex gap-4 overflow-x-auto pb-2">
              {visibleDrafts.map((draft, index) => (
                <button
                  key={draft._id}
                  type="button"
                  onClick={() => navigate(`/dashboard/articles/${draft._id}`)}
                  className={cn(
                    'group min-w-[220px] max-w-[280px] flex-shrink-0 rounded-xl border bg-card p-4 text-left transition-all duration-200',
                    'hover:border-amber-500/50 hover:shadow-md hover:shadow-amber-500/5',
                    'focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:ring-offset-2',
                    articleId === draft._id && 'border-amber-500 bg-amber-500/5'
                  )}
                  style={{
                    animationDelay: `${index * 75}ms`,
                  }}
                >
                  <div className="mb-3 flex items-start justify-between">
                    <span className="inline-flex items-center rounded bg-amber-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Draft
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(draft.updatedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="line-clamp-2 font-medium text-sm text-card-foreground group-hover:text-foreground">
                    {draft.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                    {draft.content.slice(0, 100)}...
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {draft.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {draft.tags.length > 2 && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                        +{draft.tags.length - 2}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Open Tickets Section */}
        {openTickets.length > 0 && (
          <div className="border-b border-border bg-muted/30 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TicketIcon className="h-4 w-4 text-rose-500" />
                <h2 className="font-semibold text-foreground">Open Tickets</h2>
                <span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {openTickets.length}
                </span>
              </div>
              {hasMoreTickets ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  View all tickets
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : null}
            </div>

            {/* Horizontal Ticket Cards */}
            <div className="flex gap-4 overflow-x-auto pb-2">
              {visibleTickets.map((ticket, index) => {
                const article = getArticleById(ticket.articleId);
                return (
                  <button
                    key={ticket._id}
                    type="button"
                    onClick={() =>
                      navigate(
                        `/dashboard/articles/${ticket.articleId}?ticket=${ticket._id}`
                      )
                    }
                    className={cn(
                      'group min-w-[220px] max-w-[280px] flex-shrink-0 rounded-xl border bg-card p-4 text-left transition-all duration-200',
                      'hover:border-rose-500/50 hover:shadow-md hover:shadow-rose-500/5',
                      'focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:ring-offset-2',
                      activeTicketId === ticket._id &&
                        'border-rose-500 bg-rose-500/5'
                    )}
                    style={{
                      animationDelay: `${index * 75}ms`,
                    }}
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <TicketStatusBadge status={ticket.status} />
                      <TicketPriorityBadge priority={ticket.priority} />
                    </div>
                    <h3 className="line-clamp-2 font-medium text-sm text-card-foreground group-hover:text-foreground">
                      {ticket.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                      {ticket.description.slice(0, 80)}...
                    </p>
                    {article ? (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <AlertCircle className="h-3 w-3" />
                        <span className="truncate">{article.title}</span>
                      </div>
                    ) : null}
                    <div className="mt-2 text-xs text-muted-foreground">
                      by {ticket.createdBy} •{' '}
                      {new Date(ticket.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Route Content */}
        <Outlet />
      </main>
    </div>
  );
}

function TicketStatusBadge({ status }: { status: Ticket['status'] }) {
  const statusConfig = {
    open: {
      label: 'Open',
      className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    },
    in_progress: {
      label: 'In Progress',
      className: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    closed: {
      label: 'Closed',
      className: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded px-2 py-1 text-[10px] font-semibold uppercase tracking-wider',
        config.className
      )}
    >
      {config.label}
    </span>
  );
}

function TicketPriorityBadge({ priority }: { priority: Ticket['priority'] }) {
  const priorityConfig = {
    low: {
      label: 'Low',
      className: 'text-slate-500',
    },
    medium: {
      label: 'Medium',
      className: 'text-amber-500',
    },
    high: {
      label: 'High',
      className: 'text-rose-500',
    },
  };

  const config = priorityConfig[priority];

  return (
    <span className={cn('text-[10px] font-medium uppercase', config.className)}>
      {config.label}
    </span>
  );
}
