// Every fact below comes from the project's own README / package.json /
// source tree on GitHub (github.com/Gor7yo). Do not add numbers that are not
// in those repositories.

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "code";
};

export type DiagramNode = {
  label: string;
  sub?: string;
  accent?: boolean;
};

export type Diagram = {
  path: string;
  columns: { title: string; nodes: DiagramNode[] }[];
};

export type Fact = { value: string; label: string };

export type FeaturedProject = {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  summary: string;
  facts: Fact[];
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  /** Real screenshot of the running app, when one is available. */
  image?: { src: string; alt: string; width: number; height: number; host: string };
  /** Architecture map used when there is no screenshot. */
  diagram?: Diagram;
};

export type CompactProject = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "stalzone-info",
    title: "STALZONE INFO",
    kind: "Fullstack · Web + API + Telegram bot",
    tagline: "Auction analytics site and Telegram Mini App for STALZONE players",
    summary:
      "Price history, a flipper and Telegram alerts built on the STALZONE API by EXBO. A Next.js frontend talks to a separate NestJS service that collects the auction into its own database. Unofficial fan project.",
    facts: [
      { value: "4", label: "game regions: RU · EU · NA · SEA" },
      { value: "2", label: "repos: Next.js web + NestJS API" },
      { value: "Live", label: "running at stalzone-info.ru" },
    ],
    highlights: [
      "Auction collector keeps its own database of lots and sale history, so the site, alerts and flipper don't burn the EXBO API quota. It reads the x-ratelimit headers and reserves budget for user requests.",
      "Flipper finds lots below market price: 7-day median by quality and upgrade level, profit after the 5% fee, and a reliability score.",
      "Sign-in through EXBO (OAuth 2.0 Authorization Code flow with state). Telegram bot alerts for price, flips and emissions; the Mini App recognises the user automatically.",
      "Pro subscription with a 3-day trial and Tribute payments: webhook with signature verification and idempotency.",
      "Admin panel with DAU/WAU/MAU, Pro and revenue metrics, user search, bans of any length and an action log.",
      "Search that survives the wrong keyboard layout (rjvtnf finds «Комета») and a custom WebGL shader for the anomaly effect.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "CSS Modules",
      "WebGL",
      "Telegram Mini Apps SDK",
      "NestJS 11",
      "PostgreSQL",
      "Prisma 7",
      "Jest",
    ],
    links: [
      { label: "Live site", href: "https://stalzone-info.ru", kind: "live" },
      {
        label: "Web",
        href: "https://github.com/Gor7yo/stalzone-info",
        kind: "code",
      },
      {
        label: "API",
        href: "https://github.com/Gor7yo/stalzone-api-gor2210",
        kind: "code",
      },
    ],
    image: {
      src: "/projects/stalzone-info.webp",
      alt: "STALZONE INFO home screen: emission timer, section shortcuts and a market radar with the biggest price movers",
      width: 1280,
      height: 764,
      host: "stalzone-info.ru",
    },
  },
  {
    slug: "bunker",
    title: "Bunker",
    kind: "Fullstack · Real-time game",
    tagline: "Online social-deduction game with live video and voice",
    summary:
      "A browser game set in the S.T.A.L.K.E.R. universe. Players see each other on camera with their characteristics drawn over the video. The server owns the game state and runs the engine; the client is built like a video call.",
    facts: [
      { value: "18", label: "action cards with working mechanics" },
      { value: "9", label: "characteristics dealt to every player" },
      { value: "2", label: "modes: automatic and moderated" },
    ],
    highlights: [
      "Server-authoritative engine: reveal, discussion, voting and exile phases on timers, a defense and revote on ties, and a draw by lot if the tie repeats.",
      "Hidden characteristics never leave the server for other players, and votes stay secret until the voting closes.",
      "Players rejoin with a secret token and keep their seat. Running timers are restored after a server restart, abandoned rooms are cleaned up.",
      "Real-time lobby and public room list over Socket.IO, with filters kept in the URL so a filtered list can be shared.",
      "Voice and video through LiveKit; speaking rights follow the game state, so exiled players can only listen.",
      "Rate limiting for sockets and HTTP, unit tests for the engine, action cards, deck and limiter, and lazy-loaded room page so LiveKit isn't downloaded on the home page.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "MobX",
      "Socket.IO",
      "LiveKit",
      "Web Audio",
      "NestJS 11",
      "Prisma 6",
      "PostgreSQL",
      "Sentry",
    ],
    links: [
      {
        label: "Client",
        href: "https://github.com/Gor7yo/Bunker",
        kind: "code",
      },
      {
        label: "Server",
        href: "https://github.com/Gor7yo/bunker-server-nestjs",
        kind: "code",
      },
    ],
    diagram: {
      path: "bunker / architecture",
      columns: [
        {
          title: "Client",
          nodes: [
            {
              label: "React 19 + MobX",
              sub: "room state, camera tiles, drawers",
              accent: true,
            },
            { label: "Web Audio", sub: "procedural sound effects" },
          ],
        },
        {
          title: "Realtime",
          nodes: [
            { label: "Socket.IO", sub: "commands · room:state" },
            { label: "LiveKit", sub: "voice and video" },
          ],
        },
        {
          title: "Server",
          nodes: [
            {
              label: "NestJS game engine",
              sub: "rounds · voting · 18 cards",
              accent: true,
            },
            { label: "Prisma → PostgreSQL", sub: "rooms and players" },
          ],
        },
      ],
    },
  },
  {
    slug: "tonir-pizza",
    title: "Tonir Pizza",
    kind: "Fullstack · Monorepo e-commerce",
    tagline: "Pizza delivery store for the Armenian market",
    summary:
      "A pnpm + Turborepo monorepo: a Next.js storefront, a NestJS API and a shared package of Zod schemas and pricing logic. Pizza builder, cart, checkout, order tracking and a full admin panel.",
    facts: [
      { value: "3", label: "languages: English · Russian · Armenian" },
      { value: "3", label: "currencies: AMD · USD · RUB" },
      { value: "3", label: "test layers: unit · integration · E2E" },
    ],
    highlights: [
      "Pizza builder with size, crust and ingredient changes. The cart works without an account, syncs with the server and merges on sign-in.",
      "Checkout with delivery or pickup, the address picked on a map, an order timeline, history and reorder.",
      "Auth: JWT in HttpOnly cookies, Google sign-in with PKCE, argon2id hashing, email verification, password reset and active-session management.",
      "Admin panel: dashboard on real data, products, ingredients and crusts, order status workflow, promo codes, review moderation and an audit log.",
      "Redis-backed throttling and BullMQ queues, S3-compatible image storage, Swagger docs and startup validation of every environment variable.",
      "Vitest, Jest (unit and integration) and Playwright E2E, plus Docker Compose and GitHub Actions.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "NestJS 11",
      "Prisma 7",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Turborepo",
      "Zod",
      "Docker",
      "Playwright",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/Gor7yo/Pizza-Market",
        kind: "code",
      },
    ],
    diagram: {
      path: "pizza-market / architecture",
      columns: [
        {
          title: "front/",
          nodes: [
            {
              label: "Next.js 16",
              sub: "App Router · next-intl · en/ru/hy",
              accent: true,
            },
            { label: "MobX + TanStack Query", sub: "client and server state" },
          ],
        },
        {
          title: "packages/shared",
          nodes: [
            {
              label: "Zod schemas",
              sub: "DTOs · pricing · order statuses",
              accent: true,
            },
          ],
        },
        {
          title: "back/",
          nodes: [
            {
              label: "NestJS 11 REST API",
              sub: "JWT cookies · Google OAuth · Swagger",
              accent: true,
            },
            { label: "Prisma → PostgreSQL", sub: "catalog, orders, users" },
            { label: "Redis + BullMQ", sub: "throttling and queues" },
            { label: "S3 storage", sub: "product images via sharp" },
          ],
        },
      ],
    },
  },
];

