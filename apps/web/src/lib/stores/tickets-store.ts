import { create } from 'zustand';

export type Ticket = {
  _id: string;
  title: string;
  description: string;
  status: 'open' | 'closed' | 'in_progress';
  priority: 'low' | 'medium' | 'high';

  articleId: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

type TicketsStore = {
  tickets: Ticket[];
  addTicket: (ticket: Ticket) => void;
  getTicketById: (id: string) => Ticket | undefined;
  getOpenTickets: () => Ticket[];
  updateTicketStatus: (id: string, status: Ticket['status']) => void;
};

const useTicketsStore = create<TicketsStore>((set, get) => ({
  tickets: [
    {
      _id: 'ticket-001',
      title: 'Fix typo in React introduction',
      description:
        'There is a typo in the first paragraph. "ext.js" should be "Next.js". Please correct this error.',
      status: 'open',
      priority: 'low',
      articleId: 'd4e8368c-c021-419e-a95b-576a526a8020',
      createdBy: 'John Reviewer',
      createdAt: new Date('2025-12-05T10:30:00.000Z'),
      updatedAt: new Date('2025-12-05T10:30:00.000Z'),
    },
    {
      _id: 'ticket-002',
      title: 'Add code examples for React hooks',
      description:
        'The article would benefit from practical code examples showing useState and useEffect hooks in action.',
      status: 'open',
      priority: 'high',
      articleId: 'd4e8368c-c021-419e-a95b-576a526a8020',
      createdBy: 'Sarah Editor',
      createdAt: new Date('2025-12-04T14:15:00.000Z'),
      updatedAt: new Date('2025-12-04T14:15:00.000Z'),
    },
    {
      _id: 'ticket-003',
      title: 'Clarify server-side rendering section',
      description:
        'The explanation of SSR vs SSG could be more detailed. Consider adding a comparison table.',
      status: 'in_progress',
      priority: 'medium',
      articleId: 'd4e8368c-c021-419e-a95b-576a526a8021',
      createdBy: 'Mike Technical',
      createdAt: new Date('2025-12-03T09:00:00.000Z'),
      updatedAt: new Date('2025-12-05T16:45:00.000Z'),
    },
    {
      _id: 'ticket-004',
      title: 'Update Next.js version references',
      description:
        'Article mentions outdated Next.js features. Please update to reflect Next.js 14+ capabilities.',
      status: 'open',
      priority: 'high',
      articleId: 'd4e8368c-c021-419e-a95b-576a526a8022',
      createdBy: 'Anna Maintainer',
      createdAt: new Date('2025-12-06T08:20:00.000Z'),
      updatedAt: new Date('2025-12-06T08:20:00.000Z'),
    },
  ],
  addTicket: (ticket: Ticket) =>
    set((state) => ({ tickets: [...state.tickets, ticket] })),
  getTicketById: (id: string) =>
    get().tickets.find((ticket) => ticket._id === id),
  getOpenTickets: () =>
    get().tickets.filter((ticket) => ticket.status !== 'closed'),
  updateTicketStatus: (id: string, status: Ticket['status']) =>
    set((state) => ({
      tickets: state.tickets.map((ticket) =>
        ticket._id === id
          ? { ...ticket, status, updatedAt: new Date() }
          : ticket
      ),
    })),
}));

export default useTicketsStore;
