export interface Project {
  id: string;
  name: string;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  techStack: string[];
  liveLink: string;
  githubLink: string; // Primary (client) repository
  backendLink?: string; // Separate server repository, when one exists
  challenges?: string[];
  futurePlans?: string[];
}

export const projectsData: Project[] = [
  {
    id: "cat-hermione",
    name: "Cat-Hermione",
    tag: "Next.js + Express",
    shortDescription:
      "A full-stack community events platform for creating, discovering, and joining social development activities.",
    fullDescription:
      "Cat-Hermione is a full-stack events platform where members register, create and manage community events, browse upcoming activities with search and filtering, and join or leave events. The Next.js client uses Better Auth with React Hook Form and Zod validation, while an Express and MongoDB API verifies Better Auth JWTs through the JWKS endpoint and enforces event ownership on protected routes.",
    image: "/images/cat-hermione.png",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "Express.js",
      "MongoDB",
    ],
    liveLink: "https://cat-hermione-client-eight.vercel.app/",
    githubLink: "https://github.com/Emransani01/Cat-Hermione-Client",
    backendLink: "https://github.com/Emransani01/Cat-Hermione-Server",
    challenges: [
      "Verifying Better Auth-issued JWTs on the separate Express API through the JWKS endpoint, with issuer and audience checks.",
      "Enforcing event ownership so only the creator can update or delete an event, while preventing duplicate join records.",
    ],
  },
  {
    id: "pizza-hub",
    name: "PizzaHub",
    tag: "Next.js + Stripe",
    shortDescription:
      "A multi-vendor pizza ordering platform with customer, vendor, and admin dashboards.",
    fullDescription:
      "PizzaHub is a multi-vendor ordering platform with role-based dashboards for customers, vendors, and admins. Customers browse, filter and order from vendor menus; vendors manage listings and orders; admins approve or reject menu items and manage accounts. The Next.js client talks to an Express 5 and MongoDB API through short-lived in-memory JWTs, with Stripe Checkout plus a signature-verified webhook for the optional Vendor Premium plan, ImgBB image uploads, and Zod validation. Customer orders never involve Stripe.",
    image: "/images/pizza-hub.png",
    techStack: [
      "Next.js",
      "TypeScript",
      "Better Auth",
      "Express 5",
      "MongoDB",
      "Stripe",
    ],
    liveLink: "https://pizza-hub-client.vercel.app/",
    githubLink: "https://github.com/Emransani01/PizzaHub-Client",
    backendLink: "https://github.com/Emransani01/PizzaHub-Server",
    challenges: [
      "Keeping authentication consistent across the Next.js client and Express API with short-lived, in-memory JWTs and a single refresh-and-retry on 401.",
      "Activating Vendor Premium only after a Stripe webhook with a verified signature, rather than trusting the checkout success page.",
    ],
  },
  {
    id: "bazar-dor",
    name: "Bazar Dor (বাজার দর)",
    tag: "Next.js + MongoDB",
    shortDescription:
      "A smart daily market price and grocery expense tracking web application.",
    fullDescription:
      "Bazar Dor is a localized web application designed to help users track daily market prices of essential items, compare grocery rates, and manage their personal shopping budgets efficiently.",
    image: "/images/bazar-dor.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    liveLink: "https://bazar-dor-sage.vercel.app/",
    githubLink: "https://github.com/Emransani01/Bazar-Dor",
    challenges: [
      "Designing a clean and dynamic UI to showcase fluctuating market prices.",
      "Structuring state management to handle search and category filtering in real time.",
    ],
    futurePlans: [
      "Integrate automated daily price update notifications via WhatsApp/Email.",
      "Add interactive data visualization charts for weekly/monthly expense trends.",
    ],
  },
  {
    id: "fit-log",
    name: "FitLog - Fitness Tracker",
    tag: "MERN Stack",
    shortDescription:
      "A comprehensive fitness tracking web app to monitor workouts and daily activity.",
    fullDescription:
      "FitLog allows fitness enthusiasts to log daily workouts, track routine progress, calculate target metrics, and build consistent habits with an intuitive UI.",
    image: "/images/FITLOG.PNG",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB"],
    liveLink: "https://fit-log-nu-one.vercel.app/",
    githubLink: "https://github.com/Emransani01/fit-log",
    challenges: [
      "Calculating complex exercise metrics and preserving user logged data efficiently.",
      "Creating a mobile-responsive dashboard for seamless use during gym sessions.",
    ],
    futurePlans: [
      "Implement social workout sharing and leaderboards.",
      "Integrate dynamic calorie/macro tracking algorithms.",
    ],
  },
  {
    id: "book-vibe",
    name: "Book Vibe",
    tag: "React + REST API",
    shortDescription:
      "A modern web platform for discovering, reviewing, and organizing personal reading lists.",
    fullDescription:
      "Book Vibe helps avid readers discover new books, manage their reading wishlist, rate completed books, and filter books by genre or rating.",
    image: "/images/Book Vibe.PNG",
    techStack: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    liveLink: "https://book-vibe-ecru-seven.vercel.app/",
    githubLink: "https://github.com/Emransani01/Book-Vibe",
    challenges: [
      "Handling asynchronous API requests and seamless dynamic tab routing.",
      "Maintaining state consistency across saved wishlist items.",
    ],
    futurePlans: [
      "Add user community reviews and comment discussions.",
      "Build a custom PDF/E-book viewer modal inside the app.",
    ],
  },
];
