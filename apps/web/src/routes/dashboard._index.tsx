import { Button } from '@/components/ui/button';
import useArticlesStore from '@/lib/stores/article-store';
import { FileText, PenLine } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function DashboardIndex() {
  const { articles } = useArticlesStore();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col items-center justify-center p-6">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <FileText className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">
          {articles.length === 0 ? 'No articles yet' : 'Select an article'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {articles.length === 0
            ? 'Create your first article to get started'
            : 'Choose an article from the sidebar to view or edit'}
        </p>
        <Button
          className="mt-6"
          onClick={() => navigate('/dashboard/article/create')}
        >
          <PenLine className="mr-2 h-4 w-4" />
          Create Article
        </Button>
      </div>
    </div>
  );
}
