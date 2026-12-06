// Package breakdowns for clients, as data. A page at /packages/<slug> only lays
// one out: change a price or a line here and the page follows. These are for
// looking over, not signing: there are no terms here and nothing to accept.

// A short film of the client's own site under a package: their domain typed into
// a browser, the page loading, scrolling and a service being booked. Captures live
// in public/<src>-page.jpg and -sheet.jpg; numbers are CSS pixels.
export type FilmRect = { x: number; y: number; w: number; h: number };
export type FilmCut = {
  src: string;
  w: number;
  h: number;
  hdrH: number;
  pageH: number;
  stops: { work: number; end: number };
  card: FilmRect;
  book: FilmRect;
};
export type Film = { domain: string; caption: string; desktop: FilmCut; mobile: FilmCut };

export type Package = {
  id: string;
  name: string;
  // Column heading in the side-by-side table, where the full name won't fit.
  short: string;
  // A line under the name. subHi sets it in ink, for the one point to land.
  sub?: string;
  subHi?: boolean;
  price: number;
  weeks: string;
  pitch: string;
  includes: [string, string?][];
  note?: { title: string; p: string };
  bestIf: string;
  recommended?: { why: string };
  more?: { title: string; p: string };
  film?: Film;
};

// One row of the side-by-side table: true / false per package, or a short word.
export type Row = [string, (boolean | string)[]];

export type Breakdown = {
  slug: string;
  date: string;
  heldUntil: string;
  title: string;
  client: { business: string; contact: string };
  intro: string;
  glance: [string, string][];
  packages: Package[];
  compare: { group: string; rows: Row[] }[];
  payMethods: string;
  steps: { title: string; p: string }[];
  selfEdit: string[];
  askMe: [string, string?][];
  care: { id: string; name: string; price: string; p: string }[];
  goodToKnow: { h: string; p: string }[];
};

export const STUDIO = {
  name: "FZY Development",
  person: "Faizan Tariq",
  email: "faizan@fzydev.com",
  phone: "(916) 559-0506",
  site: "fzydev.com",
};

// Grouped by hand so the server and the browser always print "$1,500".
export const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

