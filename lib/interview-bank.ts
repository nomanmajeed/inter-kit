import { InterviewRole } from "@/lib/types";

export const interviewRoles: InterviewRole[] = [
  {
    slug: "react-web",
    name: "React / Web UI",
    summary:
      "Prepare for modern React architecture, rendering performance, styling systems, component reuse, and front-end scaling decisions.",
    targetCompanies: ["Product startups", "Frontend platform teams", "Design systems teams"],
    focusAreas: ["React architecture", "State management", "CSS systems", "Performance"],
    questions: [
      {
        id: "react-01",
        roleSlug: "react-web",
        topic: "Architecture",
        question: "What are the best practices for structuring large-scale React applications?",
        shortAnswer:
          "Use a feature-based structure, separate UI from business logic, keep shared utilities explicit, and optimize for local ownership before introducing global abstractions.",
        idealAnswer: [
          "Organize the app by feature or domain instead of by file type alone so ownership and change boundaries stay clear.",
          "Separate rendering concerns, data fetching, state orchestration, and reusable utilities to keep components cohesive and testable.",
          "Create stable shared layers for design primitives, hooks, API clients, and validation while avoiding premature global abstractions.",
          "Enforce conventions with linting, typed contracts, and documentation so scaling the team does not erode maintainability."
        ],
        followUps: [
          "When would you split a feature into its own package?",
          "How do you avoid over-abstracting shared components?"
        ],
        tags: ["React", "Architecture", "Scalability"],
        difficulty: "Core"
      },
      {
        id: "react-02",
        roleSlug: "react-web",
        topic: "Performance",
        question: "What strategies are effective for optimizing component rendering performance in React?",
        shortAnswer:
          "Measure first, reduce unnecessary renders, keep state close to where it changes, and use memoization selectively where profiling proves value.",
        idealAnswer: [
          "Start with profiling to identify expensive renders, repeated work, or large tree updates instead of guessing.",
          "Reduce re-renders by colocating state, stabilizing props only where needed, and splitting large components into cheaper boundaries.",
          "Use memoization techniques like React.memo or derived-value caching carefully, because they add complexity and can be counterproductive when used blindly.",
          "Apply lazy loading, streaming, and smarter data-fetch boundaries so expensive work is deferred until users actually need it."
        ],
        followUps: [
          "How would you profile a slow route in production?",
          "When can memoization make performance worse?"
        ],
        tags: ["React", "Performance", "Profiling"],
        difficulty: "Advanced"
      },
      {
        id: "react-03",
        roleSlug: "react-web",
        topic: "State Management",
        question: "What are the considerations when choosing a state management library for complex React applications?",
        shortAnswer:
          "Pick the smallest tool that matches the app’s data-sharing needs, async model, debugging requirements, and team familiarity.",
        idealAnswer: [
          "Distinguish between server state, client UI state, and cross-cutting workflow state because they rarely need the same solution.",
          "Evaluate debugging support, caching strategy, async ergonomics, typing experience, and how much boilerplate the team can sustain.",
          "Prefer local state or context until global coordination becomes painful, then choose a library whose mental model fits the product’s complexity.",
          "Plan for testability and migration cost so the state layer remains an accelerator instead of a long-term trap."
        ],
        followUps: [
          "Why should server state and UI state be treated differently?",
          "What trade-offs do you consider between Context, Zustand, and Redux Toolkit?"
        ],
        tags: ["React", "State", "Design Decisions"],
        difficulty: "Core"
      }
    ]
  },
  {
    slug: "frontend-engineer",
    name: "Front-End Engineer",
    summary:
      "Cover browser fundamentals, large-scale CSS/JS practices, responsive design, debugging, and web performance.",
    targetCompanies: ["Growth teams", "Consumer products", "Agency and consulting teams"],
    focusAreas: ["HTML/CSS", "JavaScript", "Accessibility", "Browser rendering"],
    questions: [
      {
        id: "fe-01",
        roleSlug: "frontend-engineer",
        topic: "Foundations",
        question: "What best practices should be followed for maintaining scalable and maintainable HTML/CSS codebases?",
        shortAnswer:
          "Use semantic HTML, predictable naming conventions, low-specificity CSS, reusable primitives, and clear design tokens.",
        idealAnswer: [
          "Start with semantic HTML and accessible structure so the foundation is resilient before styling decisions are layered on top.",
          "Adopt a predictable CSS architecture with low specificity and reusable patterns to avoid cascade fights over time.",
          "Centralize tokens for spacing, type, color, and motion so shared UI remains coherent across teams and features.",
          "Support the codebase with reviews, linting, and documentation because consistency matters as much as syntax."
        ],
        followUps: [
          "How would you migrate a legacy CSS codebase toward design tokens?",
          "When is utility CSS helpful versus harmful?"
        ],
        tags: ["HTML", "CSS", "Maintainability"],
        difficulty: "Core"
      },
      {
        id: "fe-02",
        roleSlug: "frontend-engineer",
        topic: "Browser Rendering",
        question: "What is the difference between repaint and reflow in the browser rendering pipeline, and how can they be minimized?",
        shortAnswer:
          "Reflow recalculates layout, repaint redraws visuals, and both should be minimized by batching DOM work and preferring transform-based changes.",
        idealAnswer: [
          "Reflow happens when layout must be recalculated because dimensions or structure changed, while repaint updates visuals without changing geometry.",
          "Reflow is generally more expensive because it can cascade through the page and trigger downstream paint work.",
          "Minimize both by batching reads and writes, reducing layout thrashing, and using transforms or opacity for animations where possible.",
          "Use performance tools in the browser to spot expensive layout shifts and forced synchronous measurements."
        ],
        followUps: [
          "What causes layout thrashing?",
          "Which CSS properties are safest for animations?"
        ],
        tags: ["Browser", "Rendering", "Performance"],
        difficulty: "Advanced"
      }
    ]
  },
  {
    slug: "backend-engineer",
    name: "Back-End Engineer",
    summary:
      "Practice database design, API throughput, distributed consistency, async workflows, and production monitoring.",
    targetCompanies: ["Platform teams", "Fintech", "Enterprise SaaS"],
    focusAreas: ["Database design", "APIs", "Distributed systems", "Reliability"],
    questions: [
      {
        id: "be-01",
        roleSlug: "backend-engineer",
        topic: "Database Design",
        question: "What are the best practices for database schema design in large-scale applications?",
        shortAnswer:
          "Model for clarity first, optimize for known access patterns, use constraints intentionally, and treat indexes as part of the product design.",
        idealAnswer: [
          "Create clear entities and relationships with naming conventions, constraints, and documentation that make the schema readable to humans.",
          "Balance normalization and denormalization based on real access patterns instead of treating either as a universal rule.",
          "Design indexes alongside query patterns, write paths, and growth assumptions so read performance does not silently destroy write throughput.",
          "Build for evolution with migrations, auditability, and careful handling of backwards compatibility."
        ],
        followUps: [
          "When would you intentionally denormalize?",
          "How do you validate indexing decisions in production?"
        ],
        tags: ["Databases", "Schema", "Scalability"],
        difficulty: "Core"
      },
      {
        id: "be-02",
        roleSlug: "backend-engineer",
        topic: "Distributed Systems",
        question: "What are the methods for handling transactional workflows across multiple microservices?",
        shortAnswer:
          "Use sagas, compensating actions, idempotency, and observability rather than pretending a distributed workflow behaves like one local transaction.",
        idealAnswer: [
          "Distributed workflows need explicit failure handling because local ACID guarantees do not naturally extend across services.",
          "Saga-style orchestration or choreography can coordinate state changes while compensating actions roll back business effects when later steps fail.",
          "Idempotency keys, retries, timeout policies, and durable events reduce duplicate work and improve resilience under failure.",
          "Good tracing and audit logs are essential so operators can reason about partial completion and recovery."
        ],
        followUps: [
          "When is two-phase commit still a reasonable choice?",
          "How do you design compensating actions safely?"
        ],
        tags: ["Microservices", "Transactions", "Reliability"],
        difficulty: "Systems"
      }
    ]
  },
  {
    slug: "node-platform",
    name: "Node.js Platform",
    summary:
      "Train for event loop internals, production readiness, middleware design, memory leaks, and API architecture.",
    targetCompanies: ["API teams", "BFF teams", "Internal platform groups"],
    focusAreas: ["Node runtime", "Express", "Operations", "Production reliability"],
    questions: [
      {
        id: "node-01",
        roleSlug: "node-platform",
        topic: "Runtime",
        question: "What is the difference between process.nextTick, setImmediate, and setTimeout in Node.js?",
        shortAnswer:
          "They run in different event loop phases, so choosing correctly matters for fairness, ordering, and avoiding starvation.",
        idealAnswer: [
          "process.nextTick runs before the event loop proceeds, which makes it powerful but dangerous when abused because it can starve I/O.",
          "setImmediate runs in the check phase after I/O callbacks, making it a better fit when you want to yield without waiting for a timer threshold.",
          "setTimeout schedules work no earlier than the requested delay and is subject to event loop timing and system load.",
          "The right choice depends on whether you need immediate microtask-style continuation, fair yielding, or actual delayed execution."
        ],
        followUps: [
          "How can nextTick starvation happen in real code?",
          "When would you prefer queueMicrotask instead?"
        ],
        tags: ["Node.js", "Event Loop", "Runtime"],
        difficulty: "Advanced"
      },
      {
        id: "node-02",
        roleSlug: "node-platform",
        topic: "Operations",
        question: "How can memory leaks be detected and diagnosed in a running Node.js application?",
        shortAnswer:
          "Watch memory over time, capture heap evidence, inspect retained objects, and trace leaks back to listeners, caches, timers, or closures.",
        idealAnswer: [
          "Start by confirming that memory usage grows abnormally over time and distinguish heap growth from transient spikes.",
          "Use heap snapshots, allocation profiling, and process metrics to identify retained objects or expanding reference chains.",
          "Common causes include uncleared intervals, listener accumulation, unbounded caches, and closures that keep large graphs alive.",
          "Fix the root cause, then verify under realistic traffic that the memory curve stabilizes rather than just improving temporarily."
        ],
        followUps: [
          "What metrics would you alert on first?",
          "How do WeakMap and bounded caches help?"
        ],
        tags: ["Node.js", "Memory", "Diagnostics"],
        difficulty: "Systems"
      }
    ]
  },
  {
    slug: "ai-engineer",
    name: "AI Engineer",
    summary:
      "Practice modern AI system design: RAG, embeddings, agent safety, model behavior, and production ML evaluation.",
    targetCompanies: ["AI products", "Search and knowledge teams", "Automation platforms"],
    focusAreas: ["RAG", "Embeddings", "Agents", "Evaluation"],
    questions: [
      {
        id: "ai-01",
        roleSlug: "ai-engineer",
        topic: "RAG",
        question: "What is Retrieval-Augmented Generation and why is it useful?",
        shortAnswer:
          "RAG retrieves relevant knowledge at query time and feeds it into generation, improving freshness, grounding, and trust compared with relying on model memory alone.",
        idealAnswer: [
          "RAG combines retrieval with generation so the model answers using relevant external documents instead of only its pretrained knowledge.",
          "It is useful when information changes often, when private documents are involved, or when citations and grounding matter.",
          "A strong RAG pipeline includes chunking strategy, embeddings, a retrieval store, ranking, context assembly, and answer-level evaluation.",
          "The system should be judged not just by fluency, but by retrieval quality, attribution, latency, and failure behavior when evidence is weak."
        ],
        followUps: [
          "What usually goes wrong first in a weak RAG system?",
          "How would you evaluate retrieval quality separately from answer quality?"
        ],
        tags: ["AI", "RAG", "Search"],
        difficulty: "Core"
      },
      {
        id: "ai-02",
        roleSlug: "ai-engineer",
        topic: "LLM Security",
        question: "What is prompt injection, and why is it a security concern in LLM-based applications?",
        shortAnswer:
          "Prompt injection is when untrusted content manipulates model behavior, which becomes dangerous when the model has access to tools, data, or sensitive instructions.",
        idealAnswer: [
          "Prompt injection happens when attacker-controlled text influences the model to ignore or override intended instructions.",
          "It becomes especially risky in agentic systems because the model can trigger tools, exfiltrate data, or misuse permissions.",
          "Mitigation relies on layered defenses like tool permission boundaries, content isolation, validation, sandboxing, and least privilege design.",
          "The key mindset is to treat LLM outputs and retrieved text as untrusted input instead of trusted reasoning."
        ],
        followUps: [
          "How is prompt injection different from jailbreaks?",
          "What design decisions reduce blast radius in tool-using agents?"
        ],
        tags: ["AI", "Security", "Agents"],
        difficulty: "Systems"
      }
    ]
  }
];

export const practiceModes = [
  "Read",
  "Flashcards",
  "Mock Interview",
  "Quiz",
] as const;

export function getAllQuestions() {
  return interviewRoles.flatMap((role) => role.questions);
}

export function getRoleBySlug(slug: string) {
  return interviewRoles.find((role) => role.slug === slug);
}

export function getQuestionById(id: string) {
  return getAllQuestions().find((question) => question.id === id);
}
