export type Solution = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  longDescription: string;
  industry: string;
  service: string;
  outcomes: string[];
  stack?: string[];
  process: { step: string; title: string; description: string }[];
  idealFor: string[];
  problems: { problem: string; solution: string }[];
  faqs: { question: string; answer: string }[];
};

export const solutions: Solution[] = [
    // ───────────── New solutions for businesses in Bihar (added below) ─────────────
{
    slug: "whatsapp-order-management-purnia-bihar",
    tag: "WhatsApp / Orders",
    title: "WhatsApp Order Management in Purnia, Bihar",
    description:
      "Orders, payments and follow-ups from WhatsApp chats saved automatically. For wholesalers, distributors and traders in Purnia, Bhagalpur, Katihar and across Bihar.",
    longDescription:
      "Your field team sends orders on WhatsApp. Someone copies them into a register or Excel, and half the details get lost on the way. We read those messages and save them in one clean place: who ordered, what, how many, when it's needed, and when payment is due. Your team keeps using WhatsApp exactly as they do today.",
    industry: "Wholesale / Distribution / Trading",
    service: "WhatsApp Order Management",
    outcomes: [
      "Orders from WhatsApp saved automatically, with customer, quantity and delivery date",
      "Payment due dates tracked, with reminders sent on time",
      "One daily summary on your phone: orders in, pending deliveries, pending payments",
      "No new app for your team to learn",
    ],
    process: [
      {
        step: "01",
        title: "We see how orders reach you today",
        description: "A short call and a look at a few real chats and your register or sheet. We tell you honestly what can be automated.",
      },
      {
        step: "02",
        title: "We set it up on your real orders",
        description: "A working version in days, tested on your own messages, not sample data. You tell us what looks wrong and we fix it.",
      },
      {
        step: "03",
        title: "Your team starts using it",
        description: "A quick walkthrough in Hindi or English. The system and data are yours, and we stay reachable on WhatsApp.",
      },
    ],
    idealFor: [
      "Wholesalers and distributors with field staff taking orders on WhatsApp",
      "Dealers of FMCG, hardware, medicines, agri inputs and building material",
      "Maize, makhana and rice traders handling many small buyers",
      "Owners who are tired of chasing payments from memory",
    ],
    problems: [
      {
        problem: "Orders come in on ten chats and some get missed",
        solution: "Every order is picked up from the message and saved in one list, so nothing depends on someone scrolling back.",
      },
      {
        problem: "Entering orders into a register or Excel takes hours",
        solution: "The details are filled in for you. Your staff only check and confirm.",
      },
      {
        problem: "Payments are 'next week' and then nobody remembers",
        solution: "Each due date is tracked and a reminder goes out when it's time.",
      },
    ],
    faqs: [
      {
        question: "Do you work with businesses in Purnia?",
        answer: "Yes. We're based in Purnia and also work with businesses in Bhagalpur, Katihar, Kishanganj, Araria, Saharsa and the rest of Bihar. We can meet in person or work remotely.",
      },
      {
        question: "Will my staff have to change how they send orders?",
        answer: "No. They keep sending orders on WhatsApp the way they do now. The saving happens in the background.",
      },
      {
        question: "Can it understand Hindi and mixed Hindi-English messages?",
        answer: "Yes. Messages written the way people actually type, in Hindi, English or a mix, are handled.",
      },
      {
        question: "Who owns the data?",
        answer: "You do. Your orders and customer records stay with you.",
      },
    ],
  },
  {
    slug: "business-automation-bhagalpur-purnia",
    tag: "Automation",
    title: "Business Automation in Bhagalpur & Purnia",
    description:
      "We replace repeated manual work like data entry, reports, reminders and approvals with simple systems that run by themselves. Serving Bhagalpur, Purnia, Katihar and Bihar.",
    longDescription:
      "If someone on your team copies the same data from one place to another every day, that's a job a computer should do. We find the repetitive work in your business and automate it: daily reports, reminders, approvals, stock checks, anything that eats hours and adds nothing. We start with one task, show it working, and only then do more.",
    industry: "Manufacturing / Trading / Services",
    service: "Business Automation",
    outcomes: [
      "Daily and weekly reports made and sent without anyone building them",
      "Reminders, approvals and follow-ups that go out on their own",
      "Data moved between sheets, forms and WhatsApp with no copy-paste",
      "Alerts on your phone when stock, prices or listings change on a site you watch",
    ],
    process: [
      {
        step: "01",
        title: "We find the time-wasters",
        description: "We sit with you or your staff and list the tasks that repeat every day. Then we pick the one that saves the most time.",
      },
      {
        step: "02",
        title: "We automate that one task first",
        description: "You see it working on real data within days. If it's useful, we move to the next one. If not, you've lost very little.",
      },
      {
        step: "03",
        title: "We hand it over",
        description: "Your team gets a simple walkthrough. If something breaks or changes, you message us and we fix it.",
      },
    ],
    idealFor: [
      "Rice mills, cold storage and small factories tracking stock and dispatch",
      "Offices spending hours every week on Excel reports",
      "Businesses that check supplier or competitor websites by hand",
      "Owners who want a working fix, not a long IT project",
    ],
    problems: [
      {
        problem: "Your accountant or staff rebuilds the same report every week",
        solution: "The report is generated automatically from your data and sent to you on schedule.",
      },
      {
        problem: "Approvals and reminders get stuck in calls and chats",
        solution: "Requests are routed to the right person with reminders until they're done.",
      },
      {
        problem: "You keep refreshing a website to check stock, price or a new listing",
        solution: "A bot watches it and sends you a message the moment something changes.",
      },
    ],
    faqs: [
      {
        question: "Do you offer business automation in Bhagalpur?",
        answer: "Yes. We work with businesses in Bhagalpur, Purnia and across Bihar, in person or remotely.",
      },
      {
        question: "We're a small business. Is this too much for us?",
        answer: "No. Most of our work starts with one small task, like a daily report or reminders, and grows only if it helps.",
      },
      {
        question: "How soon can we see something working?",
        answer: "A simple automation can be working in a few days. Bigger ones take a few weeks. We'll tell you which one yours is after the first call.",
      },
      {
        question: "What if our process changes later?",
        answer: "Message us. Small changes are usually quick, and we'll tell you upfront if something needs more work.",
      },
    ],
  },
  {
    slug: "document-data-entry-automation-bihar",
    tag: "Documents",
    title: "Document & Data Entry Automation in Bihar",
    description:
      "Bills, invoices, forms and reports read and entered automatically, with search across all your files. For offices, clinics, schools and firms in Purnia, Bhagalpur and Bihar.",
    longDescription:
      "Piles of bills, forms and PDFs, and someone typing them into a sheet all day. We read your documents, pull out the details you need, and put them in a sheet or system. You can also search all your old files by just asking, like 'show me Sharma Traders' last three invoices' or 'which contracts end this year'.",
    industry: "Offices / Clinics / Schools / Firms",
    service: "Document Automation",
    outcomes: [
      "Details from bills, invoices and forms entered into a sheet automatically",
      "Search across all your PDFs, scans and files by asking in plain words",
      "Contract and renewal dates picked out, with a reminder before they end",
      "Less manual typing, fewer mistakes",
    ],
    process: [
      {
        step: "01",
        title: "We look at your documents",
        description: "You show us the kinds of files you handle and what you need from them. We tell you what's realistic.",
      },
      {
        step: "02",
        title: "We set it up and test it on your files",
        description: "We run it on real documents, check the results with you, and fix mistakes before it goes live.",
      },
      {
        step: "03",
        title: "Your team uses it every day",
        description: "A short walkthrough, and we stay available for changes. Your documents stay in your accounts.",
      },
    ],
    idealFor: [
      "CA, accounting and tax offices handling bills and returns",
      "Clinics, nursing homes and diagnostic centres with patient paperwork",
      "Schools and coaching institutes with fee and admission records",
      "Builders, dealers and firms with piles of contracts and invoices",
    ],
    problems: [
      {
        problem: "Staff type bill and form details into Excel all day",
        solution: "The details are read from the document and filled in. Your staff just check them.",
      },
      {
        problem: "Finding an old paper or PDF means asking around",
        solution: "Search all your files in one place by name, date or what's written inside.",
      },
      {
        problem: "Contract renewals and due dates get missed",
        solution: "Dates are picked out of the documents and you get a reminder in time.",
      },
    ],
    faqs: [
      {
        question: "Do you do data entry automation in Purnia and Bhagalpur?",
        answer: "Yes. We work with offices and businesses in Purnia, Bhagalpur and across Bihar.",
      },
      {
        question: "Can it read scanned papers and photos?",
        answer: "Yes, in most cases. Very blurry or handwritten pages may need a quick check by your staff, and we'll tell you upfront how well it does on your files.",
      },
      {
        question: "Are our documents safe?",
        answer: "Your files stay in your own accounts and we only work with what you give us access to. We can explain exactly where everything is kept before you decide.",
      },
      {
        question: "Does it work with Hindi documents?",
        answer: "Yes. We test it on your actual documents first so you can see how it handles your language and formats.",
      },
    ],
  },
  {
    slug: "ai-automation-company-purnia-bihar",
    tag: "AI / Local",
    title: "AI Automation Company in Purnia, Bihar",
    description:
      "A Purnia-based team that builds practical AI tools for businesses and startups in Bihar. Customer replies, reports, lead handling and more, working in days.",
    longDescription:
      "We're a small team in Purnia that builds AI tools which do real work for your business: answering common customer questions, sorting enquiries, writing first drafts, preparing reports. No big-company pricing, no jargon. We start with one job, make it work, then you decide what's next.",
    industry: "Startups / SMEs / Local businesses",
    service: "AI Automation",
    outcomes: [
      "A WhatsApp or website assistant that answers common customer questions, in Hindi and English",
      "Enquiries sorted and followed up without someone watching the inbox all day",
      "Reports and summaries written for you from your own data",
      "A working first version in days, not months",
    ],
    process: [
      {
        step: "01",
        title: "Tell us the job you want off your plate",
        description: "On a call or on WhatsApp. If AI isn't the right fix, we'll say so.",
      },
      {
        step: "02",
        title: "We build a small working version",
        description: "You try it with real questions or real data and tell us what's wrong. We fix it until it's reliable.",
      },
      {
        step: "03",
        title: "You run it, we support it",
        description: "You get the code and the accounts. We stay reachable if something needs changing.",
      },
    ],
    idealFor: [
      "Local businesses with the same customer questions every day",
      "Startups in Bihar that want to do more without hiring more",
      "Coaching institutes, clinics and shops with heavy WhatsApp traffic",
      "Founders who want a working tool, not a presentation",
    ],
    problems: [
      {
        problem: "Customers ask the same ten questions and someone answers each one by hand",
        solution: "An assistant answers the common ones instantly and passes the tricky ones to you.",
      },
      {
        problem: "Enquiries sit unanswered because everyone is busy",
        solution: "Every enquiry gets a first reply and a follow-up, so you don't lose leads.",
      },
      {
        problem: "You think AI is only for big companies in big cities",
        solution: "We build small, practical tools sized for a local business, and we're a call or a visit away.",
      },
    ],
    faqs: [
      {
        question: "Is there an AI automation company in Purnia?",
        answer: "Yes. Voidcore is based in Purnia and works with businesses and startups across Bihar and the rest of India.",
      },
      {
        question: "Do I need technical knowledge?",
        answer: "No. You tell us the problem in plain words. We handle everything else and explain it simply.",
      },
      {
        question: "How much does it cost?",
        answer: "It depends on the job. Book a short call, tell us what you need, and we'll give you a clear price before any work starts.",
      },
      {
        question: "Can you work in Hindi?",
        answer: "Yes. Calls, walkthroughs and handover can all be in Hindi or English.",
      },
    ],
  },
  {
    slug: "ecommerce-automation-bihar",
    tag: "Ecommerce",
    title: "Ecommerce Automation for Online Sellers in Bihar",
    description:
      "Automatic replies, stock alerts and order updates for online sellers and shops in Purnia, Bhagalpur and Bihar. Spend less time on support and more on selling.",
    longDescription:
      "Selling online means answering the same questions all day: where's my order, do you have this in blue, what's your return policy. We set up automatic replies for the common ones, alert you when stock is low, and keep customers updated on their orders. You handle the sales, not the repeat questions.",
    industry: "Online sellers / D2C / Retail shops",
    service: "Ecommerce Automation",
    outcomes: [
      "Instant replies to common customer questions on WhatsApp and your store",
      "Alerts when a product is running low or out of stock",
      "Order and delivery updates sent to customers automatically",
      "Price and stock changes on other sites watched for you",
    ],
    process: [
      {
        step: "01",
        title: "We look at what eats your day",
        description: "Your most common customer questions, your stock process and where orders get stuck.",
      },
      {
        step: "02",
        title: "We set up replies and alerts",
        description: "Using your own products, prices and policies, so answers are correct from day one.",
      },
      {
        step: "03",
        title: "You take over, with us behind you",
        description: "Anything tricky comes to you with the full chat. We adjust things as your store grows.",
      },
    ],
    idealFor: [
      "Online sellers on Shopify, WooCommerce, Instagram and WhatsApp",
      "Retail shops in Bihar starting to sell online",
      "Sellers who lose time answering 'is it available?' all day",
      "Owners managing stock across more than one place",
    ],
    problems: [
      {
        problem: "Half your day goes into answering the same customer messages",
        solution: "Common questions get instant, correct answers. Only the unusual ones reach you.",
      },
      {
        problem: "You find out something is out of stock after customers have ordered it",
        solution: "You get an alert before it runs out, and can restock in time.",
      },
      {
        problem: "Customers keep asking where their order is",
        solution: "They get updates on their own, so they stop asking.",
      },
    ],
    faqs: [
      {
        question: "Do you help online sellers in Bihar?",
        answer: "Yes. We work with sellers and shops in Purnia, Bhagalpur and across Bihar.",
      },
      {
        question: "Which platforms do you work with?",
        answer: "Shopify and WooCommerce, plus WhatsApp-based and custom stores. Tell us what you use and we'll confirm.",
      },
      {
        question: "What if the automatic reply gets it wrong?",
        answer: "It only answers what it's sure about and passes the rest to you with the full conversation. We also review mistakes with you and fix them.",
      },
      {
        question: "Can I try it on a small part of my store first?",
        answer: "Yes, and we recommend it. We usually start with one thing, like order status replies, and add more once you trust it.",
      },
    ],
  },
  {
    slug: "crm-software-small-business-bihar",
    tag: "CRM / Follow-ups",
    title: "CRM Software for Small Businesses in Bihar",
    description:
      "Keep every lead, customer and follow-up in one place. Simple CRM for clinics, coaching institutes, dealers and builders in Purnia, Bhagalpur and Bihar.",
    longDescription:
      "Leads live in a notebook, customers live in WhatsApp, and follow-ups live in someone's memory. We set up a simple CRM that puts it all in one place and reminds you who to call and when. It works with how you already talk to customers, so there's no heavy software to learn.",
    industry: "Clinics / Coaching / Dealers / Real estate",
    service: "CRM Setup",
    outcomes: [
      "Every enquiry and customer in one list, with the full history",
      "Follow-up reminders so no lead goes cold",
      "Messages from WhatsApp saved against the right customer",
      "A simple view of who's interested, who's paid and who needs a call",
    ],
    process: [
      {
        step: "01",
        title: "We learn how you sell",
        description: "Where your leads come from, how you follow up, and where things get dropped.",
      },
      {
        step: "02",
        title: "We set up a CRM that fits",
        description: "Simple, in your language, with only the fields you need. We move your existing contacts in.",
      },
      {
        step: "03",
        title: "Your team starts using it",
        description: "A walkthrough for your staff, then we check in after the first weeks and tune it.",
      },
    ],
    idealFor: [
      "Coaching institutes handling admissions enquiries",
      "Clinics and hospitals booking and following up patients",
      "Property dealers, builders and car or bike showrooms",
      "Any business where a missed follow-up means a lost customer",
    ],
    problems: [
      {
        problem: "Leads are scattered across notebooks, phones and chats",
        solution: "Everything is saved in one place, so anyone on your team can see the full picture.",
      },
      {
        problem: "Follow-ups get forgotten and customers go to someone else",
        solution: "The system reminds you who to call and when, every day.",
      },
      {
        problem: "When a staff member leaves, their customers leave with them",
        solution: "Customer history stays in your system, not in someone's phone.",
      },
    ],
    faqs: [
      {
        question: "Do you provide CRM software for small businesses in Purnia?",
        answer: "Yes. We set up simple CRMs for businesses in Purnia, Bhagalpur and across Bihar.",
      },
      {
        question: "Do we need to change the CRM we already use?",
        answer: "No. If you already use one, we can add reminders and automation to it. If you don't, we'll set up something simple.",
      },
      {
        question: "Will my staff find it hard to use?",
        answer: "We keep it simple on purpose and train your team in Hindi or English.",
      },
      {
        question: "Can you move my old customer list into it?",
        answer: "Yes. Send us your sheet, notebook photos or contact exports and we'll bring them in.",
      },
    ],
  },

  {
    slug: "ai-document-intelligence-systems",
    tag: "AI / RAG",
    title: "AI Document Intelligence Systems",
    description:
      "Design and deployment of production-grade RAG platforms that process contracts, reports, compliance documents, and internal knowledge bases using secure vector pipelines.",
    longDescription:
      "Most companies sit on mountains of unstructured documents — contracts, compliance reports, internal wikis — and can't surface what they need fast enough. We design and deploy retrieval-augmented generation (RAG) systems that plug directly into your document infrastructure, enabling semantic search, automated summarisation, and Q&A over your private data. Built with enterprise-grade security: no data leaves your perimeter.",
    industry: "Enterprise / Legal / Finance",
    service: "AI Document Intelligence",
    outcomes: [
      "Semantic search across thousands of internal documents",
      "Automated contract review and clause extraction",
      "Secure, on-premise or private-cloud vector pipelines",
      "Integration with existing tools: Notion, Confluence, SharePoint",
    ],
    stack: ["LangChain", "Pinecone", "OpenAI", "FastAPI", "Next.js"],
    process: [
      {
        step: "01",
        title: "Document Audit",
        description: "We map your existing document infrastructure — formats, volumes, access patterns — and identify the highest-value extraction targets.",
      },
      {
        step: "02",
        title: "Pipeline Architecture",
        description: "We design a secure ingestion and embedding pipeline tailored to your stack, with chunking strategies optimised for your document types.",
      },
      {
        step: "03",
        title: "Deploy & Iterate",
        description: "We deploy to your environment, run retrieval quality benchmarks, and iterate until accuracy meets production standards.",
      },
    ],
    idealFor: [
      "Legal teams reviewing high volumes of contracts",
      "Compliance teams needing instant policy lookups",
      "Enterprises with knowledge locked in PDFs and internal wikis",
      "Finance teams processing reports across multiple data sources",
    ],
    problems: [
      {
        problem: "Your team spends hours manually searching through documents",
        solution: "Semantic search surfaces the right clause, paragraph, or data point in seconds — across thousands of files simultaneously.",
      },
      {
        problem: "Critical knowledge is siloed in formats no tool can read well",
        solution: "Our pipelines ingest PDFs, Word docs, spreadsheets, Notion pages, and Confluence spaces into a unified, queryable knowledge base.",
      },
      {
        problem: "You can't send sensitive documents to third-party AI tools",
        solution: "We deploy entirely within your infrastructure. No data leaves your perimeter. Full audit logs and access controls included.",
      },
    ],
    faqs: [
      {
        question: "What is an AI Document Intelligence System?",
        answer: "An AI Document Intelligence System uses retrieval-augmented generation (RAG) to let you search, summarise, and extract insights from large collections of unstructured documents using natural language — without manual review.",
      },
      {
        question: "How long does it take to build and deploy?",
        answer: "A production-ready RAG system typically takes 4–6 weeks from discovery to deployment, depending on document volume and integration complexity.",
      },
      {
        question: "Is my data secure?",
        answer: "Yes. We build on-premise or private-cloud deployments by default. Your documents are never sent to third-party services unless you explicitly choose a hosted model provider.",
      },
      {
        question: "What document formats do you support?",
        answer: "PDF, Word, Excel, PowerPoint, Markdown, Notion, Confluence, SharePoint, and plain text. Custom parsers can be built for proprietary formats.",
      },
    ],
  },
  {
    slug: "saas-platform-architecture",
    tag: "Engineering",
    title: "SaaS Platform Architecture",
    description:
      "End-to-end backend and full-stack engineering for scalable SaaS products using NestJS, FastAPI, microservices, and cloud-native infrastructure.",
    longDescription:
      "Building a SaaS product that needs to scale is a fundamentally different problem than building an MVP. We architect multi-tenant platforms using NestJS, FastAPI, and cloud-native infrastructure — designed from day one for reliability, observability, and horizontal scale. Whether you're launching or rebuilding a product that's outgrown its foundations, we engineer it right.",
    industry: "B2B SaaS / Startups",
    service: "SaaS Engineering",
    outcomes: [
      "Multi-tenant architecture with role-based access control",
      "Microservices or modular monolith — chosen for your scale",
      "CI/CD pipelines, observability, and zero-downtime deployments",
      "API-first design for third-party integrations",
    ],
    stack: ["NestJS", "FastAPI", "PostgreSQL", "Redis", "AWS / GCP"],
    process: [
      {
        step: "01",
        title: "Architecture Review",
        description: "We audit your current system or requirements, identify scaling bottlenecks, and propose the right architecture pattern for your stage.",
      },
      {
        step: "02",
        title: "Foundation Build",
        description: "We lay the infrastructure — auth, multi-tenancy, database schema, API contracts, CI/CD — before building features on top.",
      },
      {
        step: "03",
        title: "Scale & Handoff",
        description: "We deliver with full documentation, observability dashboards, and optionally train your internal team to own and extend the system.",
      },
    ],
    idealFor: [
      "Founders building their first B2B SaaS product",
      "Teams whose codebase has outgrown its original architecture",
      "Companies preparing for enterprise customers requiring compliance",
      "Startups needing a technical co-founder equivalent",
    ],
    problems: [
      {
        problem: "Your MVP works but can't handle more than a handful of customers",
        solution: "We rebuild the foundation for horizontal scale — connection pooling, caching layers, queue-based processing — without rewriting your business logic.",
      },
      {
        problem: "Every new feature takes weeks because of technical debt",
        solution: "We introduce modular architecture patterns that make new features additive, not disruptive — reducing time-to-ship significantly.",
      },
      {
        problem: "Enterprise customers are asking for SSO, audit logs, and data isolation",
        solution: "We build multi-tenant infrastructure with per-tenant data isolation, RBAC, SSO support, and full audit trails from the start.",
      },
    ],
    faqs: [
      {
        question: "What is SaaS Platform Architecture?",
        answer: "SaaS Platform Architecture is the design and engineering of the technical foundation for a software-as-a-service product — covering multi-tenancy, authentication, billing, APIs, and infrastructure — built to scale reliably as your customer base grows.",
      },
      {
        question: "NestJS or FastAPI — which do you recommend?",
        answer: "NestJS is our default for TypeScript-first teams building complex B2B products. FastAPI is preferred for AI-heavy backends or when the team is Python-native. We choose based on your stack, not preference.",
      },
      {
        question: "How long does a full SaaS build take?",
        answer: "A production-ready SaaS platform with auth, multi-tenancy, billing, and core features typically takes 8–14 weeks. Scope dictates timeline.",
      },
      {
        question: "Do you work with existing codebases?",
        answer: "Yes. We frequently take over existing products, refactor architecture, and extend functionality without restarting from scratch.",
      },
    ],
  },
  {
    slug: "internal-workflow-automation",
    tag: "Automation",
    title: "Internal Workflow Automation",
    description:
      "Custom internal tools and AI-powered dashboards that reduce manual processes, centralize data, and improve operational visibility.",
    longDescription:
      "Repetitive internal processes are silent productivity killers. We build custom workflow automation systems and internal dashboards that reduce manual work, centralise your data, and give your team real operational visibility. From approval flows to data pipelines to AI-powered reporting — we automate the work that slows you down.",
    industry: "Ops / Finance / HR",
    service: "Workflow Automation",
    outcomes: [
      "Automated approval and notification workflows",
      "Centralised dashboards pulling from multiple data sources",
      "AI-generated reports and anomaly alerts",
      "Integration with Slack, Notion, Airtable, and custom APIs",
    ],
    stack: ["Next.js", "Python", "n8n", "Postgres", "Vercel"],
    process: [
      {
        step: "01",
        title: "Process Mapping",
        description: "We sit with your team, map every manual step in your highest-friction workflows, and identify what can be fully automated vs. assisted.",
      },
      {
        step: "02",
        title: "Tool & Integration Design",
        description: "We design the automation architecture — triggers, conditions, actions — and connect your existing tools without replacing what's working.",
      },
      {
        step: "03",
        title: "Deploy & Monitor",
        description: "We deploy, test edge cases, and set up monitoring so you can see every automation run, catch failures, and iterate quickly.",
      },
    ],
    idealFor: [
      "Ops teams drowning in manual data entry and approvals",
      "Finance teams building reports from multiple spreadsheets",
      "HR teams managing onboarding and offboarding manually",
      "Any team spending more than 5 hours a week on repetitive tasks",
    ],
    problems: [
      {
        problem: "Your team copies data between tools manually every day",
        solution: "We build automated pipelines that sync data across your tools in real time — no manual exports, no copy-paste errors.",
      },
      {
        problem: "Approval workflows live in email chains and Slack threads",
        solution: "We build structured approval flows with automatic routing, reminders, and audit trails — fully integrated with your existing communication tools.",
      },
      {
        problem: "You have no visibility into what's happening across your operations",
        solution: "We build centralised dashboards that pull live data from all your sources, with AI-generated summaries and anomaly alerts.",
      },
    ],
    faqs: [
      {
        question: "What is internal workflow automation?",
        answer: "Internal workflow automation uses software to replace manual, repetitive tasks inside your organisation — data entry, approvals, notifications, report generation — freeing your team to focus on higher-value work.",
      },
      {
        question: "Do you use no-code tools like n8n or Zapier?",
        answer: "We use n8n for straightforward automation workflows and build custom code when complexity demands it. We choose the right tool for the job, not the easiest one.",
      },
      {
        question: "Will this work with our existing tools?",
        answer: "Yes. We integrate with Slack, Notion, Airtable, Google Workspace, HubSpot, Salesforce, and any tool with an API. Custom connectors can be built for proprietary systems.",
      },
      {
        question: "How quickly can we see results?",
        answer: "Simple automation workflows can be deployed in 1–2 weeks. Complex multi-system pipelines typically take 4–6 weeks.",
      },
    ],
  },
  {
    slug: "ai-automation-for-startups",
    tag: "AI / Startups",
    title: "AI Automation for Startups",
    description:
      "We help early-stage startups automate operations with AI agents — cutting costs and shipping faster without enterprise pricing or bloat.",
    longDescription:
      "Startups move fast but get bogged down by repetitive tasks that don't need a human. We build AI automation pipelines tailored to your stack — from customer onboarding flows to internal ops. No bloat, no enterprise pricing. Just focused automation that buys your team back hours every week.",
    industry: "Startups",
    service: "AI Automation",
    outcomes: [
      "Onboarding and lead qualification automation",
      "AI agents for repetitive back-office tasks",
      "Rapid deployment — production-ready in weeks, not months",
      "Built to scale as your team grows",
    ],
    stack: ["LangGraph", "OpenAI", "FastAPI", "Postgres", "Vercel"],
    process: [
      {
        step: "01",
        title: "Identify High-Value Tasks",
        description: "We audit your current operations and identify the top 3–5 tasks consuming the most time that don't require human judgment.",
      },
      {
        step: "02",
        title: "Build Focused Agents",
        description: "We build targeted AI agents for each task — scoped tightly so they're reliable, fast, and easy to monitor in production.",
      },
      {
        step: "03",
        title: "Ship & Scale",
        description: "We deploy, monitor accuracy, and iterate. As your startup grows, the automation grows with it — new triggers, new agents, zero rearchitecting.",
      },
    ],
    idealFor: [
      "Pre-seed to Series A startups with small teams",
      "Founders doing tasks that could be delegated to AI",
      "Startups scaling faster than they can hire",
      "Technical teams who want AI automation without building it in-house",
    ],
    problems: [
      {
        problem: "You're spending founder time on tasks that shouldn't need a human",
        solution: "We identify and automate your highest-friction manual tasks — lead qualification, onboarding emails, data entry — so you focus on what moves the needle.",
      },
      {
        problem: "Enterprise AI tools are too expensive and too complex for your stage",
        solution: "We build lean, focused automation pipelines sized for startups — fast to deploy, cheap to run, and easy to hand off to your team.",
      },
      {
        problem: "You tried no-code automation but it breaks constantly",
        solution: "We build on solid engineering foundations with proper error handling, monitoring, and fallbacks — so automations run reliably, not just in demos.",
      },
    ],
    faqs: [
      {
        question: "What is AI automation for startups?",
        answer: "AI automation for startups means using AI agents and automated pipelines to handle repetitive operational tasks — customer onboarding, lead qualification, reporting — so small teams can operate at the speed of larger ones.",
      },
      {
        question: "How is this different from tools like Zapier or Make?",
        answer: "Zapier connects existing tools. We build AI agents that can reason, make decisions, and handle unstructured inputs — tasks that rule-based automation can't handle reliably.",
      },
      {
        question: "What's the minimum engagement size?",
        answer: "We work with startups from pre-seed onwards. Engagements start from focused 2-week automation sprints through to ongoing AI infrastructure partnerships.",
      },
      {
        question: "Do we need a technical team to maintain it?",
        answer: "No. We build with maintainability in mind and provide documentation. For complex systems, we offer ongoing support retainers.",
      },
    ],
  },
  {
    slug: "agentic-ai-for-ecommerce",
    tag: "Agentic AI",
    title: "Agentic AI for Ecommerce",
    description:
      "Deploy autonomous AI agents that handle customer support, inventory alerts, and personalisation for your ecommerce store.",
    longDescription:
      "Ecommerce teams are stretched thin across support, inventory, and personalisation. Our agentic AI systems handle the repetitive work autonomously — answering support tickets, flagging low stock, personalising product recommendations — so your team can focus on growth instead of firefighting.",
    industry: "Ecommerce / D2C",
    service: "Agentic AI",
    outcomes: [
      "AI support agent handling 80%+ of tier-1 tickets",
      "Real-time inventory monitoring and restock alerts",
      "Personalised product recommendations per user",
      "Seamless integration with Shopify, WooCommerce, and custom stacks",
    ],
    stack: ["LangGraph", "OpenAI", "Shopify API", "Redis", "Next.js"],
    process: [
      {
        step: "01",
        title: "Store Audit",
        description: "We analyse your support ticket volume, inventory patterns, and customer behaviour data to identify where AI agents will have the highest impact.",
      },
      {
        step: "02",
        title: "Agent Development",
        description: "We build and train agents on your product catalogue, policies, and historical data — so they respond accurately and on-brand from day one.",
      },
      {
        step: "03",
        title: "Integration & Handoff",
        description: "We integrate agents into your storefront and ops tools, set up human escalation paths, and monitor performance metrics post-launch.",
      },
    ],
    idealFor: [
      "D2C brands handling 100+ support tickets per day",
      "Ecommerce stores with large catalogues needing smart search",
      "Brands wanting personalised shopping experiences at scale",
      "Operations teams managing multi-warehouse inventory manually",
    ],
    problems: [
      {
        problem: "Your support team is overwhelmed with repetitive order and returns questions",
        solution: "Our AI support agent resolves order status, return requests, and product questions autonomously — escalating only complex cases to your team.",
      },
      {
        problem: "You're losing sales because customers can't find the right product",
        solution: "We build AI-powered search and recommendation systems that understand intent, not just keywords — increasing conversion and average order value.",
      },
      {
        problem: "You find out about stockouts after they've already cost you sales",
        solution: "Real-time inventory monitoring with predictive restock alerts means you act before stockouts happen, not after.",
      },
    ],
    faqs: [
      {
        question: "What is agentic AI for ecommerce?",
        answer: "Agentic AI for ecommerce refers to autonomous AI systems that can take actions on behalf of your store — answering customer queries, managing inventory alerts, personalising recommendations — without human intervention for routine tasks.",
      },
      {
        question: "Which platforms do you support?",
        answer: "Shopify and WooCommerce natively. We also build for custom ecommerce stacks via API integration.",
      },
      {
        question: "How accurate is the AI support agent?",
        answer: "Trained on your product catalogue and policies, our agents typically resolve 75–85% of tier-1 tickets without human escalation within the first month.",
      },
      {
        question: "What happens when the AI can't answer a question?",
        answer: "The agent escalates to a human with full conversation context — no customer has to repeat themselves. Escalation thresholds are configurable.",
      },
    ],
  },
  {
    slug: "ai-powered-crm-solutions",
    tag: "CRM / AI",
    title: "AI-Powered CRM Solutions",
    description:
      "Supercharge your CRM with AI that scores leads, drafts follow-ups, and flags churn risk — automatically.",
    longDescription:
      "Generic CRMs store data but don't think. Voidcore layers AI onto your existing CRM to prioritise leads automatically, auto-draft personalised outreach, and alert you before deals go cold. Whether you're on HubSpot, Salesforce, or a custom stack, we make your CRM work for you instead of the other way around.",
    industry: "B2B SaaS / Sales",
    service: "CRM AI",
    outcomes: [
      "Automated lead scoring based on behaviour and fit",
      "AI-drafted follow-up emails and call summaries",
      "Churn prediction and at-risk account alerts",
      "Works with HubSpot, Salesforce, or custom CRMs",
    ],
    stack: ["OpenAI", "HubSpot API", "Salesforce API", "FastAPI", "Postgres"],
    process: [
      {
        step: "01",
        title: "CRM Audit",
        description: "We audit your current CRM setup, data quality, and sales workflow to identify where AI will create the most immediate leverage.",
      },
      {
        step: "02",
        title: "Model & Integration",
        description: "We build lead scoring models, draft generation prompts, and churn prediction logic — integrated directly into your existing CRM interface.",
      },
      {
        step: "03",
        title: "Train & Optimise",
        description: "We run the system alongside your team, collect feedback, and continuously improve model accuracy based on real outcomes.",
      },
    ],
    idealFor: [
      "B2B sales teams managing large pipelines manually",
      "SaaS companies wanting to reduce churn proactively",
      "Revenue teams spending too much time on CRM data entry",
      "Founders who need sales infrastructure without a full RevOps team",
    ],
    problems: [
      {
        problem: "Your sales team doesn't know which leads to prioritise",
        solution: "AI lead scoring ranks every contact by conversion likelihood based on behaviour, firmographics, and engagement signals — so reps focus on the right deals.",
      },
      {
        problem: "Writing follow-up emails takes hours every week",
        solution: "AI drafts personalised follow-ups based on call notes, deal stage, and contact history — your reps review and send in seconds.",
      },
      {
        problem: "You only find out a customer is churning when they cancel",
        solution: "Churn prediction models flag at-risk accounts 30–60 days before they churn, giving your team time to intervene.",
      },
    ],
    faqs: [
      {
        question: "What is an AI-powered CRM solution?",
        answer: "An AI-powered CRM solution adds intelligence to your existing customer relationship management system — automating lead scoring, drafting communications, predicting churn, and surfacing insights that help your sales and success teams act faster.",
      },
      {
        question: "Do we need to switch CRMs?",
        answer: "No. We build on top of your existing CRM — HubSpot, Salesforce, Pipedrive, or custom. No migration required.",
      },
      {
        question: "How accurate is the lead scoring?",
        answer: "Accuracy improves over time as the model trains on your closed deals. Most clients see meaningful signal within the first 4–6 weeks of live data.",
      },
      {
        question: "Can you build a custom CRM with AI built in from the start?",
        answer: "Yes. If your needs outgrow off-the-shelf CRMs, we design and build custom CRM systems with AI-native features from day one.",
      },
    ],
  },



  
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}