export const moreProjects: CompactProject[] = [
  {
    slug: "spotify-clone",
    title: "Spotify Clone",
    kind: "Fullstack · Client + API",
    summary:
      "Music app with sign-up and sign-in, top tracks and track search. The NestJS API issues JWT access and refresh tokens, supports user roles and proxies the Last.fm API with response caching.",
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "NestJS",
      "Prisma",
      "Passport",
    ],
    links: [
      {
        label: "Live site",
        href: "https://spotify-frontend-rebuild.vercel.app",
        kind: "live",
      },
      {
        label: "Client",
        href: "https://github.com/Gor7yo/Spotify-frontend-rebuild",
        kind: "code",
      },
      {
        label: "API",
        href: "https://github.com/Gor7yo/Spotify-backend",
        kind: "code",
      },
    ],
  },
  {
    slug: "security-portal",
    title: "Security Services Portal",
    kind: "Frontend · Client portal",
    summary:
      "Frontend for a security company: service catalog, a price calculator driven by the API, an order form, a personal orders page and an admin panel behind protected routes.",
    stack: ["React", "React Router", "Axios", "Context API"],
    links: [
      {
        label: "Source",
        href: "https://github.com/Gor7yo/Security-Frontend",
        kind: "code",
      },
    ],
  },
  {
    slug: "sirunyan-clone",
    title: "Sirunyan Studio",
    kind: "Frontend · Multi-page site",
    summary:
      "Responsive marketing site for a jewelry CAD studio: routed pages for services, portfolio, blog and about, with a team slider.",
    stack: ["React", "React Router", "Swiper", "CSS"],
    links: [
      {
        label: "Live site",
        href: "https://sirunyan-clone.vercel.app",
        kind: "live",
      },
      {
        label: "Source",
        href: "https://github.com/Gor7yo/Sirunyan-Clone",
        kind: "code",
      },
    ],
  },
  {
    slug: "fast-calculate",
    title: "Fast Calculate",
    kind: "Frontend · Utility app",
    summary:
      "Item and cost calculator: add items with quantity and price, toggle them on and off, get the total at once. Data persists in localStorage, with a light and dark theme.",
    stack: ["React", "CSS", "localStorage"],
    links: [
      {
        label: "Source",
        href: "https://github.com/Gor7yo/Fast-Calculate",
        kind: "code",
      },
    ],
  },
];
