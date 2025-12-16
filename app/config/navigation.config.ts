export type NavItem = {
    label: string
    to?: string
    icon?: any
    children?: NavItem[]
}

export const guestNavigationMenu: NavItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
  },
  {
    label: "Knowledge Base",
    children: [
      { label: "New Article", to: "/knowledge-base" },
      { label: "Top Article", to: "/knowledge-base" },
      { label: "Popular Article", to: "/knowledge-base" },
    ],
  },
  {
    label: "Helpdesk",
    to: "/help-desk",
    children: [
      { label: "Create Ticket", to: "/help-desk/create-ticket" },
      { label: "Guide Book", to: "/help-desk/guidebook" },
    ],
  },
  {
    label: "About Us",
    children: [
      { label: "Our Story", to: "/our-story" },
      { label: "Our Team", to: "/our-team" },
    ],
  },
];

export const userNavigationMenu: NavItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
  },
  {
    label: "Knowledge Base",
    children: [
      { label: "New Article", to: "/knowledge-base" },
      { label: "Top Article", to: "/knowledge-base" },
      { label: "Popular Article", to: "/knowledge-base" },
    ],
  },
  {
    label: "Helpdesk",
    to: "/help-desk",
    children: [
      { label: "Create Ticket", to: "/help-desk/create-ticket" },
      { label: "Guide Book", to: "/help-desk/guidebook" },
    ],
  },
  {
    label: "My Ticket",
    to: "/my-ticket",
    children: [
      { label: "Open Ticket", to: "/my-ticket?tab=open" },
      { label: "Close Ticket", to: "/my-ticket?tab=closed" },
      { label: "Reopen Ticket", to: "/my-ticket/tab=reopen" },
    ],
  },
  {
    label: "About Us",
    children: [
      { label: "Our Story", to: "/our-story" },
      { label: "Our Team", to: "/our-team" },
    ],
  },
];