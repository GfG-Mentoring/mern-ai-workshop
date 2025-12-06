import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { TicketSidebar } from '@/components/ticket-sidebar';
import useArticlesStore, { type Article } from '@/lib/stores/article-store';
import {
  ArrowLeft,
  Calendar,
  Check,
  Edit3,
  Globe,
  Loader2,
  Save,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { toast } from 'sonner';

export default function ArticleViewer() {
  const { articleId } = useParams<{ articleId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const articles = useArticlesStore((state) => state.articles);
  const updateArticle = useArticlesStore((state) => state.updateArticle);
  const deleteArticle = useArticlesStore((state) => state.deleteArticle);
  const publishArticle = useArticlesStore((state) => state.publishArticle);

  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form state for editing
  const [editForm, setEditForm] = useState({
    title: '',
    content: '',
    categories: '',
    tags: '',
  });

  const article = articles.find((a) => a._id === articleId);
  const ticketId = searchParams.get('ticket');

  const handleCloseTicketSidebar = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('ticket');
    setSearchParams(newParams);
  };

  // Initialize edit form when article changes
  useEffect(() => {
    if (article) {
      setEditForm({
        title: article.title,
        content: article.content,
        categories: article.categories.join(', '),
        tags: article.tags.join(', '),
      });
    }
  }, [article]);

  if (!article) {
    return (
      <div className="flex h-full flex-col items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">
            Article not found
          </h2>
          <p className="mt-2 text-muted-foreground">
            The article you're looking for doesn't exist or has been deleted.
          </p>
          <Button
            onClick={() => navigate('/dashboard')}
            className="mt-6"
            variant="outline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    const isMissingRequired =
      !editForm.title.trim() || !editForm.content.trim();

    if (isMissingRequired) {
      toast.error('Title and content are required');
      return;
    }

    setIsSaving(true);

    // Simulate a small delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 300));

    const categories = editForm.categories
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);
    const tags = editForm.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    updateArticle(article._id, {
      title: editForm.title,
      content: editForm.content,
      categories,
      tags,
    });

    setIsSaving(false);
    setIsEditing(false);
    toast.success('Article updated successfully!');
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    deleteArticle(article._id);
    toast.success('Article deleted successfully!');
    navigate('/dashboard');
  };

  const handlePublish = async () => {
    setIsPublishing(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    publishArticle(article._id);
    setIsPublishing(false);
    toast.success('Article published successfully!');
  };

  const handleCancelEdit = () => {
    // Reset form to original values
    setEditForm({
      title: article.title,
      content: article.content,
      categories: article.categories.join(', '),
      tags: article.tags.join(', '),
    });
    setIsEditing(false);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main Article Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back
            </Button>

            {article.isPublished ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-600 text-xs dark:text-emerald-400">
                <Globe className="h-3 w-3" />
                Published
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 font-medium text-amber-600 text-xs dark:text-amber-400">
                Draft
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                >
                  <X className="mr-1.5 h-4 w-4" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  {isSaving ? (
                    <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-1.5 h-4 w-4" />
                  )}
                  Save Changes
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit3 className="mr-1.5 h-4 w-4" />
                  Edit
                </Button>

                {!article.isPublished && (
                  <Button
                    size="sm"
                    onClick={handlePublish}
                    disabled={isPublishing}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                    {isPublishing ? (
                      <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                    ) : (
                      <Check className="mr-1.5 h-4 w-4" />
                    )}
                    Publish
                  </Button>
                )}

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="mr-1.5 h-4 w-4" />
                  )}
                  Delete
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isEditing ? (
            <ArticleEditor editForm={editForm} setEditForm={setEditForm} />
          ) : (
            <ArticlePreview article={article} />
          )}
        </div>
      </div>

      {/* Ticket Sidebar */}
      {ticketId ? (
        <TicketSidebar ticketId={ticketId} onClose={handleCloseTicketSidebar} />
      ) : null}
    </div>
  );
}

// Article Preview Component
function ArticlePreview({ article }: { article: Article }) {
  return (
    <article className="mx-auto max-w-4xl px-8 py-12">
      {/* Header */}
      <header className="mb-10">
        <h1 className="mb-6 font-bold font-serif text-4xl text-foreground leading-tight tracking-tight md:text-5xl">
          {article.title}
        </h1>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
          <div className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(article.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        {/* Categories */}
        {article.categories.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.categories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary text-xs"
              >
                {category}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Divider */}
      <div className="mb-10 h-px bg-linear-to-r from-transparent via-border to-transparent" />

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {article.content.split('\n\n').map((paragraph) => (
          <p
            key={paragraph.slice(0, 50)}
            className="mb-6 text-foreground/90 leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Tags */}
      {article.tags.length > 0 && (
        <footer className="mt-12 border-border border-t pt-8">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-muted-foreground" />
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-muted px-2.5 py-1 font-medium text-muted-foreground text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </footer>
      )}

      {/* Last updated */}
      <div className="mt-8 text-muted-foreground text-xs">
        Last updated:{' '}
        {new Date(article.updatedAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </div>
    </article>
  );
}

// Article Editor Component
function ArticleEditor({
  editForm,
  setEditForm,
}: {
  editForm: {
    title: string;
    content: string;
    categories: string;
    tags: string;
  };
  setEditForm: React.Dispatch<
    React.SetStateAction<{
      title: string;
      content: string;
      categories: string;
      tags: string;
    }>
  >;
}) {
  return (
    <div className="mx-auto max-w-4xl px-8 py-12">
      <div className="space-y-8">
        {/* Title */}
        <div className="space-y-3">
          <Label htmlFor="title" className="font-medium text-sm">
            Title
          </Label>
          <Input
            id="title"
            value={editForm.title}
            onChange={(e) =>
              setEditForm((prev) => ({ ...prev, title: e.target.value }))
            }
            placeholder="Article title"
            className="font-medium text-lg"
          />
        </div>

        {/* Content */}
        <div className="space-y-3">
          <Label htmlFor="content" className="font-medium text-sm">
            Content
          </Label>
          <Textarea
            id="content"
            value={editForm.content}
            onChange={(e) =>
              setEditForm((prev) => ({ ...prev, content: e.target.value }))
            }
            placeholder="Write your article content here..."
            className="min-h-[400px] resize-y font-normal leading-relaxed"
          />
        </div>

        {/* Categories & Tags */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <Label htmlFor="categories" className="font-medium text-sm">
              Categories
            </Label>
            <Input
              id="categories"
              value={editForm.categories}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, categories: e.target.value }))
              }
              placeholder="e.g. Technology, Programming"
            />
            <p className="text-muted-foreground text-xs">
              Separate multiple categories with commas
            </p>
          </div>

          <div className="space-y-3">
            <Label htmlFor="tags" className="font-medium text-sm">
              Tags
            </Label>
            <Input
              id="tags"
              value={editForm.tags}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, tags: e.target.value }))
              }
              placeholder="e.g. react, javascript, web"
            />
            <p className="text-muted-foreground text-xs">
              Separate multiple tags with commas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