const grace: Breakdown = {
  slug: "grace-angelica",
  date: "December 5, 2026",
  heldUntil: "January 4, 2027",
  title: "Website packages",
  client: { business: "By Grace Angelica", contact: "Grace" },
  intro:
    "Everything laid out in one place, so you can see exactly what each package includes. All three start with the site you saw in the demo. Package 1 covers everything you asked for. Packages 2 and 3 take on more of the business side: first a full CRM dashboard, then everything Acuity does for you today.",
  glance: [
    ["From $1,500", "One-time price, three packages"],
    ["2–5 weeks", "From start to launch"],
    ["Acuity", "Kept, unless you choose Package 3"],
    ["Yours", "Your site, domain and client data"],
  ],
  packages: [
    {
      id: "portfolio",
      name: "Portfolio website",
      short: "Portfolio",
      sub: "==What you see in the demo==",
      price: 1500,
      weeks: "About 2 weeks",
      pitch:
        "Your own website on bygraceangelica.com, finished with your new shoot. Acuity stays exactly as it is: every Book button goes straight to it, and your bookings and client records stay right where they are.",
      includes: [
        ["The site from the demo", "Your work, services, about, classes, reviews and FAQ."],
        ["Your new content", "Photos from your new shoot, client videos and reviews, with descriptions rewritten in your voice for you to approve."],
        ["A shop section with product photos", "Your Amazon Storefront, ShopMy and LTK picks, through your own links so you keep every commission."],
        ["A links page", "So your website goes in your bio in place of Linktree."],
        ["Your own editor", "Change prices, services, photos and wording yourself, from your phone."],
      ],
      bestIf: "you want a real website that replaces your Linktree, and you are happy with Acuity running your bookings.",
      film: {
        domain: "bygraceangelica.com",
        caption: "A preview: your site, live at bygraceangelica.com",
        desktop: { src: "/packages/grace/desktop", w: 1280, h: 800, hdrH: 78, pageH: 2596, stops: { work: 722, end: 1796 }, card: { x: 36, y: 278, w: 1208, h: 199 }, book: { x: 684, y: 668, w: 231, h: 52 } },
        mobile: { src: "/packages/grace/mobile", w: 390, h: 844, hdrH: 64, pageH: 2861, stops: { work: 1076, end: 2017 }, card: { x: 20, y: 245, w: 350, h: 178 }, book: { x: 16, y: 780, w: 197, h: 52 } },
      },
    },
    {
      id: "dashboard",
      name: "Portfolio + CRM dashboard",
      short: "+ CRM",
      sub: "Acuity stays for booking",
      price: 2500,
      weeks: "About 3 weeks",
      pitch:
        "Everything in Package 1, plus ==a full private CRM dashboard== with everything the business side of your glam needs: every client, every inquiry, your numbers and your shop, in one place you can open from your phone. Acuity keeps handling your bookings.",
      includes: [
        ["Your full client list", "Every client in one searchable list, with their contact info and Instagram. Your Acuity clients are brought in at launch, and every new inquiry from your site is added on its own."],
        ["A profile for every client", "Notes and photos on each one: the products, shades and lashes you used, skin notes and photos of their look, so repeat clients get the same glam or better."],
        ["One inbox for every inquiry", "Event, group, bridal and class inquiries from your site, marked new, replied or booked, with an email alert the moment one comes in."],
        ["Who is due for a rebook", "Clients you have not seen in a while, with a quick check-in text ready to send."],
        ["Analytics", "How many people visit your site, where they come from (Instagram, Google, TikTok), which services they look at, how many tap Book, and your inquiries month by month."],
        ["Your shop, managed and tracked", "Add or change your Amazon, ShopMy and LTK picks, and see which products get the most clicks."],
        ["Your site and reviews, built in", "Update your website and add new client reviews from the same dashboard."],
        ["Private to you", "Your own secure login, from your phone or your laptop."],
      ],
      note: {
        title: "How booking works in this package.",
        p: "Clients keep booking through Acuity, exactly like now, and Acuity keeps sending you its usual booking emails. Your client list starts with your Acuity clients and grows with every inquiry from your site. To add the people who booked on Acuity since, upload your latest Acuity export in about a minute, or it happens on its own if your Acuity plan includes API access.",
      },
      bestIf: "you want a real CRM for your clients, inquiries and numbers, and you are keeping Acuity for booking.",
    },
    {
      id: "platform",
      name: "Full booking platform + CRM",
      short: "Full platform",
      sub: "No longer need Acuity",
      subHi: true,
      price: 5000,
      weeks: "About 4 to 5 weeks",
      pitch:
        "Everything in Package 2, plus ==your own booking system for every service==, so you no longer need Acuity. Glam, travel, bridal, photoshoots and both of your classes book right on your site, and every client lands in your own CRM the moment they book. The same kind of setup Makeup by Roko runs on.",
      more: {
        title: "What the extra $2,500 gets you.",
        p: "With Packages 1 and 2, clients leave your site to book on Acuity, and your client records live there. Here everything is one system in your name: one link in your bio for booking, classes, your shop and your work, every client and payment in one place, and no more monthly Acuity bill.",
      },
      includes: [
        ["Every service books on your site", "Glam, travel, bridal, bridal party, photoshoots and both classes, without ever leaving bygraceangelica.com."],
        ["One link for everything", "Booking, classes, your shop and your work all in one place. It replaces your Linktree and your Acuity page."],
        ["Everything in the CRM dashboard", "Client list and profiles, inbox, rebook list, analytics and shop, now tied straight to every booking."],
        ["Every client, with their full history", "Every appointment, what they spent and when they last came in. Up to date the moment they book, with no syncing."],
        ["Your Acuity history comes with you", "Every past client and appointment moves over, the same way Roko's past clients came over from Booksy."],
        ["Class sign-ups with online payment", "Students pick a class, pay on your site and land on your class list."],
        ["Your policies, signed as they book", "Your deposit, cancellation and timing policies are agreed to before a booking goes through, with a signed copy saved on it."],
        ["Deposits collected and tracked", "You always know who has paid and who has not, without digging through messages."],
        ["Inspo photos at booking", "Clients upload the look they want, saved on their booking so you see it before the appointment."],
        ["Your calendar, your rules", "Block off days, trips and hours, and set how many clients you take in a day."],
        ["Branded emails at every step", "Request received, booking confirmed, deposit received. All in your name, sent without you lifting a finger."],
        ["Reviews and revenue reports", "Clients leave reviews on your site and you choose which ones show. Plus your revenue, top services and busiest days."],
      ],
      bestIf: "you are ready to move off Acuity and want booking, clients, brides and classes in one system you own.",
    },
  ],
  compare: [
    {
      group: "Your website",
      rows: [
        ["Your work, services, about, classes, reviews and FAQ", [true, true, true]],
        ["Your new shoot photos, client videos and reviews", [true, true, true]],
        ["Shop section for Amazon, ShopMy and LTK", [true, true, true]],
        ["Links page to replace your Linktree", [true, true, true]],
        ["Live on bygraceangelica.com", [true, true, true]],
        ["Your own editor, from your phone", [true, true, true]],
      ],
    },
    {
      group: "Your CRM dashboard",
      rows: [
        ["Full client list, with a profile for every client", [false, true, true]],
        ["Notes and look photos on every client", [false, true, true]],
        ["Inbox for every inquiry, with email alerts", [false, true, true]],
        ["Who is due for a rebook", [false, true, true]],
        ["Analytics: visitors, where they come from, Book taps, inquiries", [false, true, true]],
        ["Shop manager with product clicks", [false, true, true]],
      ],
    },
    {
      group: "Booking and clients",
      rows: [
        ["Where clients book", ["Acuity", "Acuity", "Your site"]],
        ["Where inquiries go", ["Your DMs", "Dashboard", "Dashboard"]],
        ["Class sign-ups", ["Acuity", "Acuity", "Your site"]],
        ["Where client records live", ["Acuity", "Acuity + CRM", "Your CRM"]],
        ["Your Acuity clients brought in", [false, true, true]],
        ["Booking, clients and payments in one system", [false, false, true]],
        ["Revenue and booking reports", [false, false, true]],
        ["Acuity subscription", ["Keep", "Keep", "Not needed"]],
      ],
    },
    {
      group: "Timing",
      rows: [["Ready in about", ["2 weeks", "3 weeks", "4–5 weeks"]]],
    },
  ],
  payMethods: "Zelle",
  steps: [
    {
      title: "Pick your package",
      p: "Half to start, or all at once if you prefer. Work begins once the first payment is in.",
    },
    {
      title: "Send me your content",
      p: "Photos from your new shoot, the client videos and reviews you want featured, and any wording you would like changed. For Package 2 or 3, you also send your Acuity client export, and I walk you through it.",
    },
    {
      title: "Review it on a private link",
      p: "I build it on a preview link. You click through it on your phone, tell me what to change, and we adjust until it feels right.",
    },
    {
      title: "Go live",
      p: "The site goes live on bygraceangelica.com, with your grace@ email kept working. The rest is due at launch. I show you how to make changes yourself, and you swap your Instagram bio link over.",
    },
  ],
  selfEdit: [
    "Service prices, names and descriptions",
    "Adding a new service or removing one",
    "New photos, videos and reviews",
    "Shop products and links",
    "Your FAQ, policies and wording anywhere on the site",
  ],
  askMe: [
    ["A new page or a new section"],
    ["A new feature", "For example gift cards or a waitlist."],
    ["A layout or design change"],
  ],
  care: [
    {
      id: "essential",
      name: "Essential Care",
      price: "$50 a month, or $500 a year",
      p: "Your hosting, included and handled by me: kept live and fast, with automatic backups and security updates. If anything ever breaks, like a form or a link, I fix it at no charge.",
    },
    {
      id: "business",
      name: "Business Care",
      price: "$100 a month",
      p: "Everything in Essential, plus your changes done for you. Text me instead of logging in and I handle new photos, new sections, page tweaks and layout refreshes. Same-day replies on weekdays, and a short monthly note on your traffic and inquiries.",
    },
  ],
  goodToKnow: [
    {
      h: "It's all yours",
      p: "Once it's paid off, you own the site, your domain, and every photo, video and client record on it.",
    },
    {
      h: "Your Acuity records are safe",
      p: "Nothing is ever deleted from Acuity. With Packages 1 and 2, Acuity keeps your bookings and client records exactly as they are. With the full platform, your clients are copied over and you decide when to switch.",
    },
    {
      h: "Upgrading later",
      p: "Start with any package and move up anytime. You only pay the difference: $1,000 from Package 1 to Package 2, or $2,500 from Package 2 to Package 3.",
    },
    {
      h: "Domain and hosting",
      p: "Your domain stays yours, in your own account, and renews for about $20 a year. With a care plan, hosting is included and I handle it. Without one, I set it up in your name and hand it over: free for Package 1, and about $25 a month for the dashboard's database with Packages 2 and 3, paid by you directly. On the full platform, card payments carry the processor's usual fee, and you stop paying for Acuity.",
    },
    {
      h: "Anything extra",
      p: "Anything beyond your package is $75 an hour, always quoted and agreed with you before I start.",
    },
  ],
};

export const BREAKDOWNS: Record<string, Breakdown> = { [grace.slug]: grace };
