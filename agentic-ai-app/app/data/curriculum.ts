export type Lesson = {
  title: string;
  detail: string;
};

export type Module = {
  id: string;
  level: "Foundations" | "Core" | "Advanced" | "Production";
  title: string;
  blurb: string;
  hours: string;
  lessons: Lesson[];
};

export const modules: Module[] = [
  {
    id: "foundations",
    level: "Foundations",
    title: "1. LLM & Prompting Foundations",
    blurb:
      "Before agents, master the model. Agents are loops around an LLM — your ceiling is how well you can steer one.",
    hours: "~8 hours",
    lessons: [
      {
        title: "How LLMs actually work",
        detail:
          "Tokens, context windows, temperature, and why models hallucinate. You don't need to train one, but you must know its failure modes.",
      },
      {
        title: "Prompt engineering that holds up",
        detail:
          "System vs. user roles, few-shot examples, structured output (JSON), and chain-of-thought. Test prompts like code: with edge cases.",
      },
      {
        title: "Context windows & token economics",
        detail:
          "Why a 200k-token window isn't free, how cost scales, and why 'just stuff everything in the prompt' breaks at scale.",
      },
      {
        title: "Evaluating model output",
        detail:
          "Build a habit of grading responses. Even a 10-row spreadsheet of prompt → expected → actual beats vibes.",
      },
    ],
  },
  {
    id: "what-is-an-agent",
    level: "Core",
    title: "2. What Makes Something 'Agentic'",
    blurb:
      "An agent isn't a chatbot. It's an LLM given a goal, a set of tools, and a loop to decide its own next action.",
    hours: "~6 hours",
    lessons: [
      {
        title: "The agent loop",
        detail:
          "Perceive → reason → act → observe → repeat. The model chooses a tool, you run it, feed the result back, and let it decide again.",
      },
      {
        title: "Tools / function calling",
        detail:
          "Give the model functions it can call (search, code exec, API calls). The model returns structured arguments; your code executes them.",
      },
      {
        title: "ReAct & planning patterns",
        detail:
          "Reasoning + Acting interleaved. Compare with plan-then-execute and reflection loops. Know when each is overkill.",
      },
      {
        title: "Memory: short vs. long term",
        detail:
          "Conversation state vs. persistent knowledge. Scratchpads, summarization, and when you actually need a vector store (often: not yet).",
      },
    ],
  },
  {
    id: "frameworks",
    level: "Core",
    title: "3. Frameworks & The Build-vs-Buy Call",
    blurb:
      "You can write an agent loop in 50 lines. Frameworks save time later — learn the raw loop first so abstractions don't mystify you.",
    hours: "~10 hours",
    lessons: [
      {
        title: "Roll your own loop first",
        detail:
          "Use a raw SDK (e.g. the Anthropic or OpenAI SDK) and a while-loop. This single exercise teaches more than any framework tutorial.",
      },
      {
        title: "Orchestration frameworks",
        detail:
          "LangGraph, LlamaIndex, CrewAI, and the OpenAI/Claude Agent SDKs each pick a different abstraction. Learn the trade-offs, not the API trivia.",
      },
      {
        title: "Model Context Protocol (MCP)",
        detail:
          "An open standard for connecting agents to tools and data sources. Increasingly the lingua franca for agent tooling — worth knowing.",
      },
      {
        title: "Structured output & validation",
        detail:
          "Pydantic / Zod schemas to force the model into a shape your code can trust. Validation is the seam between 'demo' and 'reliable'.",
      },
    ],
  },
  {
    id: "rag",
    level: "Advanced",
    title: "4. Retrieval, Tools & Grounding",
    blurb:
      "Agents get useful when they touch real data and real systems. This is where most production value lives.",
    hours: "~12 hours",
    lessons: [
      {
        title: "Retrieval-Augmented Generation (RAG)",
        detail:
          "Chunking, embeddings, vector search, and re-ranking. Ground answers in your documents instead of the model's memory.",
      },
      {
        title: "Building reliable tools",
        detail:
          "Good tool design: clear names, tight schemas, helpful errors. The model is only as capable as the tools you hand it.",
      },
      {
        title: "Multi-agent systems",
        detail:
          "Supervisor/worker patterns, specialization, and hand-offs. Powerful but easy to over-engineer — reach for it only when one agent stalls.",
      },
      {
        title: "Human-in-the-loop",
        detail:
          "Approval gates for irreversible actions (sending email, spending money, deleting data). Design the pause before you need it.",
      },
    ],
  },
  {
    id: "production",
    level: "Production",
    title: "5. Evaluation, Safety & Deployment",
    blurb:
      "The gap between a cool demo and something you'd trust is observability, evals, and guardrails. This is the real job.",
    hours: "~14 hours",
    lessons: [
      {
        title: "Evals & tracing",
        detail:
          "Trace every step of the loop. Build eval sets that catch regressions. Tools like LangSmith / Braintrust / OpenTelemetry help.",
      },
      {
        title: "Guardrails & prompt injection",
        detail:
          "Untrusted input can hijack an agent. Sandbox tools, validate actions, and never give an agent more access than the task needs.",
      },
      {
        title: "Cost, latency & caching",
        detail:
          "Prompt caching, smaller models for sub-tasks, and parallel tool calls. Make it fast and cheap enough to actually ship.",
      },
      {
        title: "Deploy & monitor",
        detail:
          "Ship as a serverless API or edge function (e.g. on Vercel), add logging and rate limits, and watch real traffic. This app is itself a Vercel deploy.",
      },
    ],
  },
];

