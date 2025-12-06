import { create } from 'zustand';

export type Article = {
  _id: string;
  title: string;
  content: string;
  author: string;
  categories: string[];
  tags: string[];

  createdAt: Date;
  updatedAt: Date;
  isPublished: boolean;
  isArchived: boolean;
};

type ArticlesStore = {
  articles: Article[];
  showDraftsOnly: boolean;
  addArticle: (article: Partial<Article>) => void;
  updateArticle: (id: string, updates: Partial<Article>) => void;
  deleteArticle: (id: string) => void;
  publishArticle: (id: string) => void;
  getArticleById: (id: string) => Article | undefined;
  setShowDraftsOnly: (show: boolean) => void;
  getDrafts: () => Article[];
};

const useArticlesStore = create<ArticlesStore>((set, get) => ({
  showDraftsOnly: false,
  articles: [
    {
      _id: 'd4e8368c-c021-419e-a95b-576a526a8020',
      title: 'React is a library for building user interfaces',
      content:
        'ext.js is an open-source JavaScript framework that is built on top of React, a popular JavaScript library for building user interfaces. It is primarily used for building web applications, and it is often described as a React framework for server-rendered or statically generated applications. Next.js provides a set of tools and conventions to streamline the development of React-based web applications, making it easier to build fast, performant, and scalable websites.\n\nProvides additional features that enable you to build production-ready applications. These features include routing, optimized rendering, data fetching, bundling, compiling, and more.\n\nYou don’t need to install additional packages as Next.js provides everything you need. Opinions and conventions should be followed to implement these features.',
      author: 'Shikhar Singh',
      categories: ['Technology', 'Programming'],
      tags: ['React', 'JS', 'TS'],
      createdAt: new Date('2025-12-06T14:07:34.247Z'),
      updatedAt: new Date('2025-12-06T14:07:34.247Z'),
      isPublished: false,
      isArchived: false,
    },
    {
      _id: 'd4e8368c-c021-419e-a95b-576a526a8021',
      title: 'Beginners guide to react and NextJs',
      content:
        'ext.js is an open-source JavaScript framework that is built on top of React, a popular JavaScript library for building user interfaces. It is primarily used for building web applications, and it is often described as a React framework for server-rendered or statically generated applications. Next.js provides a set of tools and conventions to streamline the development of React-based web applications, making it easier to build fast, performant, and scalable websites.\n\nProvides additional features that enable you to build production-ready applications. These features include routing, optimized rendering, data fetching, bundling, compiling, and more.\n\nYou don’t need to install additional packages as Next.js provides everything you need. Opinions and conventions should be followed to implement these features.',
      author: 'Shikhar Singh',
      categories: ['Technology', 'Programming'],
      tags: ['React', 'JS', 'TS'],
      createdAt: new Date('2025-12-06T14:07:34.247Z'),
      updatedAt: new Date('2025-12-06T14:07:34.247Z'),
      isPublished: false,
      isArchived: false,
    },
    {
      _id: 'd4e8368c-c021-419e-a95b-576a526a8022',
      title:
        'NextJs is a framework for building server-side rendered applications',
      content:
        'ext.js is an open-source JavaScript framework that is built on top of React, a popular JavaScript library for building user interfaces. It is primarily used for building web applications, and it is often described as a React framework for server-rendered or statically generated applications. Next.js provides a set of tools and conventions to streamline the development of React-based web applications, making it easier to build fast, performant, and scalable websites.\n\nProvides additional features that enable you to build production-ready applications. These features include routing, optimized rendering, data fetching, bundling, compiling, and more.\n\nYou don’t need to install additional packages as Next.js provides everything you need. Opinions and conventions should be followed to implement these features.',
      author: 'Shikhar Singh',
      categories: ['Technology', 'Programming'],
      tags: ['React', 'JS', 'TS'],
      createdAt: new Date('2025-12-06T14:07:34.247Z'),
      updatedAt: new Date('2025-12-06T14:07:34.247Z'),
      isPublished: false,
      isArchived: false,
    },
  ],
  addArticle: (article: Partial<Article>) => {
    if (!article.title) {
      return;
    }
    if (!article.content) {
      return;
    }
    if (!article.author) {
      return;
    }

    const newArticle: Article = {
      _id: crypto.randomUUID(),
      ...article,
      title: article.title,
      content: article.content,
      author: article.author,
      categories: article.categories || [],
      tags: article.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublished: false,
      isArchived: false,
    };

    set((state) => ({
      articles: [...state.articles, newArticle],
    }));
  },

  updateArticle: (id: string, updates: Partial<Article>) => {
    set((state) => ({
      articles: state.articles.map((article) =>
        article._id === id
          ? { ...article, ...updates, updatedAt: new Date() }
          : article
      ),
    }));
  },

  deleteArticle: (id: string) => {
    set((state) => ({
      articles: state.articles.filter((article) => article._id !== id),
    }));
  },

  publishArticle: (id: string) => {
    set((state) => ({
      articles: state.articles.map((article) =>
        article._id === id
          ? { ...article, isPublished: true, updatedAt: new Date() }
          : article
      ),
    }));
  },

  getArticleById: (id: string): Article | undefined =>
    get().articles.find((a) => a._id === id),

  setShowDraftsOnly: (show: boolean) => set({ showDraftsOnly: show }),

  getDrafts: () => get().articles.filter((article) => !article.isPublished),
}));

export default useArticlesStore;
