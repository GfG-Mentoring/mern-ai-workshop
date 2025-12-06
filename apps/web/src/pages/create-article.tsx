import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { authClient } from '@/lib/auth-client';
import useArticlesStore from '@/lib/stores/article-store';
import { useForm } from '@tanstack/react-form';
import { toast } from 'sonner';
import z from 'zod';

function CreateArticle() {
  const { data: session } = authClient.useSession();
  const addArticle = useArticlesStore((state) => state.addArticle);

  const form = useForm({
    defaultValues: {
      title: '',
      content: '',
      categories: '',
      tags: '',
    },
    onSubmit: ({ value }) => {
      const categories = value.categories
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
      const tags = value.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      addArticle({
        title: value.title,
        content: value.content,
        author: session?.user?.name || 'Anonymous',
        categories,
        tags,
      });

      toast.success('Article created successfully!');
      form.reset();
    },
    validators: {
      onSubmit: z.object({
        title: z.string().min(3, 'Title must be at least 3 characters'),
        content: z.string().min(10, 'Content must be at least 10 characters'),
        categories: z.string(),
        tags: z.string(),
      }),
    },
  });

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl">
      <h1 className="mb-6 font-bold text-2xl">Create Article</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-6"
      >
        <form.Field name="title">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name}>Title</Label>
              <Input
                id={field.name}
                name={field.name}
                placeholder="Enter article title"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors.map((error) => (
                <p key={String(error)} className="text-red-500 text-sm">
                  {String(error)}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="content">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name}>Content</Label>
              <Textarea
                id={field.name}
                name={field.name}
                placeholder="Write your article content here..."
                className="min-h-[200px]"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors.map((error) => (
                <p key={String(error)} className="text-red-500 text-sm">
                  {String(error)}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="categories">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name}>Categories</Label>
              <Input
                id={field.name}
                name={field.name}
                placeholder="e.g. Technology, Programming (comma separated)"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              <p className="text-muted-foreground text-xs">
                Separate multiple categories with commas
              </p>
            </div>
          )}
        </form.Field>

        <form.Field name="tags">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name}>Tags</Label>
              <Input
                id={field.name}
                name={field.name}
                placeholder="e.g. react, javascript, web (comma separated)"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              <p className="text-muted-foreground text-xs">
                Separate multiple tags with commas
              </p>
            </div>
          )}
        </form.Field>

        <form.Subscribe>
          {(state) => (
            <Button
              type="submit"
              className="w-full"
              disabled={!state.canSubmit || state.isSubmitting}
            >
              {state.isSubmitting ? 'Creating...' : 'Create Article'}
            </Button>
          )}
        </form.Subscribe>
      </form>
    </div>
  );
}

export default CreateArticle;