export type Project = {
  title: string;
  level: string;
  detail: string;
};

export const projects: Project[] = [
  {
    title: "CLI Q&A agent",
    level: "Beginner",
    detail:
      "A terminal agent with one tool (web search or a calculator). Write the loop by hand. Goal: see tool-calling end to end.",
  },
  {
    title: "Docs assistant (RAG)",
    level: "Intermediate",
    detail:
      "Ingest a folder of markdown/PDFs, embed them, and answer questions with citations. Add a 'don't know' path when retrieval is weak.",
  },
  {
    title: "Research agent",
    level: "Intermediate",
    detail:
      "Multi-step: plan sub-questions, search each, synthesize a cited report. Add reflection so it critiques its own draft.",
  },
  {
    title: "Multi-agent workflow",
    level: "Advanced",
    detail:
      "A supervisor that routes work to specialist agents (researcher, coder, reviewer). Add a human approval gate before any write action.",
  },
];

export type Resource = {
  title: string;
  type: string;
  url: string;
  note: string;
};

export const resources: Resource[] = [
  {
    title: "Anthropic — Building Effective Agents",
    type: "Guide",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    note: "The clearest writeup of agent patterns vs. workflows. Start here.",
  },
  {
    title: "Model Context Protocol (MCP)",
    type: "Spec",
    url: "https://modelcontextprotocol.io",
    note: "Open standard for connecting agents to tools and data.",
  },
  {
    title: "Claude Agent SDK",
    type: "Docs",
    url: "https://docs.claude.com/en/api/agent-sdk/overview",
    note: "Build production agents with tools, MCP, and subagents.",
  },
  {
    title: "LangGraph",
    type: "Framework",
    url: "https://langchain-ai.github.io/langgraph/",
    note: "Graph-based orchestration for stateful, multi-step agents.",
  },
  {
    title: "DeepLearning.AI short courses",
    type: "Courses",
    url: "https://www.deeplearning.ai/short-courses/",
    note: "Free, hands-on agent and RAG courses with notebooks.",
  },
  {
    title: "Vercel AI SDK",
    type: "Framework",
    url: "https://sdk.vercel.ai/docs",
    note: "TypeScript toolkit for agents on the web — deploys here.",
  },
];

export const principles: { title: string; body: string }[] = [
  {
    title: "Start with the simplest thing that works",
    body: "Most 'agent' problems are solved by a single well-prompted LLM call or a fixed workflow. Add autonomy only when the task genuinely needs the model to decide its own path.",
  },
  {
    title: "Learn the raw loop before the framework",
    body: "Write an agent loop by hand once. Frameworks hide the loop — if you've never seen it, you can't debug it when it misbehaves.",
  },
  {
    title: "Tools are the product",
    body: "An agent is only as good as the tools you give it. Spend your effort on clean tool design, tight schemas, and good error messages.",
  },
  {
    title: "Evaluate relentlessly",
    body: "You cannot improve what you don't measure. Keep an eval set from day one, even if it's ten rows in a spreadsheet.",
  },
  {
    title: "Guard the irreversible",
    body: "Put a human (or a hard check) in front of any action that spends money, sends a message, or deletes data.",
  },
];
