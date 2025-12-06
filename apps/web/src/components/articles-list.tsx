import { Button } from '@/components/ui/button';
import useArticlesStore from '@/lib/stores/article-store';
import { cn } from '@/lib/utils';
import { FileText, Filter, FilterX, Newspaper, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';

type ArticlesListProps = {
  selectedId?: string;
};

const ArticlesList = ({ selectedId }: ArticlesListProps) => {
  const { articles, showDraftsOnly, setShowDraftsOnly } = useArticlesStore();
  const navigate = useNavigate();

  const filteredArticles = showDraftsOnly
    ? articles.filter((article) => !article.isPublished)
    : articles;

  return (
    <aside className="flex h-screen w-72 flex-col border-sidebar-border border-r bg-sidebar">
      {/* Header */}
      <div className="border-sidebar-border border-b px-4 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-sidebar-accent p-2">
              <Newspaper className="h-5 w-5 text-sidebar-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-sidebar-foreground text-sm tracking-tight">
                {showDraftsOnly ? 'Drafts' : 'Articles'}
              </h2>
              <p className="text-muted-foreground text-xs">
                {filteredArticles.length}{' '}
                {filteredArticles.length === 1 ? 'article' : 'articles'}
                {showDraftsOnly && ' (drafts only)'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {showDraftsOnly && (
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 shrink-0 text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                onClick={() => setShowDraftsOnly(false)}
                title="Clear draft filter"
              >
                <FilterX className="h-4 w-4" />
                <span className="sr-only">Clear filter</span>
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 shrink-0"
              onClick={() => navigate('/dashboard/article/create')}
            >
              <Plus className="h-4 w-4" />
              <span className="sr-only">Create article</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Articles List */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="space-y-1">
          {filteredArticles.map((article, index) => (
            <li key={article._id}>
              {/** biome-ignore assist/source/useSortedAttributes: <explanation> */}
              <button
                type="button"
                onClick={() => navigate(`/dashboard/articles/${article._id}`)}
                className={cn(
                  'group w-full rounded-lg px-3 py-2.5 text-left transition-all duration-150',
                  'hover:bg-sidebar-accent focus:outline-none focus:ring-2 focus:ring-sidebar-ring focus:ring-offset-1',
                  selectedId === article._id
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground/80'
                )}
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="flex items-start gap-3">
                  <FileText
                    className={cn(
                      'mt-0.5 h-4 w-4 shrink-0 transition-colors',
                      selectedId === article._id
                        ? 'text-sidebar-primary'
                        : 'text-muted-foreground group-hover:text-sidebar-primary'
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        'truncate font-medium text-sm leading-snug',
                        selectedId === article._id &&
                          'text-sidebar-accent-foreground'
                      )}
                      title={article.title}
                    >
                      {article.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {new Date(article.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                      {!article.isPublished && (
                        <span className="ml-2 inline-flex items-center rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400">
                          Draft
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {filteredArticles.length === 0 && (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <div className="mb-3 rounded-full bg-sidebar-accent p-3">
              <FileText className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-sidebar-foreground">
              {showDraftsOnly ? 'No drafts' : 'No articles yet'}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {showDraftsOnly
                ? 'All your articles are published'
                : 'Create your first article to get started'}
            </p>
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-4 py-3">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Articles App
        </p>
      </div>
    </aside>
  );
};

export default ArticlesList;
